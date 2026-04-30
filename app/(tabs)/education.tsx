import React from 'react';
import {
    Text,
    View,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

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

// ─── Timeline Data ─────────────────────────────────────────────────────────────
type EduItem = {
    year: string;
    institution: string;
    major: string;
    type: string;
    note: string;
    icon: string;
    color: string;
    accent: string;
};

const EDU_DATA: EduItem[] = [
    {
        year: '2024 – Sekarang',
        institution: 'Universitas Bina Nusantara (BINUS)',
        major: 'Computer Science',
        type: 'S1 · Semester 4',
        note: 'GPA 3.7/4.0 · Dean\'s List Candidate',
        icon: 'school',
        color: '#3b82f6',
        accent: 'rgba(59,130,246,0.15)',
    },
    {
        year: '2021 – 2024',
        institution: 'SMAK Santo Yusup',
        major: 'Ilmu Pengetahuan Alam (MIPA)',
        type: 'SMA',
        note: 'Lulus dengan nilai rata-rata 90+',
        icon: 'book',
        color: '#8b5cf6',
        accent: 'rgba(139,92,246,0.15)',
    },
    {
        year: '2018 – 2021',
        institution: 'SMPK Kolese Santo Yusup 1',
        major: 'Ilmu Pengetahuan Umum',
        type: 'SMP',
        note: 'Aktif di ekskul Olimpiade Sains',
        icon: 'medal',
        color: '#10b981',
        accent: 'rgba(16,185,129,0.15)',
    },
];

// ─── Certification Data ────────────────────────────────────────────────────────
const CERTS = [
    { name: 'Manajemen & Analisis', issuer: 'Project Management Professional (PMP)', icon: 'code-tags', color: '#f8fafc' },
    { name: 'Backend & Cloud', issuer: 'AWS Certified Cloud Practitioner', icon: 'laravel', color: '#60a5fa' },
    { name: 'Machine Learning & AI', issuer: 'TensorFlow Developer Certificate', icon: 'robot-outline', color: '#f59e0b' },
];

// ─── Dashed Line Component ─────────────────────────────────────────────────────
function DashedLine({ color }: { color: string }) {
    // Simulate dashed line with repeated segments
    return (
        <View style={{ alignItems: 'center', flex: 1, paddingVertical: 4 }}>
            {[...Array(5)].map((_, i) => (
                <View key={i} style={{
                    width: 2, height: 8, borderRadius: 1,
                    backgroundColor: color,
                    opacity: 0.4,
                    marginVertical: 2,
                }} />
            ))}
        </View>
    );
}

// ─── Timeline Item ─────────────────────────────────────────────────────────────
function TimelineItem({ item, isLast }: { item: EduItem; isLast: boolean }) {
    return (
        <View style={t.item}>
            {/* Left: icon + dashed line */}
            <View style={t.leftCol}>
                <View style={[t.iconWrap, { backgroundColor: item.accent, borderColor: item.color + '55' }]}>
                    <Ionicons name={item.icon as any} size={20} color={item.color} />
                </View>
                {!isLast && <DashedLine color={item.color} />}
            </View>

            {/* Right: content card */}
            <View style={[t.card, { borderLeftColor: item.color, marginBottom: isLast ? 0 : 24 }]}>
                {/* Year badge */}
                <View style={[t.yearBadge, { backgroundColor: item.accent }]}>
                    <Ionicons name="calendar-outline" size={11} color={item.color} />
                    <Text style={[t.yearText, { color: item.color }]}>{item.year}</Text>
                </View>

                {/* Type pill */}
                <View style={[t.pill, { backgroundColor: item.color }]}>
                    <Text style={t.pillText}>{item.type}</Text>
                </View>

                <Text style={t.institution}>{item.institution}</Text>
                <Text style={t.major}>{item.major}</Text>

                {/* Note */}
                <View style={t.noteRow}>
                    <Ionicons name="information-circle-outline" size={13} color={C.textMuted} />
                    <Text style={t.note}>{item.note}</Text>
                </View>
            </View>
        </View>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Education() {
    return (
        <SafeAreaView style={s.safe}>
            <StatusBar barStyle="light-content" backgroundColor={C.bg} />
            <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

                {/* ── Page Header ── */}
                <View style={s.pageHeader}>
                    <View style={s.headerBlob} />
                    <Ionicons name="library" size={32} color={C.accentLight} style={{ marginBottom: 10 }} />
                    <Text style={s.pageTitle}>Riwayat Pendidikan</Text>
                    <Text style={s.pageSubtitle}>
                        Perjalanan akademik yang membentuk kemampuan teknis saya
                    </Text>
                </View>

                {/* ── Timeline ── */}
                <View style={s.section}>
                    <View style={s.sectionHeader}>
                        <Ionicons name="git-branch" size={16} color={C.accentLight} />
                        <Text style={s.sectionTitle}>Timeline Akademik</Text>
                    </View>

                    <View style={s.timelineContainer}>
                        {EDU_DATA.map((item, idx) => (
                            <TimelineItem key={item.year} item={item} isLast={idx === EDU_DATA.length - 1} />
                        ))}
                    </View>
                </View>

                {/* ── Certifications ── */}
                <View style={s.section}>
                    <View style={s.sectionHeader}>
                        <Ionicons name="ribbon" size={16} color={C.accentLight} />
                        <Text style={s.sectionTitle}>Sertifikasi</Text>
                    </View>

                    {CERTS.map((cert) => (
                        <View key={cert.name} style={s.certCard}>
                            <View style={[s.certIcon, { borderColor: cert.color + '44' }]}>
                                <MaterialCommunityIcons name={cert.icon as any} size={22} color={cert.color} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={s.certName}>{cert.name}</Text>
                                <Text style={s.certIssuer}>{cert.issuer}</Text>
                            </View>
                            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
                        </View>
                    ))}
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

    pageHeader: {
        alignItems: 'center', padding: 30, paddingTop: 36,
        position: 'relative', overflow: 'hidden',
    },
    headerBlob: {
        position: 'absolute', width: 220, height: 220, borderRadius: 110,
        backgroundColor: 'rgba(59,130,246,0.1)', top: -60, right: -50,
    },
    pageTitle: { fontSize: 26, fontWeight: '800', color: C.text, textAlign: 'center' },
    pageSubtitle: { fontSize: 13, color: C.textSub, textAlign: 'center', marginTop: 8, lineHeight: 20 },

    section: { paddingHorizontal: 20, marginBottom: 20 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: C.text, letterSpacing: 0.5 },

    timelineContainer: { paddingLeft: 4 },

    certCard: {
        flexDirection: 'row', alignItems: 'center', gap: 14,
        backgroundColor: C.surface, borderRadius: 16, padding: 16,
        borderWidth: 1, borderColor: C.border, marginBottom: 10,
    },
    certIcon: {
        width: 44, height: 44, borderRadius: 12,
        backgroundColor: C.surfaceHigh, borderWidth: 1,
        alignItems: 'center', justifyContent: 'center',
    },
    certName: { color: C.text, fontWeight: '600', fontSize: 13, marginBottom: 2 },
    certIssuer: { color: C.textMuted, fontSize: 11 },
});

const t = StyleSheet.create({
    item: { flexDirection: 'row', gap: 14 },
    leftCol: { alignItems: 'center', width: 44 },
    iconWrap: {
        width: 44, height: 44, borderRadius: 22,
        borderWidth: 1, alignItems: 'center', justifyContent: 'center',
    },
    card: {
        flex: 1,
        backgroundColor: C.surface,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: C.border,
        borderLeftWidth: 3,
    },
    yearBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        alignSelf: 'flex-start', borderRadius: 20,
        paddingHorizontal: 10, paddingVertical: 3,
        marginBottom: 8,
    },
    yearText: { fontSize: 11, fontWeight: '700' },
    pill: {
        alignSelf: 'flex-start', borderRadius: 6,
        paddingHorizontal: 8, paddingVertical: 2,
        marginBottom: 10,
    },
    pillText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
    institution: { color: C.text, fontWeight: '700', fontSize: 15, marginBottom: 2 },
    major: { color: C.textSub, fontSize: 13, marginBottom: 10 },
    noteRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    note: { color: C.textMuted, fontSize: 11 },
});