import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../../src/components/Pet';
import { Kart } from '../../src/components/Kart';
import { Düymə } from '../../src/components/Duyme';
import { colors, fonts, radius, spacing, shadow } from '../../src/theme/tokens';
import { useUserStore, Fenn } from '../../src/store/user';
import { useEventsStore } from '../../src/store/events';
import { useProgressStore } from '../../src/store/progress';
import { getMüfredat } from '../../src/data/mufredat';
import { calcLevel, LEVEL_NAMES } from '../../src/lib/xp';
import { setMusicVolume } from '../../src/lib/ses';
import { Flame, Star, Lock, Check } from 'lucide-react-native';

const FENN_LABELS: Record<Fenn, string> = { AZ: 'AZ', RİY: 'RİY', İNG: 'İNG' };

export default function YolScreen() {
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const streak = useEventsStore((s) => s.getStreak());
  const xp = useEventsStore((s) => s.getXP());
  const progress = useProgressStore((s) => s.items);
  const weak = useEventsStore((s) => s.getWeakRules());

  const [fənn, setFənn] = useState<Fenn>(user?.fənlər?.[0] || 'İNG');

  useEffect(() => {
    setMusicVolume(0.35);
  }, []);

  const müfredat = useMemo(
    () => (user ? getMüfredat(user.sinif, fənn) : null),
    [user, fənn]
  );

  const level = calcLevel(xp);
  const coachMsg =
    weak.length > 0
      ? `${weak[0].qayda} səni biraz ilişdirir. Bu gün ondan başlayaq?`
      : 'Bu gün sənə 8 dəqiqə kifayət edər. Gəlin başlayaq!';

  const getNodeStatus = (fəsilId: string, index: number) => {
    const p = progress.find((x) => x.fənn === fənn && x.fəsilId === fəsilId);
    if (p?.imtahanKeçildi) return 'done';
    if (p && p.tamamlananHissələr > 0) return 'active';
    // first incomplete is active, rest locked
    const prevDone =
      index === 0 ||
      progress.some(
        (x) =>
          x.fənn === fənn &&
          x.fəsilId === müfredat?.fəsillər[index - 1]?.id &&
          x.imtahanKeçildi
      );
    if (prevDone || index === 0) return p ? 'active' : 'next';
    return 'locked';
  };

  const openFesil = (fəsilId: string, status: string) => {
    if (status === 'locked') return;
    if (müfredat?.fəsillər.find((x) => x.id === fəsilId)?.hazir === false) return;
    router.push(`/ders/${fənn}/${fəsilId}`);
  };

  if (!user) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.empty}>Yüklənir...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Flame size={18} color="#E07A3D" />
            <Text style={styles.statText}>{streak}</Text>
          </View>
          <View style={styles.stat}>
            <Star size={18} color="#E8B84A" />
            <Text style={styles.statText}>{xp}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => router.push('/profil')}
        >
          <Text style={styles.avatarText}>{user.ad.charAt(0).toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Coach card */}
        <Kart style={styles.coach}>
          <View style={styles.coachRow}>
            <Pet size={56} talking message={undefined} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.coachText}>{coachMsg}</Text>
            </View>
          </View>
          <Düymə
            title="BAŞLA"
            onPress={() => {
              const first = müfredat?.fəsillər[0];
              if (first) openFesil(first.id, 'active');
            }}
            style={{ marginTop: 12 }}
          />
        </Kart>

        {/* Fənn chips */}
        <View style={styles.chips}>
          {(user.fənlər.length ? user.fənlər : (['AZ', 'RİY', 'İNG'] as Fenn[])).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, fənn === f && styles.chipActive]}
              onPress={() => setFənn(f)}
            >
              <Text style={[styles.chipText, fənn === f && styles.chipTextActive]}>
                {FENN_LABELS[f]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Path */}
        <View style={styles.path}>
          {müfredat?.fəsillər.map((f, i) => {
            const status = getNodeStatus(f.id, i);
            return (
              <View key={f.id} style={styles.nodeWrap}>
                {i > 0 && <View style={styles.line} />}
                <TouchableOpacity
                  style={[
                    styles.node,
                    status === 'done' && styles.nodeDone,
                    status === 'active' && styles.nodeActive,
                    status === 'next' && styles.nodeNext,
                    status === 'locked' && styles.nodeLocked,
                  ]}
                  onPress={() => openFesil(f.id, status)}
                  activeOpacity={status === 'locked' ? 1 : 0.8}
                >
                  {status === 'done' ? (
                    <Check size={28} color={colors.white} strokeWidth={3} />
                  ) : status === 'locked' ? (
                    <Lock size={22} color={colors.kilitli} />
                  ) : (
                    <Text
                      style={[
                        styles.nodeNum,
                        (status === 'active' || status === 'next') && { color: colors.brend },
                      ]}
                    >
                      {i + 1}
                    </Text>
                  )}
                </TouchableOpacity>
                <Text
                  style={[
                    styles.nodeLabel,
                    status === 'locked' && { color: colors.kilitli },
                  ]}
                  numberOfLines={2}
                >
                  {status === 'locked' ? `FƏSİL ${i + 1}` : f.ad}
                </Text>
                {status === 'active' && (
                  <Text style={styles.nodeSub}>aktiv</Text>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
  },
  stats: { flexDirection: 'row', gap: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontFamily: fonts.bold, fontSize: 16, color: colors.metn },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.brend,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.bold, fontSize: 16, color: colors.white },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 40 },
  coach: { marginBottom: 20 },
  coachRow: { flexDirection: 'row', alignItems: 'center' },
  coachText: { fontFamily: fonts.medium, fontSize: 14, color: colors.metn, lineHeight: 20 },
  chips: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.cip,
    backgroundColor: colors.kart,
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  chipActive: { backgroundColor: colors.brend, borderColor: colors.brend },
  chipText: { fontFamily: fonts.semiBold, fontSize: 13, color: colors.metn2 },
  chipTextActive: { color: colors.white },
  path: { alignItems: 'center', paddingBottom: 20 },
  nodeWrap: { alignItems: 'center', marginBottom: 8 },
  line: {
    width: 3,
    height: 28,
    backgroundColor: colors.brendSoft,
    marginBottom: 4,
  },
  node: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.kart,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.brendSoft,
    ...shadow.soft,
  },
  nodeDone: { backgroundColor: colors.brend, borderColor: colors.brend },
  nodeActive: { borderColor: colors.brend, borderWidth: 3 },
  nodeNext: { borderColor: colors.brendSoft },
  nodeLocked: { backgroundColor: colors.cixar, borderColor: colors.kilitli },
  nodeNum: { fontFamily: fonts.bold, fontSize: 22, color: colors.metn2 },
  nodeLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.metn,
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 140,
  },
  nodeSub: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.brend,
    marginTop: 2,
  },
  empty: { fontFamily: fonts.medium, color: colors.metn2, textAlign: 'center', marginTop: 40 },
});
