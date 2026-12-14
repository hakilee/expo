import { TabView } from '@expo/ui/swift-ui';
export const tabs = (
  <TabView>
    <TabView.Tab value="trails" label="Trails" assetName="Summit">{null}</TabView.Tab>
    <TabView.Tab value="saved" systemImage="bookmark" assetName="TrailCards">{null}</TabView.Tab>
    <TabView.Tab value="settings" label="Settings" systemImage="gearshape">{null}</TabView.Tab>
  </TabView>
);
