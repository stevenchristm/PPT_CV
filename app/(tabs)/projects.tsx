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
    Pressable,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─── Design Tokens ─────────────────────────────────────────────────────────────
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

// ─── Tech Chip Palette (pastel on dark) ────────────────────────────────────────
const CHIP_STYLES: Record<string, { bg: string; text: string; border: string }> = {
    Go: { bg: 'rgba(6,182,212,0.15)', text: '#22d3ee', border: 'rgba(6,182,212,0.35)' },
    Gin: { bg: 'rgba(6,182,212,0.10)', text: '#67e8f9', border: 'rgba(6,182,212,0.25)' },
    GORM: { bg: 'rgba(14,165,233,0.12)', text: '#38bdf8', border: 'rgba(14,165,233,0.3)' },
    Laravel: { bg: 'rgba(239,68,68,0.15)', text: '#f87171', border: 'rgba(239,68,68,0.3)' },
    MySQL: { bg: 'rgba(249,115,22,0.15)', text: '#fb923c', border: 'rgba(249,115,22,0.3)' },
    AI: { bg: 'rgba(168,85,247,0.15)', text: '#c084fc', border: 'rgba(168,85,247,0.3)' },
    Python: { bg: 'rgba(234,179,8,0.15)', text: '#fbbf24', border: 'rgba(234,179,8,0.3)' },
    ML: { bg: 'rgba(236,72,153,0.15)', text: '#f472b6', border: 'rgba(236,72,153,0.3)' },
    Pandas: { bg: 'rgba(251,191,36,0.12)', text: '#fde68a', border: 'rgba(251,191,36,0.25)' },
    UML: { bg: 'rgba(16,185,129,0.15)', text: '#34d399', border: 'rgba(16,185,129,0.3)' },
    'Sys. Analysis': { bg: 'rgba(52,211,153,0.12)', text: '#6ee7b7', border: 'rgba(52,211,153,0.25)' },
    'Use Case': { bg: 'rgba(20,184,166,0.15)', text: '#2dd4bf', border: 'rgba(20,184,166,0.3)' },
};

const DEFAULT_CHIP = { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8', border: 'rgba(100,116,139,0.3)' };

// ─── Project Data ──────────────────────────────────────────────────────────────
type Project = {
    title: string;
    role: string;
    tagline: string;
    desc: string;
    tags: string[];
    image: any;
    link: string;
    accentColor: string;
    status: string;
    statusColor: string;
    year: string;
};

const PROJECTS: Project[] = [
    {
        title: 'UrbanFarm',
        role: 'AI & Backend Developer',
        tagline: 'Smart AI Agriculture System',
        desc: 'Platform agrikultur urban cerdas yang mengintegrasikan AI untuk penjadwalan otomatis siklus tanam, analisis kesehatan tanaman secara real-time, dan dashboard monitoring berbasis data.',
        tags: ['Go', 'Gin', 'GORM', 'AI', 'MySQL', 'Laravel'],
        image: require('../../assets/images/urbanfarm.png'),
        link: 'https://github.com/stevenchristm/UrbanFarm1',
        accentColor: '#10b981',
        status: 'Production',
        statusColor: '#22c55e',
        year: '2025',
    },
    {
        title: 'Bitcoin Price Predictor',
        role: 'Machine Learning Engineer',
        tagline: 'Crypto Forecasting with ML',
        desc: 'Model machine learning berbasis LSTM dan Transformers untuk memprediksi harga Bitcoin. Visualisasi interaktif dengan confidence interval dan backtesting historis.',
        tags: ['Python', 'ML', 'Pandas', 'AI'],
        image: require('../../assets/images/bitcoin.png'),
        link: 'https://github.com/stevenchristm/bitcoin-prediction',
        accentColor: '#f59e0b',
        status: 'Completed',
        statusColor: '#60a5fa',
        year: '2024',
    },
    {
        title: 'Sparkling Cleaners',
        role: 'System Analyst',
        tagline: 'Full System Documentation',
        desc: 'Sebuah aplikasi manajemen layanan jasa pembersihan yang dirancang untuk memudahkan operasional bisnis jasa kebersihan secara digital.',
        tags: ['UML', 'Sys. Analysis', 'Use Case'],
        image: require('../../assets/images/sparkling.png'),
        link: 'https://github.com/stevenchristm/bitcoin-predictor',
        accentColor: '#8b5cf6',
        status: 'Completed',
        statusColor: '#60a5fa',
        year: '2024',
    },
];

// ─── Tech Chip ─────────────────────────────────────────────────────────────────
function TechChip({ label }: { label: string }) {
    const style = CHIP_STYLES[label] ?? DEFAULT_CHIP;
    return (
        <View style={[chip.wrap, { backgroundColor: style.bg, borderColor: style.border }]}>
            <Text style={[chip.text, { color: style.text }]}>{label}</Text>
        </View>
    );
}

// ─── Animated Press Wrapper ────────────────────────────────────────────────────
function AnimatedPress({ children, style, onPress }: any) {
    const scale = useRef(new Animated.Value(1)).current;
    return (
        <Animated.View style={[{ transform: [{ scale }] }, style]}>
            <Pressable
                onPressIn={() =>
                    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 40 }).start()
                }
                onPressOut={() =>
                    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start()
                }
                onPress={onPress}
            >
                {children}
            </Pressable>
        </Animated.View>
    );
}

