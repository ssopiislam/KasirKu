
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function TransactionSavedScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.iconCircle}>
        <Text style={styles.checkIcon}>✓</Text>
      </View>

      <Text style={styles.title}>Transaksi Berhasil!</Text>

      <Text style={styles.description}>
        Pembayaran berhasil dicatat dan transaksi sudah tersimpan.
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.replace('/home')}
      >
        <Text style={styles.primaryButtonText}>
          Kembali ke Beranda
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.replace('/history')}
      >
        <Text style={styles.secondaryButtonText}>
          Lihat Riwayat Transaksi
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D9F2E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  checkIcon: {
    fontSize: 55,
    color: '#006B4F',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#006B4F',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 35,
  },
  primaryButton: {
    backgroundColor: '#006B4F',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#006B4F',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: '#006B4F',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
