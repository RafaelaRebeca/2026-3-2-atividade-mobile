import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>INFOWEB</Text>
        </View>

        <Text style={styles.title}>Rafaela Rebeca</Text>
        <Text style={styles.subtitle}>
          Aplicativo mobile desenvolvido com React Native e Expo
        </Text>

        <View style={styles.divider} />

        <Text style={styles.description}>
          Programação Orientada a Serviços
        </Text>
        <Text style={styles.caption}>DIATINF · CNAT-IFRN</Text>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#173F35',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 460,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 28,
    paddingVertical: 36,
    shadowColor: '#071D17',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E7F5EF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginBottom: 24,
  },
  badgeText: {
    color: '#16704F',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: '#173F35',
    fontSize: 38,
    fontWeight: '800',
    lineHeight: 44,
  },
  subtitle: {
    color: '#4D625C',
    fontSize: 17,
    lineHeight: 25,
    marginTop: 12,
  },
  divider: {
    width: 64,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F2A93B',
    marginVertical: 28,
  },
  description: {
    color: '#173F35',
    fontSize: 16,
    fontWeight: '700',
  },
  caption: {
    color: '#738680',
    fontSize: 14,
    marginTop: 6,
  },
});
