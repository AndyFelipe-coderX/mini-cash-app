import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompanyInfo } from '../constants/loanConfig';
import { useResponsive } from '../hooks/useResponsive';

const valores = [
    { icon: 'heart' as const, title: 'Compromiso', desc: 'Nos comprometemos con el bienestar financiero de nuestros clientes.' },
    { icon: 'eye' as const, title: 'Transparencia', desc: 'Operamos con total claridad en nuestras tasas y condiciones.' },
    { icon: 'people' as const, title: 'Cercanía', desc: 'Trato personalizado y cercano a cada cliente.' },
    { icon: 'ribbon' as const, title: 'Integridad', desc: 'Actuamos con ética y responsabilidad en todo momento.' },
];

export default function NosotrosScreen() {
    const { contentStyle } = useResponsive();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            <View style={contentStyle}>
                {/* Hero */}
                <View style={styles.hero}>
                    <View style={styles.logoPlaceholder}>
                        <Ionicons name="business" size={36} color="#9B7FD4" />
                    </View>
                    <Text style={styles.heroName}>{CompanyInfo.name}</Text>
                    <Text style={styles.heroSlogan}>{CompanyInfo.slogan}</Text>
                </View>

                {/* About */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quiénes Somos</Text>
                    <Text style={styles.paragraph}>
                        {CompanyInfo.shortName} LOS ANDES es una empresa dedicada a brindar soluciones financieras
                        accesibles y confiables. Nacimos con la misión de acercar el crédito a quienes más lo
                        necesitan.
                    </Text>
                </View>

                {/* Mission & Vision */}
                <View style={styles.section}>
                    <View style={styles.card}>
                        <View style={styles.cardIcon}>
                            <Ionicons name="flag-outline" size={24} color="#9B7FD4" />
                        </View>
                        <Text style={styles.cardTitle}>Nuestra Misión</Text>
                        <Text style={styles.cardText}>
                            Facilitar el acceso a soluciones financieras responsables que impulsen el
                            crecimiento personal y emprendedor de nuestros clientes.
                        </Text>
                    </View>

                    <View style={[styles.card, { marginTop: 12 }]}>
                        <View style={styles.cardIcon}>
                            <Ionicons name="telescope-outline" size={24} color="#9B7FD4" />
                        </View>
                        <Text style={styles.cardTitle}>Nuestra Visión</Text>
                        <Text style={styles.cardText}>
                            Ser la empresa de microcréditos más confiable y cercana al cliente,
                            reconocida por nuestra transparencia y compromiso social.
                        </Text>
                    </View>
                </View>

                {/* Values */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Nuestros Valores</Text>
                    <View style={styles.valuesGrid}>
                        {valores.map((v, i) => (
                            <View key={i} style={styles.valueCard}>
                                <View style={styles.valueIcon}>
                                    <Ionicons name={v.icon} size={20} color="#9B7FD4" />
                                </View>
                                <Text style={styles.valueTitle}>{v.title}</Text>
                                <Text style={styles.valueDesc}>{v.desc}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Stats */}
                <View style={styles.section}>
                    <View style={styles.statsGrid}>
                        {[
                            { value: '100+', label: 'Clientes' },
                            { value: '99%', label: 'Satisfacción' },
                            { value: '24h', label: 'Respuesta' },
                            { value: '12%', label: 'Tasa anual' },
                        ].map((s, i) => (
                            <View key={i} style={styles.statCard}>
                                <Text style={styles.statValue}>{s.value}</Text>
                                <Text style={styles.statLabel}>{s.label}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    hero: {
        alignItems: 'center', paddingVertical: 36, paddingHorizontal: 24,
        borderBottomWidth: 1, borderBottomColor: 'rgba(155,127,212,0.18)',
    },
    logoPlaceholder: {
        width: 72, height: 72, borderRadius: 20,
        backgroundColor: 'rgba(107,78,174,0.12)',
        justifyContent: 'center', alignItems: 'center', marginBottom: 16,
    },
    heroName: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
    heroSlogan: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
    section: { paddingHorizontal: 20, paddingTop: 28 },
    sectionTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginBottom: 16 },
    paragraph: { fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 24 },
    card: {
        backgroundColor: '#1C1C32', borderRadius: 16, padding: 24,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    cardIcon: {
        width: 48, height: 48, borderRadius: 14,
        backgroundColor: 'rgba(107,78,174,0.12)',
        justifyContent: 'center', alignItems: 'center', marginBottom: 14,
    },
    cardTitle: { fontSize: 17, fontWeight: '700', color: '#FFFFFF', marginBottom: 8 },
    cardText: { fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 22 },
    valuesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    valueCard: {
        width: '47%', backgroundColor: '#1C1C32', borderRadius: 16, padding: 20,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    valueIcon: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(107,78,174,0.12)',
        justifyContent: 'center', alignItems: 'center', marginBottom: 10,
    },
    valueTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
    valueDesc: { fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 18 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    statCard: {
        width: '47%', backgroundColor: 'rgba(107,78,174,0.1)', borderRadius: 16,
        padding: 20, alignItems: 'center',
    },
    statValue: { fontSize: 28, fontWeight: '800', color: '#9B7FD4', marginBottom: 4 },
    statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.55)' },
});
