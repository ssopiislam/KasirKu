
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  getCart,
  getProducts,
  completeTransaction,
} from '../../utils/storage';

export default function CashPaymentScreen() {
  const router = useRouter();

  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTotal();
  }, []);

  const loadTotal = async () => {
    const cart = await getCart();
    const products = await getProducts();

    const calculatedTotal = cart.reduce((sum, item) => {
      const product = products.find(
        p => p.id === item.productId
      );

      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    setTotal(calculatedTotal);
  };

  const formatRupiah = (value: number) =>
    'Rp ' + value.toLocaleString('id-ID');

  const confirmPayment = async () => {
    if (loading) return;

    try {
      setLoading(true);
      await completeTransaction('Tunai');
      router.replace('/transaction-saved');
    } catch (error) {
      Alert.alert(
        'Pembayaran Gagal',
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menyimpan transaksi.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Pembayaran Tunai</Text>
      <Text style={styles.subtitle}>
        Silakan terima pembayaran dari pelanggan.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total Pembayaran</Text>
        <Text style={styles.total}>{formatRupiah(total)}</Text>

        <View style={styles.divider} />

        <Text style={styles.information}>
          Pastikan uang pembayaran sudah diterima sebelum menekan
          tombol konfirmasi.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && styles.disabled]}
        onPress={confirmPayment}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Konfirmasi Pembayaran
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        disabled={loading}
      >
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F6',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#006B4F',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    elevation: 3,
  },
  label: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
  },
  total: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#006B4F',
    textAlign: 'center',
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 22,
  },
  information: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#006B4F',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#006B4F',
    fontSize: 15,
    fontWeight: '600',
  },
});
