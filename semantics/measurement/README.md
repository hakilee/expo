# Inspect the Android accessibility nodes

[SemanticsVisibilityProbeTest.kt](./SemanticsVisibilityProbeTest.kt) prints what the Android accessibility provider reports for each Compose text node. This uses Robolectric API 29 with native graphics, not a manual TalkBack run.

To compare [Expo main](https://github.com/expo/expo/commit/e9e324c0676c0a535cfeab7e8f17ebcbe24bcb62) with [the proposed change](https://github.com/hakilee/expo/commit/ef33824933683e08b4817dbfee2465e903047209), copy the probe into `packages/expo-ui/android/src/test/java/expo/modules/ui/` in each Expo checkout. Install the monorepo dependencies, then run from the root:

```sh
(cd apps/bare-expo/android && EXPO_USE_SOURCE=1 ./gradlew -Pexpo.nativeUnitTests=true :expo-ui:testDebugUnitTest --tests expo.modules.ui.SemanticsVisibilityProbeTest)
grep -E 'hideFromAccessibility=|isVisibleToUser=' packages/expo-ui/android/build/test-results/testDebugUnitTest/TEST-expo.modules.ui.SemanticsVisibilityProbeTest.xml
```

The probe toggles the flag on the separator, then reads each node through the host view's accessibility provider. The test in the pull request asserts the behavior. This probe logs both states so the same code can run on both revisions.

| Separator visibility to accessibility services | [Before](./before.png) | [After](./after.png) |
| --- | --- | --- |
| `hideFromAccessibility: true` | `true` | `false` |
| `hideFromAccessibility: false` | `true` | `true` |

The title and distance remain exposed. The distance keeps its “Two kilometers” description.
