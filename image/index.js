import { registerRootComponent } from 'expo';
import { View } from 'react-native';
import ImageExample from './ImageExample';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f4f7fa', padding: 24, paddingTop: 80 }}>
      <ImageExample />
    </View>
  );
}

registerRootComponent(App);