// ─── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
    return (
        <AnimatedPress
            style={s.cardWrap}
            onPress={() => Linking.openURL(project.link)}
        >
            <View style={[s.card, {
                shadowColor: project.accentColor,
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.25,
                shadowRadius: 18,
                elevation: 10,
            }]}>
                {/* ── Image with overlay ── */}
                <View style={s.imageWrap}>
                    <Image source={project.image} style={s.image} resizeMode="cover" />

                    {/* Dark gradient overlay at bottom */}
                    <View style={s.overlayGradient} />

                    {/* Top-left: status badge */}
                    <View style={[s.statusBadge, { borderColor: project.statusColor + '55' }]}>
                        <View style={[s.statusDot, { backgroundColor: project.statusColor }]} />
                        <Text style={[s.statusText, { color: project.statusColor }]}>{project.status}</Text>
                    </View>

                    {/* Top-right: year badge */}
                    <View style={s.yearBadge}>
                        <Text style={s.yearText}>{project.year}</Text>
                    </View>

                    {/* Bottom overlay text */}
                    <View style={s.overlayBottom}>
                        <Text style={s.overlayTitle}>{project.title}</Text>
                        <Text style={s.overlayTagline}>{project.tagline}</Text>
                    </View>

                    {/* Accent line */}
                    <View style={[s.accentLine, { backgroundColor: project.accentColor }]} />
                </View>

                {/* ── Card Body ── */}
                <View style={s.cardBody}>
                    {/* Role pill */}
                    <View style={[s.rolePill, { backgroundColor: project.accentColor + '22', borderColor: project.accentColor + '44' }]}>
                        <Ionicons name="briefcase-outline" size={12} color={project.accentColor} />
                        <Text style={[s.roleText, { color: project.accentColor }]}>{project.role}</Text>
                    </View>

                    {/* Description */}
                    <Text style={s.desc}>{project.desc}</Text>

                    {/* Tech chips */}
                    <View style={s.tagRow}>
                        {project.tags.map((tag) => (
                            <TechChip key={tag} label={tag} />
                        ))}
                    </View>

                    {/* Action buttons */}
                    <View style={s.btnRow}>
                        <AnimatedPress
                            style={{ flex: 1 }}
                            onPress={() => Linking.openURL(project.link)}
                        >
                            <View style={[s.btnPrimary, { backgroundColor: project.accentColor }]}>
                                <Ionicons name="logo-github" size={16} color="#fff" />
                                <Text style={s.btnPrimaryText}>Lihat Repositori</Text>
                            </View>
                        </AnimatedPress>

                        <AnimatedPress onPress={() => Linking.openURL(project.link)}>
                            <View style={s.btnSecondary}>
                                <Ionicons name="open-outline" size={16} color={C.textSub} />
                            </View>
                        </AnimatedPress>
                    </View>
                </View>
            </View>
        </AnimatedPress>
    );
}

