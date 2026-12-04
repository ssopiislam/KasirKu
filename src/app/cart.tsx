
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  getProducts,
  getCart,
  saveCart,
  type Product,
  type CartItem,
} from '../../utils/storage';

type CartProduct = Product & {
  quantity: number;
};

export default function CartScreen() {
  const router = useRouter();

  const [cartProducts, setCartProducts] = useState<CartProduct[]>([]);

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCart = async () => {
    const savedCart = await getCart();
    const products = await getProducts();

    const result: CartProduct[] = savedCart
      .map(item => {
        const product = products.find(
          p => p.id === item.productId
        );

        if (!product) return null;

        return {
          ...product,
          quantity: item.quantity,
        };
      })
      .filter((item): item is CartProduct => item !== null);

    setCartProducts(result);
  };

  const updateCart = async (updated: CartProduct[]) => {
    setCartProducts(updated);

    const data: CartItem[] = updated.map(item => ({
      productId: item.id,
      quantity: item.quantity,
    }));

    await saveCart(data);
  };

  const increase = async (item: CartProduct) => {
    if (item.quantity >= item.stock) {
      Alert.alert(
        'Stok Tidak Cukup',
        'Jumlah pesanan sudah mencapai stok tersedia.'
      );
      return;
    }

    const updated = cartProducts.map(product =>
      product.id === item.id
        ? { ...product, quantity: product.quantity + 1 }
        : product
    );

    await updateCart(updated);
  };

  const decrease = async (item: CartProduct) => {
    if (item.quantity <= 1) {
      removeItem(item.id);
      return;
    }

    const updated = cartProducts.map(product =>
      product.id === item.id
        ? { ...product, quantity: product.quantity - 1 }
        : product
    );

    await updateCart(updated);
  };

  const removeItem = (id: string) => {
    Alert.alert(
      'Hapus Produk',
      'Yakin ingin menghapus produk dari keranjang?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const updated = cartProducts.filter(
              item => item.id !== id
            );

            await updateCart(updated);
          },
        },
      ]
    );
  };

  const formatRupiah = (value: number) =>
    'Rp' + value.toLocaleString('id-ID');

  const totalItems = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Keranjang</Text>
        <Text style={styles.subtitle}>
          Periksa pesanan sebelum melakukan pembayaran
        </Text>
      </View>

      <FlatList
        data={cartProducts}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyTitle}>
              Keranjang masih kosong
            </Text>
            <Text style={styles.emptyText}>
              Pilih produk dari halaman Kategori terlebih dahulu.
            </Text>

            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => router.push('/categories')}
            >
              <Text style={styles.shopButtonText}>
                Pilih Produk
              </Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.price}>
                {formatRupiah(item.price)}
              </Text>
              <Text style={styles.stock}>
                Stok: {item.stock}
              </Text>
            </View>

            <View style={styles.rightSide}>
              <TouchableOpacity
                onPress={() => removeItem(item.id)}
              >
                <Text style={styles.deleteText}>Hapus</Text>
              </TouchableOpacity>

              <View style={styles.quantityBox}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => decrease(item)}
                >
                  <Text style={styles.buttonText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => increase(item)}
                >
                  <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.subtotal}>
                {formatRupiah(item.price * item.quantity)}
              </Text>
            </View>
          </View>
        )}
      />

      {cartProducts.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Barang</Text>
            <Text style={styles.summaryValue}>
              {totalItems} barang
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Belanja</Text>
            <Text style={styles.totalPrice}>
              {formatRupiah(totalPrice)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => router.push('/payment')}
          >
            <Text style={styles.checkoutText}>
              Lanjut ke Pembayaran
            </Text>
          </TouchableOpacity>
        </View>
      )}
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
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D9F1E9',
    marginTop: 6,
    fontSize: 13,
  },
  list: {
    padding: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  category: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },
  price: {
    color: '#006B4F',
    fontWeight: 'bold',
    marginTop: 9,
  },
  stock: {
    color: '#888',
    fontSize: 11,
    marginTop: 4,
  },
  rightSide: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  deleteText: {
    color: '#D32F2F',
    fontSize: 12,
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 9,
  },
  quantityButton: {
    backgroundColor: '#006B4F',
    width: 29,
    height: 29,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantity: {
    fontWeight: 'bold',
    minWidth: 15,
    textAlign: 'center',
  },
  subtotal: {
    color: '#222',
    fontSize: 13,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
  shopButton: {
    backgroundColor: '#006B4F',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 9,
    marginTop: 20,
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  footer: {
    backgroundColor: 'white',
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    color: '#777',
  },
  summaryValue: {
    color: '#333',
    fontWeight: 'bold',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  totalPrice: {
    color: '#006B4F',
    fontSize: 20,
    fontWeight: 'bold',
  },
  checkoutButton: {
    backgroundColor: '#006B4F',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  checkoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
