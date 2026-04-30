import React, { useRef } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
  SafeAreaView,
  StatusBar,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: '#0f172a',
  surface: '#1e293b',
  surfaceHigh: '#263148',
  border: '#334155',
  accent: '#3b82f6',
  accentLight: '#60a5fa',
  accentDim: 'rgba(59,130,246,0.15)',
  text: '#f8fafc',
  textSub: '#94a3b8',
  textMuted: '#64748b',
};

// ─── Skill Data ────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: 'Backend Development', sub: 'Go · Gin · GORM', pct: 85, color: '#3b82f6', track: '#1d4ed8' },
  { name: 'Fullstack Web', sub: 'Laravel · TALL Stack', pct: 80, color: '#8b5cf6', track: '#6d28d9' },
  { name: 'System Analysis', sub: 'UML · Requirement Eng.', pct: 90, color: '#10b981', track: '#059669' },
  { name: 'Machine Learning', sub: 'Python · AI Integration', pct: 75, color: '#f59e0b', track: '#d97706' },
];

// ─── Social Links ──────────────────────────────────────────────────────────────
const SOCIALS = [
  { icon: 'logo-github', label: 'GitHub', url: 'https://github.com/stevenchristm', color: '#f8fafc' },
  { icon: 'mail', label: 'Email', url: 'mailto:steven@example.com', color: '#60a5fa' },
  { icon: 'logo-instagram', label: 'Instagram', url: 'https://instagram.com/stevenchristm', color: '#E1306C' },
];

// ─── Reusable AnimatedPress ────────────────────────────────────────────────────
function AnimatedPress({ children, style, onPress }: any) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPressIn={() => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, speed: 30 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start()}
        onPress={onPress}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

