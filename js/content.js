/* ==========================================================================
   Jenny Choi — site content
   Everything you will ever want to edit lives in this one file.
   (README.txt explains how to add a new track, photo or tutorial.)
   ========================================================================== */

window.JENNY = {

  /* ---------- basics ---------- */
  name: "Jenny",
  fullName: "Jenny Choi",
  tagline: "composer · sound designer · game audio",
  bio: "I am a composer and sound designer making game music, adaptive audio, and other sonic things. Let's make something cool together!",

  /* ---------- contact (leave a link empty ('') to hide it) ---------- */
  contact: {
    emailUser: "jennychoi.music",       // the part before the @
    emailDomain: "gmail.com",           // the part after the @
    instagram: "https://www.instagram.com/yuieono/",
    x: "https://x.com/gzi090",
    youtube: ""                         // TODO: paste your YouTube channel URL here
  },

  /* Paste your atabook address here once it exists, e.g. "https://jenny.atabook.org".
     While it is empty, the Guestbook menu item opens a small "coming soon" page. */
  atabook: "",

  /* true = music cards use each video's YouTube thumbnail (falls back to img/cover-*.png if it can't load) */
  youtubeThumbs: true,

  /* ---------- left-hand photo slider ---------- */
  photos: [
    { src: "img/photo-melonpan.png", alt: "Pixel-style illustration of Kirby nibbling a giant melon bread", credit: "" },
    { src: "img/photo-kirbys.png", alt: "Line illustration of a pile of Kirbys with golden stars", credit: "" },
    { src: "img/photo-fox.png", alt: "Pixel-style orange fox sitting in a line-drawn forest", credit: "" },

  ],

  /* ---------- music ----------
     category: "game" (Game Music) or "prod" (Productions)
     kind:     "Original" or "Redesign"  (Redesign = new music for an existing game)
     video:    { id: "YouTubeID", vertical: true }   (vertical is for Shorts)
     featured: 1, 2, 3 -> shown on the home page, in that order                                 */
  tracks: [
    {
      id: "racing",
      title: "Racing Game: Adaptive Music",
      category: "game", kind: "Original", year: 2025,
      roles: "Composer · Mix · Unity implementation",
      desc: "An adaptive music system for a racing game, composed and implemented in Unity with vertical layering and Audio Mixer snapshots.",
      audio: "audio/racing.mp3", cover: "img/cover-racing.png", duration: "1:13",
      video: { id: "rEAJFWlxkjQ" }, featured: 2
    },
    {
      id: "above-the-clouds",
      title: "Above the Clouds",
      category: "game", kind: "Redesign", year: 2026,
      roles: "Composer",
      source: "Kirby and the Forgotten Land: Main Stage",
      desc: "A new main stage theme for Kirby and the Forgotten Land.",
      audio: "audio/above-the-clouds.mp3", cover: "img/cover-above-the-clouds.png", duration: "2:59",
      video: { id: "3VC6_mIz_7s" }, featured: 3
    },
    {
      id: "thunderbolt",
      title: "Thunderbolt",
      category: "game", kind: "Redesign", year: 2026,
      roles: "Composer",
      source: "Kirby and the Forgotten Land: Combat",
      desc: "A new combat theme for Kirby and the Forgotten Land.",
      audio: "audio/thunderbolt.mp3", cover: "img/cover-thunderbolt.png", duration: "1:06",
      video: { id: "EhSKDO8ZaFs" }
    },
    {
      id: "oceans-mirror",
      title: "In the Ocean's Mirror",
      category: "game", kind: "Redesign", year: 2026,
      roles: "Composer",
      source: "Kirby and the Forgotten Land: Bonus Stage",
      desc: "A new bonus stage theme for Kirby and the Forgotten Land.",
      audio: "audio/oceans-mirror.mp3", cover: "img/cover-oceans-mirror.png", duration: "0:43",
      video: { id: "XIITKv2nfDw" }
    },
    {
      id: "abandoned-beach",
      title: "Abandoned Beach",
      category: "game", kind: "Redesign", year: 2026,
      roles: "Music · Sound design",
      source: "Kirby and the Forgotten Land: Abandoned Beach",
      desc: "Music and sound redesign for the Abandoned Beach stage. The video also walks through the DAW session.",
      audio: "audio/abandoned-beach.mp3", cover: "img/cover-abandoned-beach.png", duration: "2:12",
      video: { id: "-QSvWU36xq4" }, featured: 1
    },
    {
      id: "fish",
      title: "Fish",
      category: "prod", kind: "Original", year: 2025,
      roles: "Composer · Piano",
      desc: "",
      audio: "audio/fish.mp3", cover: "img/cover-fish.png", duration: "0:33",
      video: { id: "jYU7BnA2mnE" }
    },
    {
      id: "ivory",
      title: "Ivory",
      category: "prod", kind: "Original", year: 2025,
      roles: "Composer",
      desc: "",
      audio: "audio/ivory.mp3", cover: "img/cover-ivory.png", duration: "0:47",
      video: { id: "g518iysLJy0", vertical: true }
    }
  ],

  /* ---------- tutorials ----------
     group: "daw" or "middleware". A group with no entries is hidden automatically.
     trackId: optional, links the tutorial to a track above (reuses its video).      */
  tutorials: [
    {
      id: "tut-abandoned-beach",
      group: "daw",
      title: "Abandoned Beach: music and SFX walkthrough",
      desc: "A closer look at how the music and sound effects for the Abandoned Beach stage were built, with the DAW on screen.",
      trackId: "abandoned-beach"
    }
  ],

  /* ---------- about page ---------- */
  about: {
    photo: "img/about-photo.jpg",        /* about page: shown in its original proportions */
    video: "video/about.mp4",            /* about page: looping silent video (delete this line to show the photo only) */
    homePhoto: "img/home-photo.jpg",     /* home page: small round photo */
    photoAlt: "Jenny in profile against a dark wall",
    intro: "Hi, I'm Jenny Choi.",
    does: [
      "Game music composition",
      "Adaptive music and implementation in Unity",
      "Sound design and sound effects",
      "Music production"
    ],
    education: "Berklee College of Music. Major in Game Scoring and Performance.",
    /* piano reels: opens on Instagram. cover = a vertical image in img/ (e.g. "img/reel-1.jpg"). */
    reels: [
      { title: "Piano reel 01", url: "https://www.instagram.com/yuieono/reel/DMRutscM7kN/", cover: "img/reel-1.jpg" },
      { title: "Piano reel 02", url: "https://www.instagram.com/yuieono/reel/DOxWrmKjZfH/", cover: "img/reel-2.jpg" },
      { title: "Piano reel 03", url: "https://www.instagram.com/yuieono/reel/DPiLEcNjHX8/", cover: "img/reel-3.jpg" }
    ]
  },

  /* ---------- footer ---------- */
  disclaimer: "© 2026 Jenny Choi. All music and original artwork by Jenny Choi."}
