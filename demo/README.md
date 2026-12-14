# SwiftUI tab icons

This is the temporary example for the Expo `apps/bare-expo` app. Both builds use the same entry and image sets.

1. Copy `tab-assets-demo.js` to `apps/bare-expo/`.
2. Copy the three `.imageset` directories to `apps/bare-expo/ios/BareExpo/Images.xcassets/`. The SVG images use the template rendering intent.
3. Install pods in `apps/bare-expo/ios`. Build the BareExpo scheme in Release for an iOS simulator with the Xcode build setting `ENTRY_FILE=tab-assets-demo.js`. Use the embedded bundle, not a remote update.
4. Open the app. Compare the image above Trails with the first tab. The selected tab uses SummitFill. Switch to Saved and verify the outline of Summit on Trails. Saved sets both `assetName` and `systemImage`. Settings uses only `systemImage`.
5. Tap Dark mode. Check the image tint and the badge on Trails. Switch to Settings, then back to Trails.

To check the public types after building `@expo/ui`, copy `tab-assets-props.tsx` to `apps/bare-expo/` and run this from the repository root:

```sh
pnpm exec tsc --noEmit --ignoreConfig --module preserve --moduleResolution bundler --target esnext --jsx react-jsx --strict --skipLibCheck apps/bare-expo/tab-assets-props.tsx
```
