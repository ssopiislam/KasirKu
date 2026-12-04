import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { completeTransaction } from '../../utils/storage';

export default function PreviewPaymentScreen() {
  const router = useRouter();

  const { photo } = useLocalSearchParams<{ photo: string }>();

  const [loading, setLoading] = useState(false);

  const saveProof = async () => {
    if (!photo) {
      Alert.alert(
        'Foto Tidak Ditemukan',
        'Silakan ambil foto kembali.'
      );
      return;
    }

    if (loading) return;

    try {
      setLoading(true);

      await completeTransaction('QRIS', photo);

      Alert.alert(
        'Transaksi Berhasil',
        'Bukti pembayaran dan transaksi berhasil disimpan.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/transaction-saved'),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Gagal Menyimpan',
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
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          disabled={loading}
        >
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Pratinjau Foto</Text>

        <Text style={styles.subtitle}>
          Periksa bukti pembayaran sebelum menyimpan
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Bukti Pembayaran QRIS</Text>

        {photo ? (
          <Image
            source={{ uri: photo }}
            style={styles.preview}
          />
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Foto tidak ditemukan
            </Text>
          </View>
        )}

        <Text style={styles.description}>
          Pastikan foto bukti pembayaran terlihat jelas dan sesuai.
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.retakeButton,
            loading && styles.disabled,
          ]}
          onPress={() => router.back()}
          disabled={loading}
        >
          <Text style={styles.retakeText}>Ambil Ulang</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.saveButton,
            loading && styles.disabled,
          ]}
          onPress={saveProof}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>Simpan Bukti</Text>
          )}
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
    padding: 18,
    flex: 1,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 16,
  },
  preview: {
    width: '100%',
    height: 350,
    borderRadius: 14,
    resizeMode: 'contain',
    backgroundColor: 'white',
  },
  empty: {
    height: 250,
    backgroundColor: 'white',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#888',
  },
  description: {
    color: '#777',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 20,
  },
  footer: {
    backgroundColor: 'white',
    padding: 16,
    gap: 10,
  },
  retakeButton: {
    borderWidth: 1.5,
    borderColor: '#006B4F',
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
  },
  retakeText: {
    color: '#006B4F',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#006B4F',
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
  },
  saveText: {
    color: 'white',
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.6,
  },
});
