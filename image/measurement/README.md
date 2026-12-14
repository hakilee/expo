# Counting duplicate image loads

This optional Robolectric test measures the Android loader directly. It needs no running emulator or separate HTTP server. It creates a 1024 × 1024 ARGB_8888 PNG in memory and serves it on loopback with MockWebServer.

For each revision, use an Expo monorepo checkout with its dependencies installed. Copy [ImageLoaderConcurrentProbeTest.kt](./ImageLoaderConcurrentProbeTest.kt) beside `ImageLoaderTest.kt` in `packages/expo-ui/android/src/test/java/expo/modules/ui/graphics/`. Run from the checkout root:

```sh
(cd apps/bare-expo/android && EXPO_USE_SOURCE=1 ./gradlew -Pexpo.nativeUnitTests=true :expo-ui:testDebugUnitTest --tests expo.modules.ui.graphics.ImageLoaderConcurrentProbeTest)
grep 'PROBE phase=' packages/expo-ui/android/build/test-results/testDebugUnitTest/TEST-expo.modules.ui.graphics.ImageLoaderConcurrentProbeTest.xml
```

Each phase starts with a different, uncached URL. In the concurrent phase the server holds its response until all four requests arrive or two seconds elapse. The timeout lets a shared request finish. This is a request count, not a latency benchmark.

| Four calls per URL | Before ([Expo main](https://github.com/expo/expo/commit/e9e324c0676c0a535cfeab7e8f17ebcbe24bcb62)) | After |
| --- | --- | --- |
| Concurrent HTTP requests | 4 | 1 |
| Distinct returned bitmaps | 4 | 1 |
| Sum of bitmap allocation sizes | 16,777,216 bytes | 4,194,304 bytes |
| Sequential control | 1 request, 1 bitmap | 1 request, 1 bitmap |
| Extra requests for a subsequent call | 0 | 0 |

These results are from Robolectric API 29 with native graphics. The sum counts each distinct returned bitmap once using `allocationByteCount`. It does not measure peak app memory or other temporary allocations.

Gradle reports: [before](./before.png) and [after](./after.png) [the change](https://github.com/hakilee/expo/commit/465a9c5189da557b3fa55dc9af015ad5d12fe982).
