
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

import {
  getProducts,
  saveProducts,
  getCategories,
  type Product,
  type Category,
} from '../../utils/storage';

export default function ProductsScreen() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const savedProducts = await getProducts();
    const savedCategories = await getCategories();

    setProducts(savedProducts);
    setCategories(savedCategories);
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setStock('');
    setSelectedCategory('');
    setEditingId(null);
  };

  const handleSave = async () => {
    if (
      !name.trim() ||
      !price.trim() ||
      !stock.trim() ||
      !selectedCategory
    ) {
      Alert.alert('Perhatian', 'Lengkapi semua data produk!');
      return;
    }

    const priceNumber = Number(price);
    const stockNumber = Number(stock);

    if (
      !Number.isFinite(priceNumber) ||
      !Number.isInteger(stockNumber) ||
      priceNumber <= 0 ||
      stockNumber < 0
    ) {
      Alert.alert('Perhatian', 'Harga harus lebih dari 0 dan stok tidak boleh negatif!');
      return;
    }

    let updatedProducts: Product[];

    if (editingId) {
      updatedProducts = products.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name: name.trim(),
              price: priceNumber,
              stock: stockNumber,
              category: selectedCategory,
            }
          : item
      );
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: name.trim(),
        price: priceNumber,
        stock: stockNumber,
        category: selectedCategory,
      };

      updatedProducts = [...products, newProduct];
    }

    await saveProducts(updatedProducts);
    setProducts(updatedProducts);
    resetForm();

    Alert.alert('Berhasil', 'Produk berhasil disimpan!');
  };

  const handleEdit = (item: Product) => {
    setEditingId(item.id);
    setName(item.name);
    setPrice(String(item.price));
    setStock(String(item.stock));
    setSelectedCategory(item.category);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Hapus Produk', 'Yakin ingin menghapus produk ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          const updatedProducts = products.filter(
            (item) => item.id !== id
          );

          await saveProducts(updatedProducts);
          setProducts(updatedProducts);
        },
      },
    ]);
  };

  const formatRupiah = (value: number) =>
    'Rp' + value.toLocaleString('id-ID');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Daftar Produk</Text>
        <Text style={styles.subtitle}>
          Kelola semua barang tokomu di sini
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.formTitle}>
          {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
        </Text>

        <Text style={styles.label}>Nama Produk</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Nasi Goreng"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Harga Produk</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 15000"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Stok Produk</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 20"
          value={stock}
          onChangeText={setStock}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Pilih Kategori</Text>

        <View style={styles.categoryList}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.name &&
                  styles.categoryActive,
              ]}
              onPress={() => setSelectedCategory(category.name)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.name &&
                    styles.categoryTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {categories.length === 0 && (
          <Text style={styles.empty}>
            Tambahkan kategori terlebih dahulu.
          </Text>
        )}

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            {editingId ? 'Simpan Perubahan' : '+ Tambah Produk'}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity onPress={resetForm}>
            <Text style={styles.cancelText}>Batal Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>
          Semua Produk ({products.length})
        </Text>
      </View>

      {products.map((item) => (
        <View key={item.id} style={styles.productCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.productName}>{item.name}</Text>

            <Text style={styles.productInfo}>
              Kategori: {item.category}
            </Text>

            <Text style={styles.productInfo}>
              Stok: {item.stock}
            </Text>

            <Text style={styles.productPrice}>
              {formatRupiah(item.price)}
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => handleEdit(item)}
            >
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteText}>Hapus</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {products.length === 0 && (
        <Text style={styles.empty}>
          Belum ada produk. Silakan tambahkan produk baru.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F6',
  },
  header: {
    backgroundColor: '#006B4F',
    padding: 24,
    paddingTop: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  back: {
    color: 'white',
    fontSize: 16,
    marginBottom: 15,
  },
  title: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#D5EDE3',
    marginTop: 5,
  },
  form: {
    backgroundColor: 'white',
    margin: 16,
    padding: 18,
    borderRadius: 15,
  },
  formTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#006B4F',
    marginBottom: 15,
  },
  label: {
    fontWeight: '600',
    marginBottom: 7,
    marginTop: 10,
    color: '#333',
  },
  input: {
    backgroundColor: '#F5F7F6',
    borderWidth: 1,
    borderColor: '#E0E7E3',
    borderRadius: 9,
    padding: 12,
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: '#006B4F',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  categoryActive: {
    backgroundColor: '#006B4F',
  },
  categoryText: {
    color: '#006B4F',
  },
  categoryTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#006B4F',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  saveText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cancelText: {
    color: '#D9534F',
    textAlign: 'center',
    marginTop: 12,
  },
  listHeader: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  listTitle: {
    fontSize: 19,
    fontWeight: 'bold',
  },
  productCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  productInfo: {
    color: '#777',
    marginTop: 4,
  },
  productPrice: {
    color: '#006B4F',
    fontWeight: 'bold',
    marginTop: 5,
  },
  actions: {
    gap: 7,
  },
  editButton: {
    backgroundColor: '#E8F3EE',
    padding: 9,
    borderRadius: 7,
  },
  editText: {
    color: '#006B4F',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FCECEC',
    padding: 9,
    borderRadius: 7,
  },
  deleteText: {
    color: '#C0392B',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    margin: 20,
  },
});
