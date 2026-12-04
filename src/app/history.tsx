import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import {
  getTransactions,
  type Transaction,
} from '../../utils/storage';

export default function HistoryScreen() {
  const router = useRouter();

  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  const formatRupiah = (value: number) =>
    'Rp ' + value.toLocaleString('id-ID');

  const formatDate = (date: string) =>
    new Date(date).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.transactionId}>{item.id}</Text>
        <Text style={styles.method}>{item.paymentMethod}</Text>
      </View>

      <Text style={styles.date}>{formatDate(item.date)}</Text>

      <View style={styles.divider} />

      {item.items.map((product, index) => (
        <View style={styles.productRow} key={`${product.productId}-${index}`}>
          <Text style={styles.productName}>
            {product.name} x {product.quantity}
          </Text>
          <Text style={styles.productPrice}>
            {formatRupiah(product.subtotal)}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>
          {formatRupiah(item.total)}
        </Text>
      </View>

      {item.photoUri && (
        <Text style={styles.photoLabel}>
          ✓ Bukti pembayaran QRIS tersimpan
        </Text>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Riwayat Transaksi</Text>
        <Text style={styles.subtitle}>
          Daftar transaksi yang sudah tersimpan
        </Text>
      </View>

      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>
            Belum Ada Transaksi
          </Text>
          <Text style={styles.emptyText}>
            Transaksi yang berhasil disimpan akan muncul di sini.
          </Text>
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F6',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    paddingTop: 35,
  },
  backText: {
    color: '#006B4F',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#006B4F',
  },
  subtitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
  list: {
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    marginBottom: 14,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#006B4F',
  },
  method: {
    backgroundColor: '#D9F2E7',
    color: '#006B4F',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 12,
    color: '#888888',
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 13,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  productName: {
    fontSize: 13,
    color: '#444444',
    flex: 1,
  },
  productPrice: {
    fontSize: 13,
    color: '#444444',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#006B4F',
  },
  photoLabel: {
    color: '#006B4F',
    fontSize: 12,
    marginTop: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#006B4F',
  },
  emptyText: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
});
