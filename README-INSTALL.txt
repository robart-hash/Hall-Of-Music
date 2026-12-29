DUA LIPA — FULL-LENGTH RANDOM VIDEO + SOUND BUTTON UPDATE

WHAT CHANGED
- On each page visit, the background starts with a randomly selected video.
- The selected video plays from beginning to end (no 30-second cutoff).
- Once it finishes, the other video starts from the beginning.
- The two videos continue alternating, each playing to its full duration.
- The existing CSS opacity transition is preserved for the visual switch.
- A fixed SOUND OFF / SOUND ON button lets visitors enable or mute the video audio.
- Sound is muted by default so the page can autoplay in modern browsers.
- The button updates both videos, so the sound preference carries over to the next clip.
- The floating/draggable photo gallery is retained.

FILES INCLUDED
- src/app/artists/dua-lipa/DuaLipaExperience.tsx
- src/app/artists/dua-lipa/DuaPhotoGallery.tsx
- src/app/artists/dua-lipa/DuaPhotoGallery.module.css

INSTALL
1. Back up your current DuaLipaExperience.tsx.
2. Extract this ZIP directly into E:\museum-of-sound.
3. Allow the included files to replace the matching files.
4. Keep the five images in public/images/artists/dua-lipa/:
   dua-01.webp, dua-02.webp, dua-03.webp, dua-04.webp, dua-05.webp
5. Keep both videos in public/videos/dua-lipa/:
   Love Again.mp4
   TrainingSeason.mp4
6. Run: npm run dev
7. Open: http://localhost:3000/artists/dua-lipa

NOTE
The first video is random each time the page component loads. After that, both clips
alternate in full, with no fixed 30-second timer. Browsers generally require a visitor
to press SOUND ON before allowing audio from an autoplaying background video.
