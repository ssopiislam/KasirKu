
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  getCategories,
  saveCategories,
  type Category,
} from '../../utils/storage';

const defaultCategories: Category[] = [
  { id: '1', name: 'Makanan' },
  { id: '2', name: 'Minuman' },
  { id: '3', name: 'Snack' },
  { id: '4', name: 'Kebutuhan Rumah' },
  { id: '5', name: 'Alat Tulis' },
  { id: '6', name: 'Lainnya' },
];

const getCategoryIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'makanan': return '🍜';
    case 'minuman': return '🥤';
    case 'snack': return '🍬';
    case 'kebutuhan rumah': return '🏠';
    case 'alat tulis': return '✏️';
    case 'pakaian': return '👕';
    default: return '📦';
  }
};

export default function CategoriesScreen() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const saved = await getCategories();

    if (saved.length === 0) {
      await saveCategories(defaultCategories);
      setCategories(defaultCategories);
    } else {
      setCategories(saved);
    }
  };

  const handleAddCategory = async () => {
    const name = newCategory.trim();

    if (!name) {
      Alert.alert('Perhatian', 'Nama kategori belum diisi!');
      return;
    }

    const alreadyExists = categories.some(
      item => item.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      Alert.alert('Perhatian', 'Kategori sudah tersedia!');
      return;
    }

    const updated = [
      ...categories,
      { id: Date.now().toString(), name },
    ];

    await saveCategories(updated);
    setCategories(updated);
    setNewCategory('');

    Alert.alert('Berhasil', 'Kategori berhasil ditambahkan!');
  };

  const handleDeleteCategory = (item: Category) => {
    Alert.alert(
      'Hapus Kategori',
      `Yakin ingin menghapus kategori ${item.name}?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const updated = categories.filter(
              category => category.id !== item.id
            );

            await saveCategories(updated);
            setCategories(updated);
          },
        },
      ]
    );
  };

  const openCategory = (item: Category) => {
    router.push({
      pathname: '/category-order',
      params: { category: item.name },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Daftar Kategori</Text>
        <Text style={styles.subtitle}>
          Pilih kategori untuk melihat dan memesan produk
        </Text>
      </View>

      <View style={styles.addContainer}>
        <Text style={styles.sectionTitle}>Tambah Kategori</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama kategori"
          value={newCategory}
          onChangeText={setNewCategory}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddCategory}
        >
          <Text style={styles.addButtonText}>+ Tambah Kategori</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Belum ada kategori.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => openCategory(item)}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>
                {getCategoryIcon(item.name)}
              </Text>
            </View>

            <View style={styles.categoryInfo}>
              <Text style={styles.categoryName}>{item.name}</Text>
              <Text style={styles.categoryDescription}>
                Ketuk untuk melihat produk
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDeleteCategory(item)}
            >
              <Text style={styles.deleteText}>Hapus</Text>
            </TouchableOpacity>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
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
  addContainer: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 9,
    padding: 12,
    fontSize: 14,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#006B4F',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 25,
  },
  categoryCard: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 13,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#E6F4EF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 25,
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  categoryDescription: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: '#FCEAEA',
    paddingVertical: 7,
    paddingHorizontal: 9,
    borderRadius: 7,
  },
  deleteText: {
    color: '#D32F2F',
    fontSize: 11,
    fontWeight: 'bold',
  },
  arrow: {
    color: '#888',
    fontSize: 23,
    marginLeft: 8,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
  },
});
