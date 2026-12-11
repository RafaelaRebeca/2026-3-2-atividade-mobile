import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.orbTop} />
      <View style={styles.orbBottom} />
      <View style={styles.sparkleOne} />
      <View style={styles.sparkleTwo} />

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.logo}>
              <Text style={styles.logoText}>R</Text>
          </View>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>INFOWEB</Text>
          </View>
        </View>

        <Text style={styles.eyebrow}>DESENVOLVEDORA MOBILE</Text>
        <Text style={styles.title}>Rafaela{'\n'}Rebeca</Text>
        <Text style={styles.subtitle}>
          Aplicativo mobile desenvolvido com React Native e Expo
        </Text>

        <View style={styles.infoPanel}>
          <View style={styles.infoIcon}>
            <Text style={styles.infoIconText}>✦</Text>
          </View>
          <View style={styles.infoText}>
            <Text style={styles.description}>
              Programação Orientada a Serviços
            </Text>
            <Text style={styles.caption}>DIATINF · CNAT-IFRN</Text>
          </View>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2A1027',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    overflow: 'hidden',
  },
  orbTop: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#7A315F',
    top: -150,
    right: -110,
    opacity: 0.85,
  },
  orbBottom: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#D9A86C',
    bottom: -190,
    left: -130,
    opacity: 0.18,
  },
  sparkleOne: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F1C7D9',
    top: '18%',
    left: '12%',
  },
  sparkleTwo: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E4B87B',
    bottom: '20%',
    right: '10%',
  },
  card: {
    width: '100%',
    maxWidth: 460,
    backgroundColor: '#FFF9FB',
    borderRadius: 32,
    paddingHorizontal: 30,
    paddingVertical: 32,
    borderWidth: 1,
    borderColor: '#F9EAF1',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.32,
    shadowRadius: 30,
    elevation: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  logo: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#753354',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#753354',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F7E7EF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#C99054',
  },
  badgeText: {
    color: '#753354',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  eyebrow: {
    color: '#A76A2F',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  title: {
    color: '#34132C',
    fontSize: 46,
    fontWeight: '900',
    lineHeight: 50,
    letterSpacing: -1.5,
  },
  subtitle: {
    color: '#715668',
    fontSize: 17,
    lineHeight: 25,
    marginTop: 16,
    maxWidth: 340,
  },
  infoPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFDFE',
    borderRadius: 20,
    padding: 16,
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#EEDCE5',
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F8E9D7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoIconText: {
    color: '#A76A2F',
    fontSize: 20,
  },
  infoText: {
    flex: 1,
  },
  description: {
    color: '#34132C',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  caption: {
    color: '#9A788C',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginTop: 4,
  },
});
