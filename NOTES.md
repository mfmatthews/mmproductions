https://www.udemy.com/course/angular-material-course/learn/lecture/28526359#overview

#deploy to AWS S3 static web
(used this one) - set up S3, IAM user, configuring for static web....
https://medium.com/serverlessguru/deploying-angular-to-aws-in-seconds-or-10-minutes-941faa8c0aab
$(in root of app): ng build && npm run aws-deploy
(other one)
https://levelup.gitconnected.com/learn-how-to-create-and-deploy-the-angular-application-to-aws-serverless-s3-81f8a838b563
 #point domwin
 https://docs.aws.amazon.com/AmazonS3/latest/userguide/website-hosting-custom-domain-walkthrough.html


sudo kill `sudo lsof -t -i:4200`


# Managing demos

The Demos page is built from one list: `src/app/demos/demos.data.ts`.
Audio files live in `src/assets/demos/`. Nothing else needs editing.

## Add a demo
1. Convert the master to AAC (.m4a). macOS has the converter built in:
   `afconvert -f m4af -d aac -b 256000 "My Track.wav" my-track.m4a`
   Use 192000 for spoken word or to save space.
2. Copy the .m4a into `src/assets/demos/`. Use lowercase, no spaces.
3. Add an entry to `DEMOS` in `demos.data.ts` (title, note, file).
   Entries show in list order.
4. Check locally: `npm start`, open http://localhost:4200/demos.
5. Deploy: `npx ng build && npm run aws-deploy`, then commit and push.

## Remove a demo
1. Delete its entry in `demos.data.ts` and its file in `src/assets/demos/`.
2. Deploy. Note: `aws s3 sync` does not delete, so the old file stays in
   the bucket (and reachable by direct URL) until removed:
   `aws s3 rm s3://www.michaelmatthewsproductions.com/assets/demos/<file>`

## Replace a recording
Give the new version a new file name (e.g. `my-track-v2.m4a`) and update the
entry. CloudFront caches files by name, and the deploy only invalidates
`/index.html`, so reusing a name can keep serving the old audio.

## Format
- AAC (.m4a) at 192-256 kbps: best quality per MB, plays in every current
  browser including iPhone Safari.
- MP3 at 192-320 kbps also plays everywhere; fine for existing files.
- Avoid WAV/FLAC (too large) and Opus/Ogg (inconsistent on Apple devices).
- Keep demos short (30-90 s). A 60 s clip at 256 kbps is about 2 MB.


# Protecting demos from copying

Anything a browser can play, a listener can save. No website can fully
prevent that, but you can make a saved copy less useful.

## How someone could get a copy today
- Direct link: the files are at public addresses such as
  https://www.michaelmatthewsproductions.com/assets/demos/JazzCookersBostonShuffle.mp3.
  Anyone who finds the link (page source, browser developer tools) can
  download the file.
- Download button: the players use `controlsList="nodownload"`, which hides
  the download option in Chrome and Edge. Safari ignores it, and it doesn't
  block the direct link.
- Recording: someone can record the sound as it plays. Nothing on the web
  side can stop that.

## What helps, most to least useful
1. Short clips with fades. A ~30-second excerpt that fades in and out shows
   the quality without giving away the full track. Standard for demos.
2. Lower bitrate for web copies. AAC at 128-192 kbps sounds good on a
   website but isn't master quality. Keep full-quality versions offline.
3. Audio watermark. A short voice tag ("Michael Matthews Productions")
   mixed in once or twice makes a copied clip hard to reuse. Add it while
   editing the clips.
4. Copyright notice. A line on the Demos page such as
   "© Michael Matthews Productions. All rights reserved."
5. Encrypted streaming or signed links. CloudFront can stream audio in
   encrypted segments, or serve files only through expiring links. Stops
   casual downloading but not recording. Significant setup and extra cost;
   not worth it for 30-second demos.

Recommendation: short clips at 128-192 kbps, a voice tag if comfortable,
and a copyright line on the page.

## Cleanup to do
- [ ] Remove the old full-length files under `assets/samples/` from the
      bucket (still publicly reachable at their old addresses):
      `aws s3 rm s3://www.michaelmatthewsproductions.com/assets/samples/ --recursive`
- [ ] When the current MP3s are replaced with clips, remove the old
      full-length files from `assets/demos/` in the bucket too; the deploy
      (`aws s3 sync`) does not delete anything.
- [x] Copyright line added to the bottom of the Demos page
      (`demos.component.html`).

## Right-click menu on the players
The Demos players block the browser's right-click menu
(`(contextmenu)="$event.preventDefault()"` in `demos.component.html`), which
hides "Save audio as", "Copy audio address" and "Open audio in new tab".
This only deters casual copying: the file address is still visible in the
browser's developer tools (Network tab) and the page source. Stronger
options (loading the audio as an in-memory blob, or signed expiring links)
add complexity and still don't stop recording.
