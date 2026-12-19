JENNY CHOI — SITE FILES
=======================

Upload the whole folder (index.html, css/, js/, img/, audio/) to your host.
Open index.html to test it on your own computer first.

WHAT TO EDIT
------------
Almost everything is in  js/content.js  (open it in any text editor).

Add a track
  1. Put the mp3 in  audio/  and a square cover image in  img/
  2. In js/content.js copy one block inside "tracks" and change the fields
     (title, category "game" or "prod", kind "Original" or "Redesign", year,
      roles, desc, audio, cover, duration, video id).
  3. Save and refresh the page.

YouTube link -> video id
  https://youtu.be/rEAJFWlxkjQ   ->  rEAJFWlxkjQ  (the part after youtu.be/)
  For Shorts, add  vertical: true  next to the id.

Add a tutorial   copy a block inside "tutorials". group is "daw" or "middleware".
                 A group with no entries is hidden (so Middleware stays hidden
                 until you add one).

Guestbook        paste your atabook address into  atabook  in content.js.
Contact links    edit "contact" in content.js (empty text hides a link).
Photos           edit "photos" (slider) and "about.photo".

BEFORE YOU GO PUBLIC
--------------------
- Replace  img/og.png  path in index.html with the full address of your site
  (for example https://yourdomain.com/img/og.png) so link previews work.
- Fonts (Quicksand, DM Mono) load from Google Fonts. The site still works
  without them, using the system's rounded and monospace fonts.
