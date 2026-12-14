import React, {useState} from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../theme/colors';


type RegisterScreenProps = {
  onBack: () => void;
  onNavigateToLogin: () => void;
};

const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onBack,
  onNavigateToLogin,
}) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const handleRegister = async () => {
  // 1. Periksa apakah semua input sudah diisi
  if (!name || !email || !phone || !password || !passwordConfirmation) {
    Alert.alert('Peringatan', 'Semua kolom wajib diisi!');
    return;
  }

  // 2. Periksa kesamaan password
  if (password !== passwordConfirmation) {
    Alert.alert('Peringatan', 'Konfirmasi kata sandi tidak cocok!');
    return;
  }

  try {
    // 3. Kirim data ke Laravel
    const response = await fetch('http://10.0.2.2:8000/api/register', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name,
        email: email,
        phone: phone,
        password: password,
        password_confirmation: passwordConfirmation,
      }),
    });

    // 4. Ambil hasil dari Laravel
    const data = await response.json();

    // 5. Periksa hasil registrasi
    if (response.ok) {
      Alert.alert('Berhasil!', 'Akun MonyFam berhasil dibuat!');
    } else {
      Alert.alert(
        'Registrasi Gagal',
        data.message || 'Terjadi kesalahan saat mendaftar.',
      );
    }

  } catch (error) {
    Alert.alert(
      'Kesalahan',
      'Tidak dapat terhubung ke server Laravel.',
    );
    console.log(error);
  }
};

  const {height } = useWindowDimensions();
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      {/* Layer Background: Awan & Gelembung Transparan — HARUS di luar SafeAreaView agar pointerEvents="none" tidak memblokir touch */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* Gelembung Kiri Atas */}
          <View
            style={[
              styles.bubbleOutline,
                { width: 220, height: 220, top: -50, left: -40 },
              ]}
          />
          <View
            style={[
              styles.bubbleSoft,
              { width: 130, height: 130, top: 85, left: -35 },
            ]}
          />
      
          {/* Gelembung Kanan Atas */}
          <View
            style={[
              styles.bubbleSoft,
              { width: 180, height: 180, top: 30, right: -45 },
            ]}
          />
          <View
            style={[
              styles.bubbleOutline,
              { width: 75, height: 75, top: 75, right: 95 },
            ]}
          />
          <View
            style={[
              styles.bubbleSoft,
              { width: 52, height: 52, top: 24, right: 135 },
            ]}
          />
      
          {/* Gelembung Aksen Mengambang Tengah */}
          <View
            style={[
              styles.bubbleSoft,
              { width: 85, height: 85, top: height * 0.32, right: 20 },
            ]}
          />
          <View
            style={[
              styles.bubbleSoft,
              { width: 65, height: 65, top: height * 0.42, left: 24 },
            ]}
          />
          <View
            style={[
              styles.bubbleOutline,
              { width: 38, height: 38, top: height * 0.50, left: 32 },
            ]}
          />
      
          {/* Awan Lembut Bagian Bawah */}
          <View
            style={[
              styles.bubbleSoft,
              { width: 260, height: 260, bottom: 90, left: -70 },
            ]}
          />
          <View
            style={[
              styles.bubbleSoft,
              { width: 220, height: 220, bottom: 110, right: -60 },
            ]}
          />
        </View>
      

      <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <Pressable style={styles.backBtn} onPress={onBack}>
          <View style={styles.backArrow} />
          <Text style={styles.backText}>Kembali</Text>
        </Pressable>

        {/* Content placeholder */}
        <View style={styles.content}>
          <View style={styles.iconPlaceholder}>
            <Image
              source={require('../assets/images/monyfam_logo2.png')}
              style={{ width: 250, height: 100 }} />
          </View>
          <Text style={styles.title}>Selamat Datang!</Text>
          <Text style={styles.subtitle}>
            Daftar Untuk Mengelola Keuangan Keluarga Anda
          </Text>

          <View style={styles.formContainer}>
            <View >
              <View>
                <Text style={styles.label}>Nama Lengkap</Text>
                <TextInput 
                style={styles.input} 
                placeholder='Masukkan nama lengkap anda...'
                value={name}
                onChangeText={setName}>
                </TextInput>
              </View>
              <View>
                <Text style={styles.label}>Email</Text>
                <TextInput 
                style={styles.input} 
                placeholder='Masukkan email anda...'
                value={email}
                onChangeText={setEmail}>
                </TextInput>
              </View>
              <View>
                <Text style={styles.label}>Nomor Telepon</Text>
                <TextInput 
                style={styles.input} 
                placeholder='Masukkan nomor telepon anda...'
                value={phone}
                onChangeText={setPhone}>
                </TextInput>
              </View>
              <View>
                <Text style={styles.label}>Kata Sandi</Text>
                <TextInput 
                style={styles.input} 
                placeholder='Masukkan kata sandi anda...'
                value={password}
                onChangeText={setPassword} secureTextEntry>
                </TextInput>
              </View>
              <View>
                <Text style={styles.label}>Konfirmasi Kata Sandi</Text>
                <TextInput 
                style={styles.input} 
                placeholder='konfirmasi kata sandi anda...'
                value={passwordConfirmation}
                onChangeText={setPasswordConfirmation}
                secureTextEntry={true}>
                </TextInput>
              </View>
            </View>
          </View>
          <View style={styles.buttonView}>
            <Pressable
            style={({ pressed }) => [
                pressed && styles.btnPrimaryPressed,
              ]}
              onPress={handleRegister}
              accessibilityRole="button">
              <View style={styles.buttonRegister}>
                <Text style={styles.labelRegist}>Daftar Sekarang</Text>
              </View>
            </Pressable>
            <Pressable style={({ pressed }) => [
                pressed && styles.btnSecondaryPressed,
              ]}
              onPress={onNavigateToLogin}
              android_ripple={{ color: Colors.secondaryBlue }}
              accessibilityRole="button">
              <Text style={{textAlign: 'center', marginTop: 10}}>
                Sudah Punya Akun? {''}
                <Text style={styles.btnSecondaryBold}>Masuk Disini</Text>
                </Text>
            </Pressable>
          </View>
        </View>
      </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#EDF5FF', // Biru langit cerah lembut seperti di referensi
  },
  bubbleSoft: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.62)',
  },
  bubbleOutline: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.32)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.85)',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  fullContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: 'transparent',
  },
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingRight: 16,
  },
  backArrow: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: Colors.primaryBlue,
    transform: [{ rotate: '45deg' }],
    marginLeft: 4,
  },
  backText: {
    color: Colors.primaryBlue,
    fontSize: 15,
    fontWeight: '600',
  },
  content: {

  },
  iconPlaceholder: {
    marginLeft: 50
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
  },
  formContainer: {
    // backgroundColor: 'red',
    height: '450',
    width: '100%',
    marginTop: 15,
    marginRight: 15,
  },
  label:{
    marginBottom: 5,
    marginHorizontal: 2,
    fontSize: 16,
  },
  input:{
    width: '100%',
    height: 45,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primaryBlue,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 15,
  },
  buttonView:{
    // backgroundColor:'red',
    height: '120',
    marginTop: 8
  },
  buttonRegister:{
    width: '100%',
    height: 54,
    backgroundColor: '#0B3B8C', // Biru Navy dari teks "Mony" di logo
    borderRadius: 16,           // Serasi dengan sudut input field
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    // Shadow halus agar tombol terangkat
    shadowColor: '#0B3B8C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  labelRegist:{
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',          
    letterSpacing: 0.4,         
  },
  btnSecondaryPressed: {
    backgroundColor: Colors.secondaryBlue,
    transform: [{ scale: 0.99 }],
  },
  btnPrimaryPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  chip: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.primaryBlue,
    backgroundColor: Colors.white,
  },
  chipText: {
    fontSize: 14,
    color: Colors.text,
  },
  chipBold: {
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
  btnSecondaryBold: {
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
});

export default RegisterScreen;
