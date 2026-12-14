import { Host, Image, Row } from '@expo/ui/jetpack-compose';
import { size } from '@expo/ui/jetpack-compose/modifiers';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

const origin = 'http://10.0.2.2:18766';

export default function ImageExample() {
  const [run, setRun] = useState(() => Date.now());
  const [loaded, setLoaded] = useState(0);
  const [requests, setRequests] = useState(null);
  const [error, setError] = useState(null);
  const uri = origin + '/icon.png?run=' + run;

  useEffect(() => {
    if (loaded === 4) {
      fetch(origin + '/count?run=' + run).then((r) => r.json()).then(setRequests).catch((e) => setError(String(e)));
    }
  }, [loaded, run]);

  return (
    <View>
      <Text style={{ fontSize: 26, fontWeight: '700', color: '#142631' }}>One image, four views</Text>
      <Text style={{ color: '#556974', marginVertical: 12, lineHeight: 22 }}>All four Compose images request the same URL at the same time.</Text>
      <View style={{ marginVertical: 12, borderRadius: 20, padding: 18, backgroundColor: 'white' }}>
        <Host key={run} style={{ height: 70 }}>
          <Row horizontalArrangement={{ spacedBy: 8 }}>
            {[0, 1, 2, 3].map((index) => (
              <Image key={index} source={{ uri }} modifiers={[size(56, 56)]}
                onLoad={() => setLoaded((n) => n + 1)} onError={setError} />
            ))}
          </Row>
        </Host>
        <Text style={{ fontSize: 16, color: '#354b5b', marginTop: 8 }}>{loaded} of 4 images loaded</Text>
        <Text style={{ fontSize: 24, color: '#106258', fontWeight: '700', marginTop: 10 }}>
          {requests === null ? 'Waiting for server' : requests + (requests === 1 ? ' HTTP request' : ' HTTP requests')}
        </Text>
        {error && <Text>{error}</Text>}
      </View>
      <Pressable accessibilityRole="button" onPress={() => {
        setRun(Date.now()); setRequests(null); setLoaded(0); setError(null);
      }} style={{ marginTop: 6, alignSelf: 'flex-start', padding: 14 }}>
        <Text style={{ color: '#165660', fontSize: 16, fontWeight: '600' }}>Run again with a fresh URL</Text>
      </Pressable>
    </View>
  );
}
