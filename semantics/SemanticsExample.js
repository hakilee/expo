import { Column, Host, Text } from '@expo/ui/jetpack-compose';
import { semantics } from '@expo/ui/jetpack-compose/modifiers';
import { useState } from 'react';
import { Pressable, Text as Label, View } from 'react-native';

export default function SemanticsExample() {
  const [hidden, setHidden] = useState(true);
  return (
    <View>
      <Label style={{ fontSize: 26, fontWeight: '700', color: '#142631' }}>Reading order</Label>
      <Label style={{ color: '#556974', marginVertical: 12, lineHeight: 22 }}>
        Keep the decoration visible without reading it between the title and the distance.
      </Label>
      <View style={{ marginVertical: 12, padding: 20, borderRadius: 20, backgroundColor: 'white' }}>
        <Host style={{ height: 122 }}>
          <Column verticalArrangement={{ spacedBy: 9 }}>
            <Text style={{ fontSize: 23, fontWeight: 'bold' }} color="#123e46">Forest trail</Text>
            <Text color="#198479" style={{ fontSize: 20 }}
              modifiers={[semantics({ hideFromAccessibility: hidden })]}>◆ ◆ ◆</Text>
            <Text color="#354b5b" style={{ fontSize: 18 }}
              modifiers={[semantics({ contentDescription: 'Two kilometers' })]}>2 km</Text>
          </Column>
        </Host>
      </View>
      <Pressable accessibilityRole="button" onPress={() => setHidden((value) => !value)}
        style={{ paddingVertical: 12 }}>
        <Label style={{ color: '#165660', fontSize: 16, fontWeight: '600' }}>
          {'hideFromAccessibility: ' + hidden}
        </Label>
        <Label style={{ color: '#556974', marginTop: 6 }}>Tap to toggle</Label>
      </Pressable>
    </View>
  );
}
