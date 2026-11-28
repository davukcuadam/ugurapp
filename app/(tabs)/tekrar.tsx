import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../../src/components/Pet';
import { Kart } from '../../src/components/Kart';
import { ProgressBar } from '../../src/components/ProgressBar';
import { colors, fonts, spacing, radius } from '../../src/theme/tokens';
import { useEventsStore } from '../../src/store/events';
import { setMusicVolume } from '../../src/lib/ses';
import { ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';

export default function TekrarScreen() {
  const insets = useSafeAreaInsets();
  const weak = useEventsStore((s) => s.getWeakRules());
  const totalWrong = weak.reduce((s, w) => s + w.səhv, 0);

  useEffect(() => {
    setMusicVolume(0.2);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>🔄 Təkrar</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={[styles.bigBtn, { marginBottom: 16 }]} onPress={() => router.push('/sozler')}>
          <Text style={styles.bigBtnText}>🎮 SÖZLƏR OYUNU</Text>
        </TouchableOpacity>
        {weak.length === 0 ? (
          <View style={styles.empty}>
            <Pet size={80} />
            <Text style={styles.emptyText}>
              Hələ səhv yoxdur. Bir dərs et, sonra bura baxaq.
            </Text>
          </View>
        ) : (
          <>
            <Kart style={styles.summary}>
              <Text style={styles.summaryTitle}>
                {totalWrong} səhv · {weak.length} qayda
              </Text>
              <TouchableOpacity style={styles.bigBtn} onPress={() => router.push('/tekrar-test?qayda=*')}>
                <Text style={styles.bigBtnText}>BÜTÜN SƏHVLƏRİ TƏKRARLA</Text>
              </TouchableOpacity>
            </Kart>

            <Text style={styles.section}>QAYDAYA GÖRƏ</Text>
            {weak.map((w) => (
              <TouchableOpacity key={w.qayda} style={styles.row} onPress={() => router.push(w.qayda === 'Sözlər' ? '/sozler' : `/tekrar-test?qayda=${encodeURIComponent(w.qayda)}`)}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rule}>{w.qayda}</Text>
                  <Text style={styles.meta}>{w.səhv} səhv</Text>
                  <ProgressBar progress={w.faiz} height={6} style={{ marginTop: 6 } as any} />
                </View>
                <ChevronRight size={20} color={colors.metn2} />
              </TouchableOpacity>
            ))}

            {weak[0] && (
              <View style={styles.petCard}>
                <Pet
                  size={48}
                  message={`${weak[0].qayda} səni bir az ilişdirir. Bu gün yalnız onları çalışaq?`}
                  talking
                />
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  title: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.metn,
    paddingHorizontal: spacing.lg,
    marginBottom: 12,
  },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 40 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.metn2,
    textAlign: 'center',
    marginTop: 16,
    maxWidth: 260,
  },
  summary: { marginBottom: 20 },
  summaryTitle: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.metn, marginBottom: 12 },
  bigBtn: {
    backgroundColor: colors.brend,
    paddingVertical: 14,
    borderRadius: radius.duyme,
    alignItems: 'center',
  },
  bigBtnText: { fontFamily: fonts.semiBold, color: colors.white, fontSize: 14 },
  section: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.metn2,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.kart,
    borderRadius: radius.kart,
    padding: 16,
    marginBottom: 10,
  },
  rule: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.metn },
  meta: { fontFamily: fonts.regular, fontSize: 12, color: colors.metn2, marginTop: 2 },
  petCard: { marginTop: 24, alignItems: 'center' },
});
