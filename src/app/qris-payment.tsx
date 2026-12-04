import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {
  getCart,
  getProducts,
  type CartItem,
  type Product,
} from '../../utils/storage';

export default function QRISPaymentScreen() {
  const router = useRouter();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [photo, setPhoto] = useState<string | null>(null);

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

  const formatRupiah = (value: number) =>
    'Rp' + value.toLocaleString('id-ID');

  const takePhoto = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Izin Kamera',
        'Izinkan akses kamera untuk mengambil bukti pembayaran.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const photoUri = result.assets[0].uri;
      setPhoto(photoUri);

      router.push({
        pathname: '/preview-payment',
        params: { photo: photoUri },
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Pembayaran QRIS</Text>
        <Text style={styles.subtitle}>
          Pembayaran menggunakan kode QR
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.totalCard}>
          <Text style={styles.label}>Total Pembayaran</Text>
          <Text style={styles.total}>{formatRupiah(total)}</Text>
        </View>

        <View style={styles.qrCard}>
          <Text style={styles.qrTitle}>Kode QRIS Toko</Text>

          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrIcon}>▦</Text>
            <Text style={styles.qrPlaceholderText}>QRIS TOKO</Text>
            <Text style={styles.qrNote}>
              Tempat untuk memasukkan gambar QRIS toko
            </Text>
          </View>

          <Text style={styles.instruction}>
            Gunakan kode QRIS resmi milik toko untuk melakukan pembayaran.
          </Text>
        </View>

        <View style={styles.photoCard}>
          <Text style={styles.photoTitle}>Bukti Pembayaran</Text>

          {photo ? (
            <Image source={{ uri: photo }} style={styles.preview} />
          ) : (
            <View style={styles.emptyPhoto}>
              <Text style={styles.cameraIcon}>📷</Text>
              <Text style={styles.emptyText}>
                Belum ada foto bukti pembayaran
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.cameraButton}
            onPress={takePhoto}
          >
            <Text style={styles.cameraButtonText}>
              {photo ? 'Ambil Ulang Foto' : 'Ambil Foto Bukti'}
            </Text>
          </TouchableOpacity>
        </View>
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
  totalCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  label: {
    color: '#777',
    fontSize: 13,
  },
  total: {
    color: '#006B4F',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
  },
  qrCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  qrTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  qrPlaceholder: {
    width: 180,
    height: 180,
    backgroundColor: '#F0F2F1',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  qrIcon: {
    fontSize: 65,
    color: '#006B4F',
  },
  qrPlaceholderText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#006B4F',
  },
  qrNote: {
    fontSize: 10,
    color: '#888',
    textAlign: 'center',
    marginTop: 5,
  },
  instruction: {
    color: '#777',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 12,
  },
  photoCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 14,
  },
  photoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  emptyPhoto: {
    height: 130,
    backgroundColor: '#F5F7F6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    fontSize: 35,
  },
  emptyText: {
    color: '#888',
    fontSize: 12,
    marginTop: 8,
  },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  cameraButton: {
    backgroundColor: '#E6F4EF',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 12,
  },
  cameraButtonText: {
    color: '#006B4F',
    fontWeight: 'bold',
  },
});
