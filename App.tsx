
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WelcomeScreen from './src/screens/WelcomeScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen, { User } from './src/screens/DashboardScreen';

// Daftar nama layar yang tersedia
type ScreenName =
  | 'Loading'
  | 'Welcome'
  | 'Register'
  | 'Login'
  | 'Dashboard';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] =
    useState<ScreenName>('Loading');

  const [user, setUser] = useState<User | null>(null);

  const navigate = (screen: ScreenName) => {
    setCurrentScreen(screen);
  };

  // Mengecek token ketika aplikasi pertama kali dibuka
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');

        // Kalau tidak ada token, tampilkan Welcome
        if (!token) {
          setCurrentScreen('Welcome');
          return;
        }

        // Mengecek apakah token masih valid
        const response = await fetch(
          'http://10.0.2.2:8000/api/user',
          {
            method: 'GET',
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (response.ok) {
          const userData = await response.json();

          setUser(userData);
          setCurrentScreen('Dashboard');
        } else {
          // Token tidak valid
          await AsyncStorage.removeItem('userToken');
          await AsyncStorage.removeItem('userData');

          setUser(null);
          setCurrentScreen('Welcome');
        }
      } catch (error) {
        console.log('AUTO LOGIN ERROR:', error);
        // Jika server tidak bisa dihubungi,
        // token tidak langsung dihapus
        setCurrentScreen('Welcome');

        Alert.alert(
          'Koneksi Bermasalah',
          'Tidak dapat menghubungi server. Pastikan Laravel sedang berjalan.',
        );
      }
    };

    checkLogin();
  }, []);

  // Proses logout
  const handleLogout = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');

      if (token) {
        await fetch('http://10.0.2.2:8000/api/logout', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.log('Logout API error:', error);
    } finally {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');

      setUser(null);
      setCurrentScreen('Welcome');
    }
  };

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      {currentScreen === 'Loading' && (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={{ marginTop: 12 }}>
            Memeriksa akun...
          </Text>
        </View>
      )}

      {currentScreen === 'Welcome' && (
        <WelcomeScreen
          onNavigateToRegister={() => navigate('Register')}
          onNavigateToLogin={() => navigate('Login')}
        />
      )}

      {currentScreen === 'Register' && (
        <RegisterScreen
          onBack={() => navigate('Welcome')}
          onNavigateToLogin={() => navigate('Login')}
        />
      )}

      {currentScreen === 'Login' && (
        <LoginScreen
          onBack={() => navigate('Welcome')}
          onNavigateToRegister={() => navigate('Register')}
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser);
            setCurrentScreen('Dashboard');
          }}
        />
      )}

      {currentScreen === 'Dashboard' && user && (
        <DashboardScreen
          user={user}
          onLogout={handleLogout}
        />
      )}
    </SafeAreaProvider>
  );
};

export default App;
