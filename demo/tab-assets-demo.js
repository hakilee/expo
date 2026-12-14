import { registerRootComponent } from 'expo';
import { useState } from 'react';
import { Host, TabView, VStack, Image, Text, Button } from '@expo/ui/swift-ui';
import { badge, font, frame, tabViewStyle, tint } from '@expo/ui/swift-ui/modifiers';

function TabAssets() {
  const [selected, setSelected] = useState('Trails');
  const [dark, setDark] = useState(false);
  const trails = selected === 'Trails' ? 'SummitFill' : 'Summit';
  const accent = dark ? '#66E0CA' : '#087E73';

  return (
    <Host style={{ flex: 1, backgroundColor: dark ? '#000' : '#fff' }} colorScheme={dark ? 'dark' : 'light'}>
      <TabView
        selection={selected}
        onSelectionChange={setSelected}
        modifiers={[tabViewStyle({ type: 'automatic' }), tint(accent)]}>
        <TabView.Tab value="Trails" label="Trails" assetName={trails} modifiers={[badge('3')]}>
          <VStack spacing={14} modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity })]}>
            <Image assetName={trails} color={accent} />
            <Text modifiers={[font({ size: 28, weight: 'bold' })]}>Trails</Text>
            <Button label={dark ? 'Light mode' : 'Dark mode'} onPress={() => setDark(!dark)} />
          </VStack>
        </TabView.Tab>
        <TabView.Tab value="Saved" label="Saved" systemImage="bookmark" assetName="TrailCards">
          <VStack spacing={14} modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity })]}>
            <Image assetName="TrailCards" color={accent} />
            <Text modifiers={[font({ size: 28, weight: 'bold' })]}>Saved</Text>
            <Button label={dark ? 'Light mode' : 'Dark mode'} onPress={() => setDark(!dark)} />
          </VStack>
        </TabView.Tab>
        <TabView.Tab value="Settings" label="Settings" systemImage="gearshape">
          <Text>Settings</Text>
        </TabView.Tab>
      </TabView>
    </Host>
  );
}

registerRootComponent(TabAssets);
