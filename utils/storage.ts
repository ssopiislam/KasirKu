import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type TransactionItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
};

export type Transaction = {
  id: string;
  date: string;
  paymentMethod: 'Tunai' | 'QRIS';
  total: number;
  items: TransactionItem[];
  photoUri: string | null;
};

const CATEGORY_KEY = '@kasirku_categories';
const PRODUCT_KEY = '@kasirku_products';
const CART_KEY = '@kasirku_cart';
const TRANSACTION_KEY = '@kasirku_transactions';

export const getCategories = async (): Promise<Category[]> => {
  try {
    const data = await AsyncStorage.getItem(CATEGORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Gagal mengambil kategori:', error);
    return [];
  }
};

export const saveCategories = async (data: Category[]) => {
  await AsyncStorage.setItem(CATEGORY_KEY, JSON.stringify(data));
};

export const getProducts = async (): Promise<Product[]> => {
  try {
    const data = await AsyncStorage.getItem(PRODUCT_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Gagal mengambil produk:', error);
    return [];
  }
};

export const saveProducts = async (data: Product[]) => {
  await AsyncStorage.setItem(PRODUCT_KEY, JSON.stringify(data));
};

export const getCart = async (): Promise<CartItem[]> => {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Gagal mengambil keranjang:', error);
    return [];
  }
};

export const saveCart = async (data: CartItem[]) => {
  await AsyncStorage.setItem(CART_KEY, JSON.stringify(data));
};

// Mengambil semua riwayat transaksi
export const getTransactions = async (): Promise<Transaction[]> => {
  try {
    const data = await AsyncStorage.getItem(TRANSACTION_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Gagal mengambil transaksi:', error);
    return [];
  }
};

// Menyimpan salinan foto ke penyimpanan permanen aplikasi
export const savePaymentPhoto = async (
  photoUri: string
): Promise<string> => {
  const directory = FileSystem.documentDirectory;

  if (!directory) {
    throw new Error('Penyimpanan aplikasi tidak tersedia.');
  }

  const folder = directory + 'bukti-pembayaran/';

  const folderInfo = await FileSystem.getInfoAsync(folder);

  if (!folderInfo.exists) {
    await FileSystem.makeDirectoryAsync(folder, {
      intermediates: true,
    });
  }

  const extension =
    photoUri.split('?')[0].split('.').pop()?.toLowerCase() || 'jpg';

  const fileName = `bukti-${Date.now()}.${extension}`;
  const destination = folder + fileName;

  await FileSystem.copyAsync({
    from: photoUri,
    to: destination,
  });

  return destination;
};

// Menyimpan transaksi, mengurangi stok, dan mengosongkan keranjang
export const completeTransaction = async (
  paymentMethod: 'Tunai' | 'QRIS',
  photoUri?: string
): Promise<Transaction> => {
  const cart = await getCart();
  const products = await getProducts();
  const transactions = await getTransactions();

  if (cart.length === 0) {
    throw new Error('Keranjang masih kosong.');
  }

  if (paymentMethod === 'QRIS' && !photoUri) {
    throw new Error('Foto bukti pembayaran QRIS belum tersedia.');
  }

  const transactionItems: TransactionItem[] = [];

  let total = 0;

  // Periksa produk dan stok sebelum menyimpan transaksi
  for (const item of cart) {
    const product = products.find(
      p => p.id === item.productId
    );

    if (!product) {
      throw new Error('Ada produk yang tidak ditemukan.');
    }

    if (item.quantity > product.stock) {
      throw new Error(
        `Stok ${product.name} tidak mencukupi.`
      );
    }

    const subtotal = product.price * item.quantity;

    transactionItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal,
    });

    total += subtotal;
  }

  // Salin foto sebelum transaksi disimpan
  let savedPhoto: string | null = null;

  if (photoUri) {
    savedPhoto = await savePaymentPhoto(photoUri);
  }

  // Hitung stok terbaru
  const updatedProducts = products.map(product => {
    const orderedItem = cart.find(
      item => item.productId === product.id
    );

    if (!orderedItem) {
      return product;
    }

    return {
      ...product,
      stock: product.stock - orderedItem.quantity,
    };
  });

  const transaction: Transaction = {
    id: `TRX-${Date.now()}`,
    date: new Date().toISOString(),
    paymentMethod,
    total,
    items: transactionItems,
    photoUri: savedPhoto,
  };

  // Simpan data transaksi dan stok terbaru
  await saveProducts(updatedProducts);

  await AsyncStorage.setItem(
    TRANSACTION_KEY,
    JSON.stringify([transaction, ...transactions])
  );

  // Kosongkan keranjang setelah berhasil disimpan
  await saveCart([]);

  return transaction;
};