// ─── Skill Bar ─────────────────────────────────────────────────────────────────
function SkillBar({ name, sub, pct, color, track }: typeof SKILLS[0]) {
  return (
    <View style={sk.row}>
      {/* Left dot accent */}
      <View style={[sk.dot, { backgroundColor: color }]} />
      <View style={{ flex: 1 }}>
        <View style={sk.header}>
          <View>
            <Text style={sk.name}>{name}</Text>
            <Text style={sk.sub}>{sub}</Text>
          </View>
          <Text style={[sk.pct, { color }]}>{pct}%</Text>
        </View>
        {/* Track */}
        <View style={sk.track}>
          {/* Glow shadow fill */}
          <View style={[sk.fill, { width: `${pct}%`, backgroundColor: track }]} />
          {/* Bright top fill */}
          <View style={[sk.fillShine, { width: `${pct}%`, backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Profile() {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Hero Header (Glassmorphism simulation) ── */}
        <View style={s.heroWrap}>
          {/* Decorative blobs */}
          <View style={s.blob1} />
          <View style={s.blob2} />

          {/* Glass card */}
          <View style={s.glassCard}>
            <View style={s.avatarRing}>
              <Image
                source={require('../../assets/images/profile.png')}
                style={s.avatar}
              />
              {/* Online badge */}
              <View style={s.badge} />
            </View>

            <Text style={s.name}>Steven Christopher Martin</Text>
            <Text style={s.role}>CS Student · Semester 4</Text>

            {/* Tags */}
            <View style={s.tagRow}>
              {['Backend Dev', 'AI Enthusiast', 'System Analyst'].map(t => (
                <View key={t} style={s.tag}>
                  <Text style={s.tagText}>{t}</Text>
                </View>
              ))}
            </View>

            <Text style={s.bio}>
              Membangun backend performa tinggi dan sistem cerdas berbasis AI.
              Semangat belajar teknologi dari skala startup hingga enterprise.
            </Text>

            {/* Social buttons */}
            <View style={s.socialRow}>
              {SOCIALS.map(({ icon, label, url, color }) => (
                <AnimatedPress key={label} onPress={() => Linking.openURL(url)}>
                  <View style={[s.socialBtn, { borderColor: color + '44' }]}>
                    <Ionicons name={icon as any} size={16} color={color} />
                    <Text style={[s.socialLabel, { color }]}>{label}</Text>
                  </View>
                </AnimatedPress>
              ))}
            </View>
          </View>
        </View>

        {/* ── Skills Section ── */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Ionicons name="flash" size={18} color={C.accentLight} />
            <Text style={s.sectionTitle}>Power Skills</Text>
          </View>
          <View style={s.card}>
            {SKILLS.map((sk) => (
              <SkillBar key={sk.name} {...sk} />
            ))}
          </View>
        </View>

        {/* ── Stats Row ── */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Ionicons name="stats-chart" size={18} color={C.accentLight} />
            <Text style={s.sectionTitle}>Statistik</Text>
          </View>
          <View style={s.statsRow}>
            {[
              { val: '3', label: 'Proyek Selesai', icon: 'checkmark-circle', color: '#10b981' },
              { val: '4', label: 'Semester', icon: 'school', color: '#3b82f6' },
              { val: '2+', label: 'Tahun Coding', icon: 'code-slash', color: '#8b5cf6' },
            ].map(({ val, label, icon, color }) => (
              <View key={label} style={s.statCard}>
                <Ionicons name={icon as any} size={22} color={color} style={{ marginBottom: 6 }} />
                <Text style={[s.statVal, { color }]}>{val}</Text>
                <Text style={s.statLabel}>{label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Main Styles ───────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { flex: 1 },

  // Hero
  heroWrap: { position: 'relative', padding: 20, paddingTop: 30, overflow: 'hidden' },
  blob1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(59,130,246,0.18)', top: -40, right: -60,
  },
  blob2: {
    position: 'absolute', width: 150, height: 150, borderRadius: 75,
    backgroundColor: 'rgba(139,92,246,0.12)', bottom: 0, left: -40,
  },
  glassCard: {
    backgroundColor: 'rgba(30,41,59,0.85)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.15)',
    padding: 24,
    alignItems: 'center',
  },
  avatarRing: {
    width: 110, height: 110, borderRadius: 55,
    borderWidth: 3, borderColor: C.accent,
    padding: 3, marginBottom: 14, position: 'relative',
    shadowColor: C.accent, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6, shadowRadius: 12, elevation: 10,
  },
  avatar: { width: '100%', height: '100%', borderRadius: 50 },
  badge: {
    position: 'absolute', right: 4, bottom: 4,
    width: 16, height: 16, borderRadius: 8,
    backgroundColor: '#22c55e', borderWidth: 2, borderColor: C.surface,
  },
  name: { fontSize: 26, fontWeight: '800', color: C.text, letterSpacing: 0.3 },
  role: { fontSize: 14, color: C.accentLight, marginTop: 4, marginBottom: 14, fontWeight: '600' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 14 },
  tag: {
    backgroundColor: C.accentDim, borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 4,
    borderWidth: 1, borderColor: 'rgba(96,165,250,0.3)',
  },
  tagText: { color: C.accentLight, fontSize: 12, fontWeight: '600' },
  bio: { color: C.textSub, fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 18 },
  socialRow: { flexDirection: 'row', gap: 10 },
  socialBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderWidth: 1, borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: 'rgba(15,23,42,0.5)',
  },
  socialLabel: { fontSize: 13, fontWeight: '600' },

  // Section
  section: { paddingHorizontal: 20, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text, letterSpacing: 0.5 },
  card: {
    backgroundColor: C.surface, borderRadius: 20,
    padding: 20, borderWidth: 1, borderColor: C.border,
    gap: 16,
  },

  // Stats
  statsRow: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1, backgroundColor: C.surface, borderRadius: 16,
    padding: 16, alignItems: 'center', borderWidth: 1, borderColor: C.border,
  },
  statVal: { fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { color: C.textMuted, fontSize: 11, marginTop: 2, textAlign: 'center', fontWeight: '500' },
});

// ─── Skill Bar Styles ──────────────────────────────────────────────────────────
const sk = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  name: { color: C.text, fontWeight: '600', fontSize: 14 },
  sub: { color: C.textMuted, fontSize: 11, marginTop: 2 },
  pct: { fontWeight: '800', fontSize: 15 },
  track: {
    height: 10, backgroundColor: 'rgba(51,65,85,0.8)',
    borderRadius: 10, overflow: 'hidden', position: 'relative',
  },
  fill: {
    position: 'absolute', top: 0, left: 0,
    height: '100%', borderRadius: 10,
    opacity: 0.5,
  },
  fillShine: {
    position: 'absolute', top: 0, left: 0,
    height: '60%', borderRadius: 10,
  },
});