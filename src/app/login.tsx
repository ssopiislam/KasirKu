    import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
  if (!username || !password) {
    Alert.alert('Perhatian', 'Username dan password harus diisi!');
    return;
  }

  router.replace('/home');
};

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.logo}>
        <Text style={styles.logoText}>K</Text>
      </View>

      <Text style={styles.title}>KasirKu</Text>
      <Text style={styles.subtitle}>
        Silakan masuk ke akun Anda
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Masuk</Text>
        </Pressable>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>
            Belum punya akun?{' '}
          </Text>

          <Pressable onPress={() => router.push('/register')}>
            <Text style={styles.registerLink}>Daftar</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.footer}>
        KasirKu - Kasir Praktis, Usaha Makin Lancar
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  logo: {
    width: 75,
    height: 75,
    backgroundColor: '#006B4F',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#006B4F',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 8,
    marginBottom: 35,
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#333333',
    backgroundColor: '#FAFAFA',
  },

  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#006B4F',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },

  registerText: {
    color: '#666666',
    fontSize: 14,
  },

  registerLink: {
    color: '#006B4F',
    fontSize: 14,
    fontWeight: 'bold',
  },

  footer: {
    position: 'absolute',
    bottom: 25,
    color: '#999999',
    fontSize: 11,
  },
});
