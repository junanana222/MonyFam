import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../theme/colors';

export type User = {
  id: number;
  name: string;
  email: string;
};

export type DashboardScreenProps = {
  user: User;
  onLogout: () => void;
};

type TabMenu = 'Beranda' | 'Transaksi' | 'Anggaran' | 'Profil';

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabMenu>('Beranda');

  // Format mata uang Rupiah
  const formatRupiah = (nominal: number): string => {
    return 'Rp ' + nominal.toLocaleString('id-ID');
  };

  // Nilai awal data keuangan (default 0 sesuai instruksi)
  const totalPemasukan = 0;
  const totalPengeluaran = 0;
  const sisaSaldo = totalPemasukan - totalPengeluaran;

  // Nilai awal anggaran bulanan (belum diatur)
  const totalAnggaran = 0;
  const anggaranTerpakai = 0;
  const persentaseAnggaran =
    totalAnggaran > 0
      ? Math.min(Math.round((anggaranTerpakai / totalAnggaran) * 100), 100)
      : 0;

  // Daftar transaksi awal (kosong)
  const transaksiList: Array<{
    id: string;
    nama: string;
    tanggal: string;
    kategori: string;
    nominal: number;
    tipe: 'masuk' | 'keluar';
  }> = [];

  // Sapaan dinamis sesuai waktu
  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat pagi';
    if (hour < 15) return 'Selamat siang';
    if (hour < 18) return 'Selamat sore';
    return 'Selamat malam';
  };

  const handleLogoutConfirm = () => {
    Alert.alert(
      'Keluar dari Akun',
      'Apakah Anda yakin ingin keluar dari akun MonyFam?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: onLogout,
        },
      ],
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Layer Background: Awan & Gelembung Transparan Khas MonyFam */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={[
            styles.bubbleOutline,
            { width: 220, height: 220, top: -60, left: -40 },
          ]}
        />
        <View
          style={[
            styles.bubbleSoft,
            { width: 140, height: 140, top: 40, right: -50 },
          ]}
        />
        <View
          style={[
            styles.bubbleSoft,
            { width: 80, height: 80, top: 180, left: -20 },
          ]}
        />
        <View
          style={[
            styles.bubbleOutline,
            { width: 60, height: 60, top: 220, right: 30 },
          ]}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* ── A. HEADER ── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.greetingRow}>
              <Text style={styles.greetingText}>{getGreeting()},</Text>
            </View>
            <Text style={styles.userName} numberOfLines={1}>
              {user?.name || 'Keluarga Mony'}
            </Text>
            <Text style={styles.appSlogan}>One Family, One Financial Future</Text>
          </View>

          <View style={styles.headerRight}>
            {/* Tombol Notifikasi */}
            <Pressable
              style={({ pressed }) => [
                styles.iconBtn,
                pressed && styles.btnPressed,
              ]}
              onPress={() => Alert.alert('Notifikasi', 'Belum ada notifikasi baru.')}
              accessibilityRole="button"
              accessibilityLabel="Notifikasi">
              <View style={styles.bellIcon}>
                <View style={styles.bellTop} />
                <View style={styles.bellBody} />
                <View style={styles.bellClapper} />
              </View>
              {/* Dot Notifikasi */}
              <View style={styles.notificationDot} />
            </Pressable>

            {/* Avatar / Logo MonyFam */}
            <Pressable
              style={({ pressed }) => [
                styles.avatarBtn,
                pressed && styles.btnPressed,
              ]}
              onPress={handleLogoutConfirm}
              accessibilityRole="button"
              accessibilityLabel="Menu Pengguna / Keluar">
              <Image
                source={require('../assets/images/app_icon.png')}
                style={styles.avatarImage}
                resizeMode="contain"
              />
            </Pressable>
          </View>
        </View>

        {/* ── AREA KONTEN UTAMA (SCROLLABLE) ── */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* ── B. RINGKASAN KEUANGAN ── */}
          <View style={styles.section}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View style={styles.summaryBadge}>
                  <Text style={styles.summaryBadgeText}>DOMPET KELUARGA</Text>
                </View>
                <Text style={styles.summaryPeriod}>Bulan Ini</Text>
              </View>

              <Text style={styles.balanceLabel}>Sisa Saldo Keluarga</Text>
              <Text style={styles.balanceValue}>{formatRupiah(sisaSaldo)}</Text>

              {/* Garis Pembagi */}
              <View style={styles.cardDivider} />

              {/* Rincian Pemasukan & Pengeluaran */}
              <View style={styles.statsRow}>
                {/* Pemasukan */}
                <View style={styles.statItem}>
                  <View style={styles.statIconBadgeIncome}>
                    <Text style={styles.statArrowIncome}>↓</Text>
                  </View>
                  <View style={styles.statInfo}>
                    <Text style={styles.statLabel}>Total Pemasukan</Text>
                    <Text style={styles.incomeValue}>
                      {formatRupiah(totalPemasukan)}
                    </Text>
                  </View>
                </View>

                {/* Pemisah Vertikal */}
                <View style={styles.verticalDivider} />

                {/* Pengeluaran */}
                <View style={styles.statItem}>
                  <View style={styles.statIconBadgeExpense}>
                    <Text style={styles.statArrowExpense}>↑</Text>
                  </View>
                  <View style={styles.statInfo}>
                    <Text style={styles.statLabel}>Total Pengeluaran</Text>
                    <Text style={styles.expenseValue}>
                      {formatRupiah(totalPengeluaran)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* ── C. ANGGARAN KELUARGA ── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Anggaran Keluarga</Text>
              <Pressable
                onPress={() =>
                  Alert.alert('Atur Anggaran', 'Fitur atur anggaran akan segera hadir!')
                }>
                <Text style={styles.sectionLink}>Atur Anggaran</Text>
              </Pressable>
            </View>

            <View style={styles.budgetCard}>
              {totalAnggaran > 0 ? (
                <>
                  <View style={styles.budgetRow}>
                    <Text style={styles.budgetLabel}>Terpakai dari Anggaran</Text>
                    <Text style={styles.budgetPercentage}>
                      {persentaseAnggaran}%
                    </Text>
                  </View>

                  {/* Progress Bar */}
                  <View style={styles.progressBarTrack}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: `${persentaseAnggaran}%` },
                      ]}
                    />
                  </View>

                  <View style={styles.budgetAmounts}>
                    <Text style={styles.budgetAmountText}>
                      Terpakai: {formatRupiah(anggaranTerpakai)}
                    </Text>
                    <Text style={styles.budgetAmountText}>
                      Batas: {formatRupiah(totalAnggaran)}
                    </Text>
                  </View>
                </>
              ) : (
                <View style={styles.budgetEmptyContainer}>
                  <View style={styles.budgetEmptyIconWrapper}>
                    <Text style={styles.budgetEmptyIcon}>📊</Text>
                  </View>
                  <View style={styles.budgetEmptyTextWrapper}>
                    <Text style={styles.budgetEmptyTitle}>
                      Anggaran Belum Diatur
                    </Text>
                    <Text style={styles.budgetEmptySubtitle}>
                      Tentukan target pengeluaran bulanan agar keuangan keluarga
                      tetap terkendali.
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* ── D. TRANSAKSI TERBARU ── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Transaksi Terbaru</Text>
              <Pressable
                onPress={() =>
                  Alert.alert('Riwayat Transaksi', 'Halaman riwayat transaksi lengkap akan segera hadir.')
                }>
                <Text style={styles.sectionLink}>Lihat Semua</Text>
              </Pressable>
            </View>

            {transaksiList.length > 0 ? (
              <View style={styles.transactionListCard}>
                {transaksiList.map((item) => (
                  <View key={item.id} style={styles.transactionItem}>
                    <View style={styles.transactionLeft}>
                      <View
                        style={[
                          styles.transactionIconBg,
                          item.tipe === 'masuk'
                            ? styles.transactionIconIncome
                            : styles.transactionIconExpense,
                        ]}>
                        <Text style={styles.transactionIconText}>
                          {item.tipe === 'masuk' ? '↓' : '↑'}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.transactionName}>{item.nama}</Text>
                        <Text style={styles.transactionDate}>
                          {item.tanggal} • {item.kategori}
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={[
                        styles.transactionAmount,
                        item.tipe === 'masuk'
                          ? styles.transactionAmountIncome
                          : styles.transactionAmountExpense,
                      ]}>
                      {item.tipe === 'masuk' ? '+' : '-'} {formatRupiah(item.nominal)}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              /* Tampilan Kosong Informatif */
              <View style={styles.emptyCard}>
                <View style={styles.emptyIconCircle}>
                  <Text style={styles.emptyIconText}>📋</Text>
                </View>
                <Text style={styles.emptyTitle}>Belum Ada Transaksi</Text>
                <Text style={styles.emptySubtitle}>
                  Transaksi pemasukan dan pengeluaran keluarga bulan ini akan muncul
                  di sini setelah Anda mencatatnya.
                </Text>
                <Pressable
                  style={({ pressed }) => [
                    styles.addTransactionBtn,
                    pressed && styles.btnPressed,
                  ]}
                  onPress={() =>
                    Alert.alert(
                      'Tambah Transaksi',
                      'Fitur pencatatan transaksi akan segera tersedia!',
                    )
                  }
                  accessibilityRole="button">
                  <Text style={styles.addTransactionBtnText}>
                    + Catat Transaksi Baru
                  </Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* Spacer untuk kenyamanan scroll di atas bottom navigation */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </SafeAreaView>

      {/* ── E. NAVIGASI BAWAH (BOTTOM NAVIGATION) ── */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNav}>
          {/* Tab 1: Beranda */}
          <Pressable
            style={styles.navItem}
            onPress={() => setActiveTab('Beranda')}
            accessibilityRole="tab"
            accessibilityLabel="Menu Beranda">
            <View style={styles.navIconContainer}>
              <View
                style={[
                  styles.homeRoof,
                  activeTab === 'Beranda' && styles.navIconActive,
                ]}
              />
              <View
                style={[
                  styles.homeBody,
                  activeTab === 'Beranda' && styles.navIconActiveBg,
                ]}
              />
            </View>
            <Text
              style={[
                styles.navLabel,
                activeTab === 'Beranda' && styles.navLabelActive,
              ]}>
              Beranda
            </Text>
          </Pressable>

          {/* Tab 2: Transaksi */}
          <Pressable
            style={styles.navItem}
            onPress={() => setActiveTab('Transaksi')}
            accessibilityRole="tab"
            accessibilityLabel="Menu Transaksi">
            <View style={styles.navIconContainer}>
              <View
                style={[
                  styles.receiptBody,
                  activeTab === 'Transaksi' && styles.navIconActiveBorder,
                ]}>
                <View
                  style={[
                    styles.receiptLine,
                    activeTab === 'Transaksi' && styles.navIconActiveBg,
                  ]}
                />
                <View
                  style={[
                    styles.receiptLineShort,
                    activeTab === 'Transaksi' && styles.navIconActiveBg,
                  ]}
                />
              </View>
            </View>
            <Text
              style={[
                styles.navLabel,
                activeTab === 'Transaksi' && styles.navLabelActive,
              ]}>
              Transaksi
            </Text>
          </Pressable>

          {/* Tab 3: Anggaran */}
          <Pressable
            style={styles.navItem}
            onPress={() => setActiveTab('Anggaran')}
            accessibilityRole="tab"
            accessibilityLabel="Menu Anggaran">
            <View style={styles.navIconContainer}>
              <View
                style={[
                  styles.chartBase,
                  activeTab === 'Anggaran' && styles.navIconActiveBorder,
                ]}>
                <View
                  style={[
                    styles.chartBar1,
                    activeTab === 'Anggaran' && styles.navIconActiveBg,
                  ]}
                />
                <View
                  style={[
                    styles.chartBar2,
                    activeTab === 'Anggaran' && styles.navIconActiveBg,
                  ]}
                />
                <View
                  style={[
                    styles.chartBar3,
                    activeTab === 'Anggaran' && styles.navIconActiveBg,
                  ]}
                />
              </View>
            </View>
            <Text
              style={[
                styles.navLabel,
                activeTab === 'Anggaran' && styles.navLabelActive,
              ]}>
              Anggaran
            </Text>
          </Pressable>

          {/* Tab 4: Profil */}
          <Pressable
            style={styles.navItem}
            onPress={() => {
              setActiveTab('Profil');
              handleLogoutConfirm();
            }}
            accessibilityRole="tab"
            accessibilityLabel="Menu Profil">
            <View style={styles.navIconContainer}>
              <View
                style={[
                  styles.profileHead,
                  activeTab === 'Profil' && styles.navIconActiveBorder,
                ]}
              />
              <View
                style={[
                  styles.profileBody,
                  activeTab === 'Profil' && styles.navIconActiveBg,
                ]}
              />
            </View>
            <Text
              style={[
                styles.navLabel,
                activeTab === 'Profil' && styles.navLabelActive,
              ]}>
              Profil
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#EDF5FF', // Biru langit cerah konsisten dengan Welcome, Login, Register
  },
  safeArea: {
    flex: 1,
  },

  /* ── Background Ornaments ── */
  bubbleSoft: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
  },
  bubbleOutline: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.85)',
  },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 12,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.3,
    marginTop: 2,
  },
  appSlogan: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryBlue,
    marginTop: 2,
    letterSpacing: 0.2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    elevation: 2,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarImage: {
    width: 36,
    height: 36,
  },
  btnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  /* Bell Icon Shapes */
  bellIcon: {
    alignItems: 'center',
  },
  bellTop: {
    width: 4,
    height: 3,
    backgroundColor: '#1E293B',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  bellBody: {
    width: 14,
    height: 12,
    backgroundColor: '#1E293B',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  bellClapper: {
    width: 6,
    height: 3,
    backgroundColor: '#1E293B',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    marginTop: 1,
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: Colors.white,
  },

  /* ── ScrollView ── */
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 24,
  },

  /* ── Sections ── */
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryBlue,
  },

  /* ── B. Kartu Ringkasan Keuangan ── */
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  summaryBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primaryBlue,
    letterSpacing: 0.5,
  },
  summaryPeriod: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  balanceLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  balanceValue: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
    marginTop: 4,
    marginBottom: 16,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIconBadgeIncome: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#DCFCE7', // Hijau muda lembut
    alignItems: 'center',
    justifyContent: 'center',
  },
  statArrowIncome: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: 16,
  },
  statIconBadgeExpense: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEE2E2', // Merah muda lembut
    alignItems: 'center',
    justifyContent: 'center',
  },
  statArrowExpense: {
    color: '#DC2626',
    fontWeight: '800',
    fontSize: 16,
  },
  statInfo: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  incomeValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16A34A',
    marginTop: 2,
  },
  expenseValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
    marginTop: 2,
  },
  verticalDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 8,
  },

  /* ── C. Kartu Anggaran ── */
  budgetCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  budgetLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  budgetPercentage: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
  progressBarTrack: {
    width: '100%',
    height: 10,
    backgroundColor: '#DBEAFE',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primaryBlue,
    borderRadius: 5,
  },
  budgetAmounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetAmountText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  budgetEmptyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 4,
  },
  budgetEmptyIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  budgetEmptyIcon: {
    fontSize: 22,
  },
  budgetEmptyTextWrapper: {
    flex: 1,
  },
  budgetEmptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  budgetEmptySubtitle: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginTop: 2,
  },

  /* ── D. Transaksi Terbaru ── */
  transactionListCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    elevation: 2,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  transactionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionIconIncome: {
    backgroundColor: '#DCFCE7',
  },
  transactionIconExpense: {
    backgroundColor: '#FEE2E2',
  },
  transactionIconText: {
    fontWeight: '800',
    fontSize: 14,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  transactionDate: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '700',
  },
  transactionAmountIncome: {
    color: '#16A34A',
  },
  transactionAmountExpense: {
    color: '#DC2626',
  },

  /* Tampilan Kosong Transaksi */
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#DBEAFE',
    elevation: 2,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyIconText: {
    fontSize: 26,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  addTransactionBtn: {
    backgroundColor: '#0B3B8C', // Biru Navy khas tombol MonyFam di Login & Register
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#0B3B8C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  addTransactionBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  bottomSpacer: {
    height: 80,
  },

  /* ── E. Bottom Navigation Bar ── */
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1.5,
    borderTopColor: '#DBEAFE',
    paddingVertical: 8,
    paddingHorizontal: 12,
    elevation: 10,
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    minWidth: 64,
  },
  navIconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6B7280',
  },
  navLabelActive: {
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
  navIconActive: {
    borderBottomColor: Colors.primaryBlue,
  },
  navIconActiveBg: {
    backgroundColor: Colors.primaryBlue,
  },
  navIconActiveBorder: {
    borderColor: Colors.primaryBlue,
  },

  /* Mini Custom Vector Shapes for Bottom Navigation */
  /* Home */
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#6B7280',
  },
  homeBody: {
    width: 12,
    height: 9,
    backgroundColor: '#6B7280',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },

  /* Receipt / Transaksi */
  receiptBody: {
    width: 15,
    height: 18,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingTop: 1,
  },
  receiptLine: {
    width: 9,
    height: 1.5,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },
  receiptLineShort: {
    width: 6,
    height: 1.5,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },

  /* Chart / Anggaran */
  chartBase: {
    width: 18,
    height: 18,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: '#6B7280',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 1,
    paddingBottom: 1,
  },
  chartBar1: {
    width: 3,
    height: 6,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },
  chartBar2: {
    width: 3,
    height: 12,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },
  chartBar3: {
    width: 3,
    height: 9,
    backgroundColor: '#6B7280',
    borderRadius: 1,
  },

  /* Profile */
  profileHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    marginBottom: 2,
  },
  profileBody: {
    width: 14,
    height: 6,
    backgroundColor: '#6B7280',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
});

export default DashboardScreen;
