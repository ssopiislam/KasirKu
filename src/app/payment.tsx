import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  getCart,
  getProducts,
  type CartItem,
  type Product,
} from '../../utils/storage';

export default function PaymentScreen() {
  const router = useRouter();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [method, setMethod] = useState<'Tunai' | 'QRIS' | ''>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const savedCart = await getCart();
    const savedProducts = await getProducts();

    setCart(savedCart);
    setProducts(savedProducts);
  };

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const formatRupiah = (value: number) =>
    'Rp' + value.toLocaleString('id-ID');

  const continuePayment = () => {
    if (cart.length === 0) {
      Alert.alert(
        'Keranjang Kosong',
        'Silakan pilih produk terlebih dahulu.'
      );
      return;
    }

    if (!method) {
      Alert.alert(
        'Pilih Pembayaran',
        'Silakan pilih metode pembayaran.'
      );
      return;
    }

    if (method === 'Tunai') {
      router.push('/cash-payment');
    } else if (method === 'QRIS') {
      router.push('/qris-payment');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Metode Pembayaran</Text>
        <Text style={styles.subtitle}>
          Pilih metode pembayaran pesananmu
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Jumlah barang</Text>
            <Text style={styles.value}>{totalItems} barang</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Pembayaran</Text>
            <Text style={styles.totalPrice}>
              {formatRupiah(total)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>
          Pilih Metode Pembayaran
        </Text>

        <TouchableOpacity
          style={[
            styles.methodCard,
            method === 'Tunai' && styles.selectedCard,
          ]}
          onPress={() => setMethod('Tunai')}
        >
          <Text style={styles.methodIcon}>💵</Text>

          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Tunai</Text>
            <Text style={styles.methodDescription}>
              Bayar langsung menggunakan uang tunai
            </Text>
          </View>

          <View style={[
            styles.radio,
            method === 'Tunai' && styles.radioSelected,
          ]}>
            {method === 'Tunai' && <View style={styles.radioDot} />}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.methodCard,
            method === 'QRIS' && styles.selectedCard,
          ]}
          onPress={() => setMethod('QRIS')}
        >
          <Text style={styles.methodIcon}>📱</Text>

          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>QRIS</Text>
            <Text style={styles.methodDescription}>
              Bayar menggunakan scan kode QRIS
            </Text>
          </View>

          <View style={[
            styles.radio,
            method === 'QRIS' && styles.radioSelected,
          ]}>
            {method === 'QRIS' && <View style={styles.radioDot} />}
          </View>
        </TouchableOpacity>

        <View style={styles.note}>
          <Text style={styles.noteText}>
            Pastikan jumlah dan metode pembayaran sudah benar
            sebelum melanjutkan.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={continuePayment}
        >
          <Text style={styles.continueText}>
            Lanjutkan Pembayaran
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F6',
  },
  header: {
    backgroundColor: '#006B4F',
    padding: 20,
    paddingTop: 45,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  back: {
    color: 'white',
    fontSize: 16,
    marginBottom: 18,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D9F1E9',
    marginTop: 6,
    fontSize: 13,
  },
  content: {
    padding: 16,
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    color: '#777',
    fontSize: 14,
  },
  value: {
    color: '#333',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 10,
  },
  totalLabel: {
    fontWeight: 'bold',
    color: '#222',
  },
  totalPrice: {
    color: '#006B4F',
    fontWeight: 'bold',
    fontSize: 19,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  methodCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 13,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#EEE',
  },
  selectedCard: {
    borderColor: '#006B4F',
    backgroundColor: '#F0F8F4',
  },
  methodIcon: {
    fontSize: 30,
    marginRight: 13,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  methodDescription: {
    color: '#888',
    fontSize: 12,
    marginTop: 5,
  },
  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#AAA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#006B4F',
  },
  radioDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#006B4F',
  },
  note: {
    backgroundColor: '#E6F4EF',
    padding: 13,
    borderRadius: 10,
    marginTop: 8,
  },
  noteText: {
    color: '#006B4F',
    fontSize: 12,
    lineHeight: 19,
  },
  footer: {
    marginTop: 'auto',
    padding: 16,
    backgroundColor: 'white',
  },
  continueButton: {
    backgroundColor: '#006B4F',
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
  },
  continueText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
