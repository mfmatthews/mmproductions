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
