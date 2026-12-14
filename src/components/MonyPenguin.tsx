/**
 * MonyPenguin - Mascot ilustrasi penguin "Mony" bergaya flat design
 * Dibuat sepenuhnya dengan React Native primitives (View + BorderRadius)
 * tanpa memerlukan library SVG tambahan.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '../theme/colors';

const MonyPenguin: React.FC = () => {
  return (
    <View style={styles.scene}>
      {/* ── Dekorasi latar: koin kiri ── */}
      <View style={[styles.coin, styles.coinLeft]}>
        <View style={styles.coinInner} />
      </View>

      {/* ── Dekorasi latar: koin kanan ── */}
      <View style={[styles.coin, styles.coinRight]}>
        <View style={styles.coinInner} />
      </View>

      {/* ── Dekorasi: rumah kecil kiri bawah ── */}
      <View style={styles.houseWrapper}>
        {/* atap */}
        <View style={styles.houseRoof} />
        {/* badan */}
        <View style={styles.houseBody}>
          <View style={styles.houseDoor} />
        </View>
      </View>

      {/* ── Dekorasi: kalender kecil kanan ── */}
      <View style={styles.calendar}>
        <View style={styles.calendarHeader} />
        <View style={styles.calendarBody}>
          <View style={styles.calendarDot} />
          <View style={styles.calendarDot} />
          <View style={styles.calendarDot} />
          <View style={styles.calendarDot} />
          <View style={styles.calendarDot} />
          <View style={styles.calendarDot} />
        </View>
      </View>

      {/* ═══════════════════════════════
              PENGUIN BODY
         ═══════════════════════════════ */}
      <View style={styles.penguinContainer}>
        {/* Lingkaran biru besar (aura/shadow) */}
        <View style={styles.penguinGlow} />

        {/* Tubuh utama penguin */}
        <View style={styles.body}>
          {/* Perut putih */}
          <View style={styles.belly} />

          {/* Mata */}
          <View style={styles.eyesRow}>
            <View style={styles.eye}>
              <View style={styles.eyePupil} />
              <View style={styles.eyeShine} />
            </View>
            <View style={styles.eye}>
              <View style={styles.eyePupil} />
              <View style={styles.eyeShine} />
            </View>
          </View>

          {/* Paruh */}
          <View style={styles.beak} />

          {/* Dasi / dompet kecil */}
          <View style={styles.walletBadge}>
            <View style={styles.walletLine} />
            <View style={[styles.walletLine, { width: 14 }]} />
          </View>
        </View>

        {/* Sayap kiri */}
        <View style={[styles.wing, styles.wingLeft]} />
        {/* Sayap kanan */}
        <View style={[styles.wing, styles.wingRight]} />

        {/* Kaki */}
        <View style={styles.feetRow}>
          <View style={styles.foot} />
          <View style={styles.foot} />
        </View>

        {/* Scarf / syal kuning */}
        <View style={styles.scarf} />
      </View>

      {/* ── Dekorasi: bintang kecil kiri atas ── */}
      <View style={[styles.star, styles.starTopLeft]} />
      <View style={[styles.star, styles.starTopRight]} />
      <View style={[styles.starSmall, styles.starBottomRight]} />
    </View>
  );
};

const PENGUIN_WIDTH = 110;
const PENGUIN_HEIGHT = 130;

const styles = StyleSheet.create({
  scene: {
    width: 280,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  /* ── Coin ── */
  coin: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accentYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinLeft: { left: 10, top: 20 },
  coinRight: { right: 18, top: 60 },
  coinInner: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#E6A800',
    backgroundColor: Colors.accentYellow,
  },

  /* ── House ── */
  houseWrapper: {
    position: 'absolute',
    left: 14,
    bottom: 20,
    alignItems: 'center',
  },
  houseRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 20,
    borderRightWidth: 20,
    borderBottomWidth: 18,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.primaryBlue,
  },
  houseBody: {
    width: 32,
    height: 24,
    backgroundColor: Colors.secondaryBlue,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 0,
  },
  houseDoor: {
    width: 10,
    height: 14,
    backgroundColor: Colors.primaryBlue,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },

  /* ── Calendar ── */
  calendar: {
    position: 'absolute',
    right: 10,
    bottom: 30,
    width: 44,
    height: 44,
    borderRadius: 6,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: Colors.borderBlue,
    backgroundColor: Colors.white,
  },
  calendarHeader: {
    height: 14,
    backgroundColor: Colors.primaryBlue,
  },
  calendarBody: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 4,
    paddingVertical: 2,
    gap: 3,
    alignContent: 'center',
    justifyContent: 'center',
  },
  calendarDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondaryBlue,
  },

  /* ── Stars ── */
  star: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: Colors.accentYellow,
    transform: [{ rotate: '45deg' }],
  },
  starTopLeft: { top: 10, left: 60 },
  starTopRight: { top: 30, right: 50 },
  starSmall: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 1,
    backgroundColor: Colors.secondaryBlue,
    transform: [{ rotate: '45deg' }],
  },
  starBottomRight: { bottom: 50, right: 55 },

  /* ═══════ PENGUIN ═══════ */
  penguinContainer: {
    width: PENGUIN_WIDTH,
    height: PENGUIN_HEIGHT,
    alignItems: 'center',
    position: 'relative',
  },
  penguinGlow: {
    position: 'absolute',
    bottom: -10,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.secondaryBlue,
    opacity: 0.6,
  },

  /* Tubuh */
  body: {
    width: PENGUIN_WIDTH,
    height: PENGUIN_HEIGHT - 20,
    borderRadius: 55,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 22,
    overflow: 'visible',
    zIndex: 2,
  },

  /* Perut */
  belly: {
    position: 'absolute',
    top: 18,
    width: 62,
    height: 70,
    borderRadius: 31,
    backgroundColor: Colors.white,
  },

  /* Mata */
  eyesRow: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 4,
    zIndex: 3,
  },
  eye: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  eyePupil: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1E293B',
  },
  eyeShine: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.white,
  },

  /* Paruh */
  beak: {
    marginTop: 6,
    width: 20,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accentYellow,
    zIndex: 3,
  },

  /* Wallet badge / dasi */
  walletBadge: {
    marginTop: 8,
    width: 28,
    height: 20,
    borderRadius: 5,
    backgroundColor: Colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    zIndex: 3,
  },
  walletLine: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.white,
    opacity: 0.8,
  },

  /* Sayap */
  wing: {
    position: 'absolute',
    width: 28,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#1E293B',
    top: 30,
    zIndex: 1,
  },
  wingLeft: {
    left: -10,
    transform: [{ rotate: '-20deg' }],
  },
  wingRight: {
    right: -10,
    transform: [{ rotate: '20deg' }],
  },

  /* Kaki */
  feetRow: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 2,
    zIndex: 2,
  },
  foot: {
    width: 24,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accentYellow,
  },

  /* Syal */
  scarf: {
    position: 'absolute',
    top: 56,
    width: 80,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accentYellow,
    zIndex: 4,
  },
});

export default MonyPenguin;
