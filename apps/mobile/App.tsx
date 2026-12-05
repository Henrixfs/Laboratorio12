import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.badge}>
        Laboratorio 12 - IS882
      </Text>

      <Text style={styles.title}>
        AuthConnect
      </Text>

      <Text style={styles.subtitle}>
        Proyecto integrador Web + Mobile
      </Text>

      <View style={styles.card}>
        <Text style={styles.tech}>React Native</Text>
        <Text style={styles.tech}>TypeScript</Text>
        <Text style={styles.tech}>Expo</Text>
        <Text style={styles.tech}>Monorepo</Text>
      </View>

      <Text style={styles.success}>
        Entorno móvil iniciado correctamente
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    color: '#60a5fa',
    backgroundColor: '#172554',
    padding: 12,
    borderRadius: 20,
    marginBottom: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#0f172a',
    padding: 24,
    borderRadius: 20,
    width: '100%',
    marginTop: 32,
    gap: 16,
  },
  tech: {
    color: '#e2e8f0',
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 16,
  },
  success: {
    color: '#34d399',
    marginTop: 24,
    textAlign: 'center',
  },
});