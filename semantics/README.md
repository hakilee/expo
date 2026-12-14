# Decorative Compose text

Run `npm install`, then `npx expo run:android` in this folder. The example uses JavaScript so it also runs on versions without the proposed option.

Inspect the Android accessibility tree. Look for the title, the three diamonds and the distance. Toggle the button to change only the decoration's semantics. The three diamonds should stay visible.

The published version exposes the decoration in both states. With the proposal, accessibility services skip the decoration when the flag is true. The distance still has the accessibility label "Two kilometers".

To compare a local build of Expo UI, replace the published package with a tarball built from that checkout before generating the Android app and rebuild it.
