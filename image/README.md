# Concurrent Expo UI image requests

Run the following in this folder. Use an Android Studio emulator. The HTTP server listens only on the host loopback interface. It delays each PNG response by 600 ms to make the four requests overlap.

1. Install dependencies with `npm install`.
2. Start `node server.mjs /path/to/icon.png` with any local PNG. To use the same 1024 × 1024 PNG, download [the blank template icon](https://raw.githubusercontent.com/expo/expo/e9e324c0676c0a535cfeab7e8f17ebcbe24bcb62/templates/expo-template-blank/assets/icon.png).
3. In a second terminal run `npx expo run:android`. Each image loads the same URL via the emulator's host alias. The app fetches the server-side count after all four images load. This count excludes requests for the counter itself.
4. Tap **Run again with a fresh URL** for a cold cache. Compare the number of image requests with the number of images displayed.

To test a local build of Expo UI, replace the published package with a tarball built from that checkout before generating the Android app and rebuild it.