// ─── Summary Stats ─────────────────────────────────────────────────────────────
function SummaryBar() {
    return (
        <View style={s.summaryBar}>
            {[
                { icon: 'folder-open', val: '3', label: 'Proyek', color: '#3b82f6' },
                { icon: 'code-slash', val: '10+', label: 'Teknologi', color: '#8b5cf6' },
                { icon: 'git-branch', val: '50+', label: 'Commits', color: '#10b981' },
            ].map(({ icon, val, label, color }) => (
                <View key={label} style={s.summaryItem}>
                    <Ionicons name={icon as any} size={18} color={color} style={{ marginBottom: 4 }} />
                    <Text style={[s.summaryVal, { color }]}>{val}</Text>
                    <Text style={s.summaryLabel}>{label}</Text>
                </View>
            ))}
        </View>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Projects() {
    return (
        <SafeAreaView style={s.safe}>
            <StatusBar barStyle="light-content" backgroundColor={C.bg} />
            <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

                {/* ── Page Header ── */}
                <View style={s.pageHeader}>
                    <View style={s.headerBlob} />
                    <View style={s.headerBlob2} />
                    <Ionicons name="rocket" size={32} color={C.accentLight} style={{ marginBottom: 10 }} />
                    <Text style={s.pageTitle}>Portofolio Proyek</Text>
                    <Text style={s.pageSubtitle}>
                        Karya nyata yang dibangun dengan passion dan teknologi terkini
                    </Text>
                </View>

                {/* ── Summary Stats ── */}
                <View style={s.section}>
                    <SummaryBar />
                </View>

                {/* ── Project Cards ── */}
                <View style={s.section}>
                    <View style={s.sectionHeader}>
                        <Ionicons name="layers" size={16} color={C.accentLight} />
                        <Text style={s.sectionTitle}>Proyek Unggulan</Text>
                    </View>

                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </View>

                {/* ── CTA Footer ── */}
                <View style={s.section}>
                    <AnimatedPress onPress={() => Linking.openURL('https://github.com/stevenchristm')}>
                        <View style={s.ctaCard}>
                            <Ionicons name="logo-github" size={28} color={C.text} style={{ marginBottom: 10 }} />
                            <Text style={s.ctaTitle}>Lihat Semua Proyek</Text>
                            <Text style={s.ctaSubtitle}>Kunjungi profil GitHub untuk repo lainnya</Text>
                            <View style={s.ctaBtn}>
                                <Text style={s.ctaBtnText}>github.com/stevenchristm</Text>
                                <Ionicons name="arrow-forward" size={14} color={C.accentLight} />
                            </View>
                        </View>
                    </AnimatedPress>
                </View>

                <View style={{ height: 30 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg },
    scroll: { flex: 1 },

    // Page header
    pageHeader: {
        alignItems: 'center', padding: 30, paddingTop: 36,
        position: 'relative', overflow: 'hidden',
    },
    headerBlob: {
        position: 'absolute', width: 250, height: 250, borderRadius: 125,
        backgroundColor: 'rgba(59,130,246,0.1)', top: -80, right: -60,
    },
    headerBlob2: {
        position: 'absolute', width: 180, height: 180, borderRadius: 90,
        backgroundColor: 'rgba(139,92,246,0.08)', bottom: -40, left: -50,
    },
    pageTitle: { fontSize: 26, fontWeight: '800', color: C.text },
    pageSubtitle: {
        fontSize: 13, color: C.textSub, textAlign: 'center',
        marginTop: 8, lineHeight: 20,
    },

    section: { paddingHorizontal: 20, marginBottom: 16 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: C.text, letterSpacing: 0.5 },

    // Summary bar
    summaryBar: {
        flexDirection: 'row',
        backgroundColor: C.surface,
        borderRadius: 20, borderWidth: 1, borderColor: C.border,
        paddingVertical: 18, paddingHorizontal: 10,
    },
    summaryItem: { flex: 1, alignItems: 'center' },
    summaryVal: { fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
    summaryLabel: { color: C.textMuted, fontSize: 11, fontWeight: '500', marginTop: 2 },

    // Card
    cardWrap: { marginBottom: 24 },
    card: {
        backgroundColor: C.surface,
        borderRadius: 24, overflow: 'hidden',
        borderWidth: 1, borderColor: C.border,
    },

    // Image overlay
    imageWrap: { width: '100%', height: 200, position: 'relative' },
    image: { width: '100%', height: '100%' },
    overlayGradient: {
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
        backgroundColor: 'rgba(15,23,42,0.75)',
    },
    statusBadge: {
        position: 'absolute', top: 12, left: 12,
        flexDirection: 'row', alignItems: 'center', gap: 5,
        backgroundColor: 'rgba(15,23,42,0.75)',
        borderWidth: 1, borderRadius: 20,
        paddingHorizontal: 10, paddingVertical: 4,
    },
    statusDot: { width: 7, height: 7, borderRadius: 3.5 },
    statusText: { fontSize: 11, fontWeight: '700' },
    yearBadge: {
        position: 'absolute', top: 12, right: 12,
        backgroundColor: 'rgba(15,23,42,0.75)',
        borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
        borderWidth: 1, borderColor: 'rgba(148,163,184,0.2)',
    },
    yearText: { color: C.textSub, fontSize: 11, fontWeight: '600' },
    overlayBottom: {
        position: 'absolute', bottom: 14, left: 14, right: 14,
    },
    overlayTitle: { color: C.text, fontSize: 20, fontWeight: '800', letterSpacing: 0.2 },
    overlayTagline: { color: C.textSub, fontSize: 12, marginTop: 2 },
    accentLine: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3 },

    // Card body
    cardBody: { padding: 18 },
    rolePill: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        alignSelf: 'flex-start', borderRadius: 20, borderWidth: 1,
        paddingHorizontal: 10, paddingVertical: 4, marginBottom: 12,
    },
    roleText: { fontSize: 11, fontWeight: '700' },
    desc: { color: C.textSub, fontSize: 13, lineHeight: 20, marginBottom: 14 },
    tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 16 },

    // Buttons
    btnRow: { flexDirection: 'row', gap: 10 },
    btnPrimary: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 8, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16,
    },
    btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
    btnSecondary: {
        width: 46, height: 46, borderRadius: 14,
        backgroundColor: C.surfaceHigh, borderWidth: 1, borderColor: C.border,
        alignItems: 'center', justifyContent: 'center',
    },

    // CTA footer card
    ctaCard: {
        backgroundColor: C.surface, borderRadius: 24,
        borderWidth: 1, borderColor: C.border,
        padding: 28, alignItems: 'center',
    },
    ctaTitle: { color: C.text, fontSize: 18, fontWeight: '800', marginBottom: 6 },
    ctaSubtitle: { color: C.textSub, fontSize: 13, marginBottom: 16 },
    ctaBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: C.accentDim, borderRadius: 20,
        paddingHorizontal: 16, paddingVertical: 8,
        borderWidth: 1, borderColor: 'rgba(96,165,250,0.3)',
    },
    ctaBtnText: { color: C.accentLight, fontSize: 13, fontWeight: '600' },
});

// ─── Tech Chip Styles ──────────────────────────────────────────────────────────
const chip = StyleSheet.create({
    wrap: {
        borderRadius: 20, borderWidth: 1,
        paddingHorizontal: 10, paddingVertical: 4,
    },
    text: { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
});