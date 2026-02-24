import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LoanConfig } from '../constants/loanConfig';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { useResponsive } from '../hooks/useResponsive';

const statusLabels: Record<string, string> = {
    PENDING: 'Pendiente', ACTIVE: 'Activo', COMPLETED: 'Completado',
    REJECTED: 'Rechazado', DEFAULTED: 'Atrasado'
};

const statusColors: Record<string, string> = {
    ACTIVE: '#34C759', COMPLETED: '#9B7FD4', PENDING: '#FF9500',
    REJECTED: '#E53935', DEFAULTED: '#E53935'
};

export default function DashboardScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [tab, setTab] = useState<'prestamos' | 'historial'>('prestamos');
    const { contentStyle } = useResponsive();

    // API Data state
    const [loading, setLoading] = useState(true);
    const [activeLoan, setActiveLoan] = useState<any>(null);
    const [loans, setLoans] = useState<any[]>([]);
    const [history, setHistory] = useState<any[]>([]);
    const [creditScore, setCreditScore] = useState(0);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const [profileRes, loansRes, scoreRes] = await Promise.all([
                api.get('/clients/me'),
                api.get('/loans/my'),
                api.get('/clients/me/score'),
            ]);

            setActiveLoan(profileRes.data.activeLoan);
            setLoans(loansRes.data.loans);
            setCreditScore(scoreRes.data.score || 0);
            setHistory(scoreRes.data.history || []);
        } catch (error) {
            console.error('Error loading dashboard data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    const handleLogout = async () => {
        await logout();
        router.replace('/login');
    };

    if (loading || !user) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#9B7FD4" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}>
            <View style={contentStyle}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.7}>
                        <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Mi Cuenta</Text>
                    <TouchableOpacity onPress={handleLogout} activeOpacity={0.7}>
                        <Ionicons name="log-out-outline" size={22} color="rgba(255,255,255,0.5)" />
                    </TouchableOpacity>
                </View>

                {/* Welcome */}
                <View style={styles.welcomeCard}>
                    <View style={styles.avatarCircle}>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#9B7FD4' }}>{user.nombres.charAt(0)}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.welcomeName}>{user.nombres}</Text>
                        <Text style={styles.welcomeDni}>Cliente Verificado</Text>
                    </View>
                </View>

                {/* Credit Score */}
                <View style={styles.scoreCard}>
                    <Text style={styles.scoreLabel}>Tu Score Crediticio Mini Cash</Text>
                    <View style={styles.scoreRow}>
                        <Text style={styles.scoreValue}>{creditScore}</Text>
                        <Text style={styles.scoreMax}>/100</Text>
                    </View>
                    <View style={styles.scoreBar}>
                        <View style={[styles.scoreBarFill, { width: `${creditScore}%` }]} />
                    </View>
                    <Text style={styles.scoreNote}>
                        {creditScore >= 80 ? '🌟 Excelente — Eres elegible para montos más altos' :
                            creditScore >= 60 ? '✅ Buen historial — Sigue así' :
                                '📈 En crecimiento — Cada pago mejora tu score'}
                    </Text>
                </View>

                {/* Active Loan */}
                {activeLoan && (
                    <View style={styles.activeLoanCard}>
                        <View style={styles.activeLoanHeader}>
                            <Text style={styles.activeLoanTitle}>Préstamo Activo</Text>
                            <View style={[styles.badge, { backgroundColor: statusColors.ACTIVE + '20' }]}>
                                <Text style={[styles.badgeText, { color: statusColors.ACTIVE }]}>Activo</Text>
                            </View>
                        </View>
                        <Text style={styles.activeLoanAmount}>{LoanConfig.currency}{activeLoan.amount.toFixed(2)}</Text>
                        <Text style={styles.activeLoanRef}>Ref: #{activeLoan.id}</Text>

                        <View style={styles.loanMeta}>
                            <View style={styles.loanMetaItem}>
                                <Text style={styles.loanMetaLabel}>Cuota mensual</Text>
                                <Text style={styles.loanMetaValue}>{LoanConfig.currency}{activeLoan.monthlyPayment.toFixed(2)}</Text>
                            </View>
                            <View style={styles.loanMetaItem}>
                                <Text style={styles.loanMetaLabel}>Progreso</Text>
                                <Text style={styles.loanMetaValue}>{activeLoan.payments?.length || 0}/{activeLoan.term} cuotas</Text>
                            </View>
                        </View>

                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${((activeLoan.payments?.length || 0) / activeLoan.term) * 100}%` }]} />
                        </View>
                    </View>
                )}

                {/* Tabs */}
                <View style={styles.tabRow}>
                    {(['prestamos', 'historial'] as const).map((t) => (
                        <TouchableOpacity key={t}
                            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
                            onPress={() => setTab(t)} activeOpacity={0.7}>
                            <Text style={[styles.tabBtnText, tab === t && styles.tabBtnTextActive]}>
                                {t === 'prestamos' ? 'Mis Préstamos' : 'Historial Crediticio'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {tab === 'prestamos' ? (
                    <View style={styles.listSection}>
                        {loans.length === 0 ? (
                            <Text style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 20 }}>
                                No tienes historial de préstamos aún.
                            </Text>
                        ) : (
                            loans.map((loan, i) => (
                                <View key={i} style={styles.loanCard}>
                                    <View style={styles.loanCardTop}>
                                        <View>
                                            <Text style={styles.loanCardRef}>Préstamo #{loan.id}</Text>
                                            <Text style={styles.loanCardDate}>Inicio: {new Date(loan.createdAt).toLocaleDateString()}</Text>
                                        </View>
                                        <View style={[styles.badge, { backgroundColor: (statusColors[loan.status] || '#666') + '20' }]}>
                                            <Text style={[styles.badgeText, { color: statusColors[loan.status] || '#666' }]}>
                                                {statusLabels[loan.status] || loan.status}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={styles.loanCardBottom}>
                                        <View>
                                            <Text style={styles.loanCardLabel}>Monto</Text>
                                            <Text style={styles.loanCardAmount}>{LoanConfig.currency}{loan.amount.toFixed(2)}</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.loanCardLabel}>Plazo</Text>
                                            <Text style={styles.loanCardAmount}>{loan.term} meses</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.loanCardLabel}>Pagado</Text>
                                            <Text style={styles.loanCardAmount}>{loan.payments?.length || 0}/{loan.term}</Text>
                                        </View>
                                    </View>
                                </View>
                            ))
                        )}
                    </View>
                ) : (
                    <View style={styles.listSection}>
                        {history.length === 0 ? (
                            <Text style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 20 }}>
                                Aún no hay eventos en tu historial.
                            </Text>
                        ) : (
                            history.map((h, i) => {
                                const isPositive = h.scoreChange > 0;
                                return (
                                    <View key={i} style={styles.historyRow}>
                                        <View style={[styles.historyDot, { backgroundColor: isPositive ? '#34C759' : '#E53935' }]} />
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.historyType}>{h.description}</Text>
                                            <Text style={styles.historyDate}>{new Date(h.createdAt).toLocaleDateString()}</Text>
                                        </View>
                                        <Text style={[styles.historyAmount, { color: isPositive ? '#34C759' : '#E53935' }]}>
                                            {isPositive ? '+' : ''}{h.scoreChange} pts
                                        </Text>
                                    </View>
                                );
                            })
                        )}
                        <View style={styles.historyNote}>
                            <Ionicons name="information-circle-outline" size={16} color="rgba(255,255,255,0.35)" />
                            <Text style={styles.historyNoteText}>
                                Tu historial crediticio se construye con cada pago puntual. Esto te permite acceder a mejores condiciones en futuros préstamos.
                            </Text>
                        </View>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16,
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
    welcomeCard: {
        flexDirection: 'row', alignItems: 'center', gap: 16,
        marginHorizontal: 20, marginBottom: 16, padding: 20,
        backgroundColor: '#1C1C32', borderRadius: 16,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    avatarCircle: {
        width: 52, height: 52, borderRadius: 26,
        backgroundColor: 'rgba(107,78,174,0.15)',
        justifyContent: 'center', alignItems: 'center',
    },
    welcomeName: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
    welcomeDni: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
    scoreCard: {
        marginHorizontal: 20, marginBottom: 16, padding: 24,
        backgroundColor: 'rgba(107,78,174,0.1)', borderRadius: 16,
    },
    scoreLabel: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.7)' },
    scoreRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 8 },
    scoreValue: { fontSize: 48, fontWeight: '800', color: '#9B7FD4' },
    scoreMax: { fontSize: 20, fontWeight: '600', color: 'rgba(255,255,255,0.3)', marginLeft: 4 },
    scoreBar: {
        height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3,
        marginTop: 16, marginBottom: 12, overflow: 'hidden',
    },
    scoreBarFill: { height: '100%', backgroundColor: '#9B7FD4', borderRadius: 3 },
    scoreNote: { fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 18 },
    activeLoanCard: {
        marginHorizontal: 20, marginBottom: 16, padding: 24,
        backgroundColor: '#1C1C32', borderRadius: 16,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    activeLoanHeader: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8,
    },
    activeLoanTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
    activeLoanAmount: { fontSize: 32, fontWeight: '800', color: '#9B7FD4', marginBottom: 4 },
    activeLoanRef: { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 16 },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    badgeText: { fontSize: 12, fontWeight: '700' },
    loanMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    loanMetaItem: {},
    loanMetaLabel: { fontSize: 11, color: 'rgba(255,255,255,0.55)' },
    loanMetaValue: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', marginTop: 2 },
    progressBar: {
        height: 4, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden',
    },
    progressFill: { height: '100%', backgroundColor: '#34C759', borderRadius: 2 },
    tabRow: {
        flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, gap: 8,
    },
    tabBtn: {
        flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center',
        backgroundColor: 'rgba(155,127,212,0.06)',
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.1)',
    },
    tabBtnActive: { backgroundColor: 'rgba(107,78,174,0.2)', borderColor: '#6B4EAE' },
    tabBtnText: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
    tabBtnTextActive: { color: '#FFFFFF' },
    listSection: { paddingHorizontal: 20 },
    loanCard: {
        backgroundColor: '#16162A', borderRadius: 14, padding: 18, marginBottom: 10,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.12)',
    },
    loanCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
    loanCardRef: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
    loanCardDate: { fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 },
    loanCardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
    loanCardLabel: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },
    loanCardAmount: { fontSize: 15, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
    historyRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(155,127,212,0.06)',
    },
    historyDot: { width: 8, height: 8, borderRadius: 4 },
    historyType: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
    historyDate: { fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 },
    historyAmount: { fontSize: 15, fontWeight: '700' },
    historyNote: {
        flexDirection: 'row', alignItems: 'flex-start', gap: 8,
        marginTop: 16, padding: 16, backgroundColor: 'rgba(107,78,174,0.08)', borderRadius: 12,
    },
    historyNoteText: { flex: 1, fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 18 },
});
