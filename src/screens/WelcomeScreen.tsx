import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../theme/colors';

type WelcomeScreenProps = {
  onNavigateToRegister: () => void;
  onNavigateToLogin: () => void;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onNavigateToRegister,
  onNavigateToLogin,
}) => {
  const {height } = useWindowDimensions();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Layer Background: Awan & Gelembung Transparan  */}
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
        {/* Kontainer Utama Satu Layar Penuh */}
        <View style={styles.fullContainer}>
          {/* Bagian Hero: Logo & Identitas */}
          <View style={styles.heroSection}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('../assets/images/monyfam_logo.png')}
                style={{ width: 350, height: 350 }}
                resizeMode="contain"
                accessibilityLabel="Logo MonyFam"
              />
            </View>

            {/* Slogan & Tagline */}
            <View style={styles.textWrapper}>
              <View style={styles.sloganBadge}>
                <Text style={styles.sloganText}>
                  ONE FAMILY, ONE FINANCIAL FUTURE
                </Text>
              </View>

              <Text style={styles.tagline}>
                Kelola keuangan keluarga{'\n'}lebih mudah, bersama-sama!
              </Text>
            </View>
          </View>

          {/* Bagian Bawah: Aksi Tombol */}
          <View style={styles.bottomSection}>
            {/* Tombol Utama: Daftar Sekarang */}
            <Pressable
              style={({ pressed }) => [
                styles.btnPrimary,
                pressed && styles.btnPrimaryPressed,
              ]}
              onPress={onNavigateToRegister}
              android_ripple={{ color: '#1D4ED8' }}
              accessibilityRole="button"
              accessibilityLabel="Daftar Sekarang">
              <Text style={styles.btnPrimaryText}>Daftar Sekarang</Text>
            </Pressable>

            {/* Tombol Kedua: Sudah punya akun? Masuk */}
            <Pressable
              style={({ pressed }) => [
                styles.btnSecondary,
                pressed && styles.btnSecondaryPressed,
              ]}
              onPress={onNavigateToLogin}
              android_ripple={{ color: Colors.secondaryBlue }}
              accessibilityRole="button"
              accessibilityLabel="Sudah punya akun? Masuk">
              <Text style={styles.btnSecondaryText}>
                Sudah punya akun?{' '}
                <Text style={styles.btnSecondaryBold}>Masuk</Text>
              </Text>
            </Pressable>

            {/* Catatan Kaki */}
            <Text style={styles.footerNote}>
              Dengan melanjutkan, Anda menyetujui Ketentuan Layanan & Kebijakan{'\n'}Privasi MonyFam.
            </Text>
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

  /* ── Hero / Logo & Tagline ── */
  heroSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -10,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  textWrapper: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  sloganBadge: {
    backgroundColor: '#DCEBFE',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 12,
  },
  sloganText: {
    color: Colors.primaryBlue,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  tagline: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    color: '#1E293B',
    textAlign: 'center',
  },

  /* ── Tombol Bawah ── */
  bottomSection: {
    width: '100%',
    gap: 12,
  },
  btnPrimary: {
    width: '100%',
    height: 56,
    backgroundColor: Colors.primaryBlue,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  btnPrimaryPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  btnPrimaryText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  btnSecondary: {
    width: '100%',
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: Colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },
  btnSecondaryPressed: {
    backgroundColor: Colors.secondaryBlue,
    transform: [{ scale: 0.99 }],
  },
  btnSecondaryText: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '400',
  },
  btnSecondaryBold: {
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
  footerNote: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 4,
  },
});

export default WelcomeScreen;
