import { registerRootComponent } from 'expo';
import { View } from 'react-native';
import SemanticsExample from './SemanticsExample';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f4f7fa', padding: 24, paddingTop: 80 }}>
      <SemanticsExample />
    </View>
  );
}

registerRootComponent(App);
