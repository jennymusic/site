/* Jenny Choi — site behaviour. Content lives in js/content.js. */
(function () {
  "use strict";

  var D = window.JENNY;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- tiny DOM helper ---------- */
  function h(tag, props) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === false || v == null) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.indexOf("on") === 0 && typeof v === "function") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) append(n, arguments[i]);
    return n;
  }
  function append(n, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(n, k); }); return; }
    n.appendChild(kid.nodeType ? kid : document.createTextNode(kid));
  }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
  };

  function fmt(t) {
    if (!isFinite(t) || t < 0) return "0:00";
    return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  }
  function byId(id) { return D.tracks.filter(function (t) { return t.id === id; })[0]; }
  function email() { return D.contact.emailUser + "@" + D.contact.emailDomain; }

  /* ---------- audio: one shared player, one track at a time ---------- */
  var audio = new Audio();
  audio.preload = "none";
  var currentId = null;

  function cardOf(id) { return id ? document.querySelector('.card[data-id="' + id + '"]') : null; }

  function paintPlaying(playing) {
    Array.prototype.forEach.call(document.querySelectorAll(".card[data-id]"), function (c) {
      var on = playing && c.dataset.id === currentId;
      c.classList.toggle("is-playing", on);
      var b = c.querySelector(".playbtn");
      if (b) { b.innerHTML = on ? ICON.pause : ICON.play; b.setAttribute("aria-label", (on ? "Pause " : "Play ") + c.dataset.title); }
    });
  }
  function paintTime() {
    var c = cardOf(currentId);
    if (!c) return;
    var seek = c.querySelector(".seek"), time = c.querySelector("time");
    var d = audio.duration;
    if (isFinite(d) && d > 0) {
      seek.value = String(Math.round((audio.currentTime / d) * 1000));
      time.textContent = fmt(audio.currentTime) + " / " + fmt(d);
    }
  }
  function toggle(track) {
    if (currentId === track.id) {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
      return;
    }
    audio.pause();
    currentId = track.id;
    audio.src = track.audio;
    audio.currentTime = 0;
    audio.play().catch(function () {});
  }
  function stopAudio() {
    audio.pause();
    currentId = null;
  }
  audio.addEventListener("play", function () { paintPlaying(true); });
  audio.addEventListener("pause", function () { paintPlaying(false); });
  audio.addEventListener("timeupdate", paintTime);
  audio.addEventListener("loadedmetadata", paintTime);
  audio.addEventListener("ended", function () {
    var c = cardOf(currentId);
    if (c) { c.querySelector(".seek").value = "0"; c.querySelector("time").textContent = "0:00 / " + c.dataset.duration; }
    paintPlaying(false);
  });

  /* ---------- video modal ---------- */
  var dlg = $("#video"), frame = $("#video-frame");
  function openVideo(track) {
    if (!track.video) return;
    audio.pause();
    // Opened straight from a file (file://)? YouTube refuses embeds with no web address (Error 153),
    // so go to YouTube directly. Once the site is on a real host, the embedded player works.
    if (location.protocol === "file:") {
      window.open("https://www.youtube.com/watch?v=" + encodeURIComponent(track.video.id), "_blank", "noopener");
      return;
    }
    dlg.classList.toggle("vertical", !!track.video.vertical);
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(track.video.id) + "?rel=0&playsinline=1&autoplay=1";
    var watch = "https://www.youtube.com/watch?v=" + encodeURIComponent(track.video.id);
    $("#video-link").href = watch; $("#video-link2").href = watch;
    dlg.classList.remove("blocked");
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function closeVideo() { frame.removeAttribute("src"); dlg.classList.remove("blocked"); }
  /* If the host page forbids embedded frames (CSP), show a clear "Watch on YouTube" button instead of a blank box. */
  document.addEventListener("securitypolicyviolation", function (e) {
    if (/frame|child/.test(e.violatedDirective) && dlg.open) dlg.classList.add("blocked");
  });
  dlg.addEventListener("close", closeVideo);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  $(".x", dlg).addEventListener("click", function () { dlg.close(); });

  /* ---------- cover image: YouTube thumbnail if enabled, else the local cover ---------- */
  function coverAttrs(t) {
    var a = { src: t.cover, alt: "", loading: "lazy", width: "600", height: "600" };
    if (D.youtubeThumbs && t.video && t.video.id) {
      a.src = "https://i.ytimg.com/vi/" + encodeURIComponent(t.video.id) + "/hqdefault.jpg";
      // if YouTube's image can't load (offline, blocked), fall back to the local cover
      var failed = false;
      a.onerror = function (e) { if (failed) return; failed = true; e.target.src = t.cover; };
    }
    return a;
  }

  /* ---------- track card ---------- */
  function trackCard(t, opts) {
    opts = opts || {};
    var seek = h("input", {
      class: "seek", type: "range", min: "0", max: "1000", step: "1", value: "0",
      "aria-label": "Seek " + t.title,
      oninput: function (e) {
        if (currentId !== t.id || !isFinite(audio.duration)) return;
        audio.currentTime = (e.target.value / 1000) * audio.duration;
      }
    });
    var play = h("button", {
      class: "playbtn", type: "button", "aria-label": "Play " + t.title,
      onclick: function () { toggle(t); }
    });
    play.innerHTML = ICON.play;

    var thumb = h("div", { class: "thumb" },
      h("img", coverAttrs(t)),
      h("span", { class: "badge", text: t.kind }),
      h("div", { class: "ctl" }, play,
        h("div", { class: "seekrow" }, seek, h("time", { text: "0:00 / " + t.duration })))
    );

    var body = h("div", { class: "card-body" },
      h("h3", { text: t.title }),
      h("p", { class: "meta", text: t.year + " · " + t.roles }),
      t.source && h("p", { class: "src", text: "Redesign of " + t.source }),
      !opts.noDesc && t.desc && h("p", { class: "desc", text: t.desc }),
      h("div", { class: "btn-row" },
        t.video && h("button", { class: "btn", type: "button", onclick: function () { openVideo(t); }, text: "Watch video" }))
    );

    return h("article", { class: "card", "data-id": t.id, "data-title": t.title, "data-duration": t.duration }, thumb, body);
  }

  /* ---------- views ---------- */
  function contactLinks() {
    var c = D.contact;
    return h("ul", { class: "contact-list" },
      h("li", {}, "email: ", h("a", { href: "mailto:" + email(), text: email() })),
      c.instagram && h("li", {}, "instagram: ", h("a", { href: c.instagram, rel: "noopener", target: "_blank", text: "@yuieono" })),
      c.x && h("li", {}, "x: ", h("a", { href: c.x, rel: "noopener", target: "_blank", text: "@gzi090" })),
      c.youtube && h("li", {}, "youtube: ", h("a", { href: c.youtube, rel: "noopener", target: "_blank", text: "channel" }))
    );
  }

  function viewHome() {
    var feat = D.tracks.filter(function (t) { return t.featured; })
      .sort(function (a, b) {
        return (typeof a.featured === "number" ? a.featured : 99) - (typeof b.featured === "number" ? b.featured : 99);
      });
    return [
      h("p", { class: "who" },
        h("img", { class: "who-photo", src: D.about.homePhoto || D.about.photo, alt: "", width: "144", height: "144" }),
        h("span", { text: D.fullName })),
      h("p", { class: "lead", text: D.bio }),
      h("div", { class: "btn-row" },
        h("a", { class: "btn", href: "#music", text: "Listen" }),
        h("a", { class: "btn", href: "mailto:" + email(), text: "Say hi" })),
      h("hr", { class: "rule" }),
      h("p", { class: "label", text: "Selected work" }),
      h("div", { class: "grid" }, feat.map(function (t) { return trackCard(t, { noDesc: false }); })),
      h("hr", { class: "rule" }),
      h("p", { class: "label", text: "Find me" }),
      contactLinks()
    ];
  }

  function viewMusic(sub) {
    var tab = sub === "prod" ? "prod" : "game";
    var groups = [["game", "Game Music"], ["prod", "Productions"]];
    var tabs = h("div", { class: "tabs", role: "tablist", "aria-label": "Music categories" },
      groups.map(function (g) {
        var n = D.tracks.filter(function (t) { return t.category === g[0]; }).length;
        return h("button", {
          class: "tab", type: "button", role: "tab", "aria-selected": String(tab === g[0]),
          onclick: function () { location.hash = "#music/" + g[0]; },
          text: g[1] + " (" + n + ")"
        });
      }));
    var list = D.tracks.filter(function (t) { return t.category === tab; });
    return [
      h("p", { class: "kicker", text: "music." }),
      tabs,
      h("div", { class: "grid" }, list.map(function (t) { return trackCard(t); }))
    ];
  }

  function viewTutorial(sub) {
    var groups = [["daw", "DAW"], ["middleware", "Middleware"]].filter(function (g) {
      return D.tutorials.some(function (t) { return t.group === g[0]; });
    });
    if (!groups.length) return [h("p", { class: "kicker", text: "tutorial." }), h("p", { text: "Tutorials are coming soon." })];
    var tab = groups.some(function (g) { return g[0] === sub; }) ? sub : groups[0][0];
    var tabs = h("div", { class: "tabs", role: "tablist", "aria-label": "Tutorial categories" },
      groups.map(function (g) {
        return h("button", {
          class: "tab", type: "button", role: "tab", "aria-selected": String(tab === g[0]),
          onclick: function () { location.hash = "#tutorial/" + g[0]; }, text: g[1]
        });
      }));
    var items = D.tutorials.filter(function (t) { return t.group === tab; }).map(function (tu) {
      var track = tu.trackId ? byId(tu.trackId) : null;
      return h("div", { class: "tut" },
        track ? trackCard(track, { noDesc: true }) : h("div"),
        h("div", {},
          h("h3", { text: tu.title }),
          h("p", { class: "desc", text: tu.desc }),
          track && track.video && h("button", { class: "btn", type: "button", onclick: function () { openVideo(track); }, text: "Watch tutorial" })));
    });
    /* with only one group there is nothing to switch, so the tab bar is hidden */
    return [h("p", { class: "kicker", text: "tutorial." }), groups.length > 1 && tabs, items];
  }

  /* about page picture: a looping silent video when a.video is set, otherwise the photo */
  function aboutMedia(a) {
    var img = h("img", { class: "about-photo", src: a.photo, alt: a.photoAlt, width: "640", height: "682" });
    if (!a.video) return img;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return img;
    var v = document.createElement("video");
    v.className = "about-photo";
    v.poster = a.photo;
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-label", a.photoAlt || "");
    v.width = 640; v.height = 682; v.preload = "auto";
    v.src = a.video;
    v.addEventListener("error", function () { if (v.parentNode) v.parentNode.replaceChild(img, v); });
    var p = v.play && v.play(); if (p && p.catch) p.catch(function () {});
    return v;
  }

  function viewAbout() {
    var a = D.about;
    return [
      h("p", { class: "kicker", text: "about." }),
      h("div", { class: "about" },
        aboutMedia(a),
        h("div", {},
          h("h2", { text: a.intro }),
          h("p", { text: D.bio }),
          h("p", { class: "label", text: "What I do" }),
          h("ul", { class: "list" }, a.does.map(function (x) { return h("li", { text: x }); })),
          a.reels && a.reels.length && h("p", { class: "label", text: "Piano" }),
          a.reels && a.reels.length && h("div", { class: "reels" }, a.reels.map(function (r, i) {
        var thumb = h("span", { class: "reel-thumb" });
        if (r.cover) {
          var im = h("img", { src: r.cover, alt: "", loading: "lazy" });
          im.onerror = function () { im.remove(); };
          thumb.appendChild(im);
        }
        thumb.appendChild(h("span", { class: "reel-play", text: "▶" }));
        return h("a", { class: "reel", href: r.url, target: "_blank", rel: "noopener", "aria-label": r.title + " on Instagram" },
          thumb,
          h("span", { class: "reel-go", text: "Instagram ↗" }));
      })),
          a.education && h("p", { class: "label", text: "Education" }),
          a.education && h("p", { text: a.education }),
          h("p", { class: "label", text: "Contact" }),
          contactLinks()
          )
      )
    ];
  }

  function viewGuestbook() {
    return [
      h("p", { class: "kicker", text: "guestbook." }),
      h("h2", { text: "The guestbook is opening soon." }),
      h("p", { text: "Until then, you can reach me by email." }),
      contactLinks()
    ];
  }

  /* ---------- router ---------- */
  var PAGES = [
    { id: "home", label: "home", title: "Jenny | Game Composer", view: viewHome },
    { id: "music", label: "music", title: "Music | Jenny", view: viewMusic },
    { id: "tutorial", label: "tutorial", title: "Tutorial | Jenny", view: viewTutorial },
    { id: "about", label: "about", title: "About | Jenny", view: viewAbout },
    { id: "guestbook", label: "guestbook", title: "Guestbook | Jenny", view: viewGuestbook }
  ];
  var view = $("#view"), first = true;

  function buildNav(activeId) {
    var ul = $("#nav");
    ul.textContent = "";
    PAGES.forEach(function (p) {
      var external = p.id === "guestbook" && D.atabook;
      var a = h("a", {
        href: external ? D.atabook : "#" + p.id,
        target: external ? "_blank" : false, rel: external ? "noopener" : false,
        "aria-current": !external && p.id === activeId ? "page" : false
      }, h("span", { text: p.label + (external ? " ↗" : "") }));
      ul.appendChild(h("li", {}, a));
    });
  }

  function route() {
    var parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
    var page = PAGES.filter(function (p) { return p.id === parts[0]; })[0] || PAGES[0];
    var sameBase = view.dataset.page === page.id;
    stopAudio();
    view.textContent = "";
    append(view, page.view(parts[1]));
    view.dataset.page = page.id;
    document.title = page.title;
    buildNav(page.id);
    if (!first && !sameBase) { view.scrollTop = 0; }
    first = false;
  }
  window.addEventListener("hashchange", route);

  /* ---------- left photo slider (scrollable, advances by itself) ---------- */
  function initSlider() {
    var root = $("#slider"), photos = D.photos, n = photos.length;
    if (!n) { root.parentNode.hidden = true; return; }
    var slides = h("div", { class: "slides", tabindex: "0", "aria-label": "Photos. Scroll to see more." },
      photos.map(function (p, i) {
        return h("figure", { class: "slide" },
          h("img", { src: p.src, alt: p.alt, draggable: "false", loading: i ? "lazy" : "eager" }),
          p.credit && h("figcaption", { text: p.credit }));
      }));
    var dots = h("div", { class: "dots" }, photos.map(function (_, i) {
      return h("button", { class: "dot", type: "button", "aria-label": "Show photo " + (i + 1), onclick: function () { go(i, true); } });
    }));
    root.appendChild(slides);
    if (n > 1) root.appendChild(dots);

    var idx = 0, hover = false, pausedUntil = 0, settle = null;
    var narrow = window.matchMedia("(max-width: 860px)");
    function size() { return narrow.matches ? slides.clientWidth : slides.clientHeight; }
    function pos() { return narrow.matches ? slides.scrollLeft : slides.scrollTop; }
    function mark() {
      Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute("aria-current", String(i === idx)); });
    }
    function go(i, byUser) {
      idx = (i + n) % n;
      var o = { behavior: "smooth" };
      if (narrow.matches) o.left = idx * size(); else o.top = idx * size();
      slides.scrollTo(o);
      mark();
      if (byUser) pausedUntil = Date.now() + 12000;
    }
    slides.addEventListener("scroll", function () {
      clearTimeout(settle);
      settle = setTimeout(function () { idx = Math.max(0, Math.min(n - 1, Math.round(pos() / (size() || 1)))); mark(); }, 90);
    }, { passive: true });
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) {
      slides.addEventListener(ev, function () { pausedUntil = Date.now() + 12000; }, { passive: true });
    });
    root.addEventListener("pointerenter", function () { hover = true; });
    root.addEventListener("pointerleave", function () { hover = false; });
    mark();
    if (n > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(function () {
        if (document.hidden || hover || Date.now() < pausedUntil) return;
        go(idx + 1, false);
      }, 6000);
    }
  }

  /* ---------- small contact box under the photos ---------- */
  (function () {
    var box = $("#sidebox"), c = D.contact;
    box.appendChild(h("p", { class: "label", text: "Contact" }));
    box.appendChild(h("ul", {},
      h("li", {}, h("a", { href: "mailto:" + email(), text: "email" })),
      c.instagram && h("li", {}, h("a", { href: c.instagram, target: "_blank", rel: "noopener", text: "instagram ↗" })),
      c.x && h("li", {}, h("a", { href: c.x, target: "_blank", rel: "noopener", text: "x ↗" })),
      c.youtube && h("li", {}, h("a", { href: c.youtube, target: "_blank", rel: "noopener", text: "youtube ↗" }))));
  })();

  /* ---------- start ---------- */
  $("#disclaimer").textContent = D.disclaimer;
  initSlider();
  route();
})();
