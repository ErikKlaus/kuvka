import { Text, View } from 'react-native';

import { COPY } from '@copy/copy';
import { styles } from './HomeScreen.styles';

// Layar awal sementara: nama gim dan slogan sampai layar Login dibangun
export function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{COPY.brand.name}</Text>
      <Text style={styles.slogan}>{COPY.brand.slogan}</Text>
    </View>
  );
}
