import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Logo */}
      <View style={styles.logo}>
        <Text style={styles.logoIcon}>▤</Text>
      </View>

      {/* Nama aplikasi */}
      <Text style={styles.title}>KasirKu</Text>
      <Text style={styles.subtitle}>
        Kasir Praktis, Usaha Makin Lancar
      </Text>

      {/* Ilustrasi toko */}
      <View style={styles.shop}>
        <View style={styles.roof} />

        <View style={styles.awning}>
          {Array.from({ length: 5 }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.awningStripe,
                {
                  backgroundColor:
                    index % 2 === 0 ? '#FFFFFF' : '#E7D68A',
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.shopBody}>
          <View style={styles.shopWindow} />
          <View style={styles.shopDoor} />
          <View style={styles.shopCounter} />
        </View>

        <View style={styles.shopBase} />
      </View>

      {/* Tombol Mulai */}
      <Pressable
        style={styles.button}
        onPress={() => router.push('/login')}
      >
        <Text style={styles.buttonText}>Mulai →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#006B4F',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 18,
    borderWidth: 5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    color: '#FFFFFF',
    fontSize: 55,
    fontWeight: 'bold',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 15,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 7,
  },
  shop: {
    width: 220,
    height: 175,
    marginTop: 45,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  roof: {
    width: 185,
    height: 18,
    backgroundColor: '#E7D68A',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  awning: {
    width: 195,
    height: 35,
    flexDirection: 'row',
    overflow: 'hidden',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  awningStripe: {
    flex: 1,
  },
  shopBody: {
    width: 175,
    height: 85,
    backgroundColor: '#F4E9C9',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingTop: 10,
  },
  shopWindow: {
    width: 65,
    height: 45,
    backgroundColor: '#176B59',
    borderWidth: 4,
    borderColor: '#D9C68B',
  },
  shopDoor: {
    width: 42,
    height: 62,
    backgroundColor: '#B6D5C2',
    borderWidth: 3,
    borderColor: '#D9C68B',
  },
  shopCounter: {
    position: 'absolute',
    bottom: 5,
    width: 150,
    height: 8,
    backgroundColor: '#C8A75A',
  },
  shopBase: {
    width: 200,
    height: 10,
    backgroundColor: '#D9C68B',
    borderRadius: 5,
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 55,
  },
  buttonText: {
    color: '#006B4F',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
