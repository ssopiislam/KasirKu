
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
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  getProducts,
  getCart,
  saveCart,
  type Product,
  type CartItem,
} from '../../utils/storage';

export default function CategoryOrderScreen() {
  const router = useRouter();
  const { category } = useLocalSearchParams<{ category: string }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const savedProducts = await getProducts();
    const savedCart = await getCart();

    setProducts(
      savedProducts.filter(
        item => item.category === String(category)
      )
    );

    setCart(savedCart);
  };

  const increase = (item: Product) => {
    const current = quantities[item.id] || 0;
    const alreadyInCart =
      cart.find(cartItem => cartItem.productId === item.id)?.quantity || 0;

    if (current + alreadyInCart >= item.stock) {
      Alert.alert('Stok Tidak Cukup', 'Jumlah pesanan sudah mencapai stok tersedia.');
      return;
    }

    setQuantities(prev => ({
      ...prev,
      [item.id]: current + 1,
    }));
  };

  const decrease = (item: Product) => {
    const current = quantities[item.id] || 0;

    if (current <= 0) return;

    setQuantities(prev => ({
      ...prev,
      [item.id]: current - 1,
    }));
  };

  const formatRupiah = (value: number) =>
    'Rp' + value.toLocaleString('id-ID');

  const totalItems = Object.values(quantities).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const subtotal = products.reduce(
    (total, item) =>
      total + item.price * (quantities[item.id] || 0),
    0
  );

  const addToCart = async () => {
    if (totalItems === 0) {
      Alert.alert('Perhatian', 'Pilih produk terlebih dahulu!');
      return;
    }

    const updatedCart = [...cart];

    for (const item of products) {
      const quantity = quantities[item.id] || 0;

      if (quantity <= 0) continue;

      const existingIndex = updatedCart.findIndex(
        cartItem => cartItem.productId === item.id
      );

      if (existingIndex >= 0) {
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: updatedCart[existingIndex].quantity + quantity,
        };
      } else {
        updatedCart.push({
          productId: item.id,
          quantity,
        });
      }
    }

    await saveCart(updatedCart);
    setCart(updatedCart);
    setQuantities({});

    Alert.alert(
      'Berhasil',
      'Produk berhasil ditambahkan ke Keranjang!'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{category}</Text>
        <Text style={styles.subtitle}>
          Pilih produk dan tentukan jumlah pesanan
        </Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Belum ada produk di kategori ini.
            {'\n'}Tambahkan produk melalui halaman Produk.
          </Text>
        }
        renderItem={({ item }) => {
          const quantity = quantities[item.id] || 0;
          const alreadyInCart =
            cart.find(cartItem => cartItem.productId === item.id)?.quantity || 0;

          return (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.price}>
                  {formatRupiah(item.price)}
                </Text>
                <Text style={styles.stock}>
                  Stok tersedia: {item.stock - alreadyInCart}
                </Text>
              </View>

              <View style={styles.quantityBox}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => decrease(item)}
                >
                  <Text style={styles.buttonText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>{quantity}</Text>

                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => increase(item)}
                >
                  <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <View>
            <Text style={styles.totalLabel}>
              {totalItems} barang dipilih
            </Text>
            <Text style={styles.totalPrice}>
              {formatRupiah(subtotal)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={addToCart}
          >
            <Text style={styles.cartButtonText}>
              + Keranjang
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
    paddingBottom: 25,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  price: {
    color: '#006B4F',
    fontWeight: 'bold',
    marginTop: 7,
  },
  stock: {
    color: '#888',
    fontSize: 12,
    marginTop: 5,
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    backgroundColor: '#006B4F',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 18,
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 50,
    lineHeight: 22,
  },
  footer: {
    backgroundColor: 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#777',
    fontSize: 13,
  },
  totalPrice: {
    color: '#006B4F',
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 5,
  },
  cartButton: {
    backgroundColor: '#006B4F',
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  cartButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
