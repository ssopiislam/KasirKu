import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  const menus = [
    { title: 'Kategori', icon: '📂', route: '/categories' },
    { title: 'Produk', icon: '🛍️', route: '/products' },
    { title: 'Keranjang', icon: '🛒', route: '/cart' },
    { title: 'Riwayat Transaksi', icon: '📋', route: '/history' },
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>KasirKu</Text>
        <Text style={styles.headerSubtitle}>
          Kasir Praktis, Usaha Makin Lancar
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>Selamat Datang!</Text>
        <Text style={styles.description}>
          Kelola usaha dan transaksi dengan mudah.
        </Text>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Ringkasan Penjualan</Text>
          <Text style={styles.summaryValue}>Rp0</Text>
          <Text style={styles.summaryCaption}>
            Total penjualan hari ini
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Menu Utama</Text>

        <View style={styles.menuContainer}>
          {menus.map((menu) => (
            <Pressable
              key={menu.title}
              style={styles.menuCard}
              onPress={() => router.push(menu.route as any)}
            >
              <Text style={styles.menuIcon}>{menu.icon}</Text>
              <Text style={styles.menuTitle}>{menu.title}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={styles.logoutButton}
          onPress={() => router.replace('/login')}
        >
          <Text style={styles.logoutText}>Keluar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F6',
  },
  header: {
    backgroundColor: '#006B4F',
    paddingTop: 60,
    paddingBottom: 35,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  logo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    color: '#E0F2EB',
    fontSize: 13,
    marginTop: 5,
  },
  content: {
    padding: 22,
  },
  welcome: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222222',
  },
  description: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
  summary: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginTop: 25,
    elevation: 2,
  },
  summaryTitle: {
    color: '#555555',
    fontSize: 14,
  },
  summaryValue: {
    color: '#006B4F',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 12,
  },
  summaryCaption: {
    color: '#999999',
    fontSize: 12,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 28,
    marginBottom: 15,
  },
  menuContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 14,
    alignItems: 'center',
    elevation: 2,
  },
  menuIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#FCE8E8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  logoutText: {
    color: '#C0392B',
    fontWeight: 'bold',
  },
});
