import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LoanConfig } from '../constants/loanConfig';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { showAlert } from '../utils/alert';
import { useResponsive } from '../hooks/useResponsive';

type AdminTab = 'resumen' | 'solicitudes' | 'clientes';

const statusLabels: Record<string, string> = {
    PENDING: 'Pendiente', ACTIVE: 'Activo', COMPLETED: 'Completado',
    REJECTED: 'Rechazado', DEFAULTED: 'Atrasado'
};

const statusColors: Record<string, string> = {
    ACTIVE: '#34C759', COMPLETED: '#9B7FD4', DEFAULTED: '#E53935', PENDING: '#FF9500', REJECTED: '#E53935'
};

export default function AdminScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [tab, setTab] = useState<AdminTab>('resumen');

    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<any>({ totalActiveClients: 0, totalLent: 0, avgScore: 0 });
    const [requests, setRequests] = useState<any[]>([]);
    const [clients, setClients] = useState<any[]>([]);
    const { contentStyle } = useResponsive();

    const loadAdminData = async () => {
        try {
            setLoading(true);
            const [statsRes, reqsRes, clientsRes] = await Promise.all([
                api.get('/admin/dashboard'),
                api.get('/admin/loans/pending'),
                api.get('/admin/clients')
            ]);
            setStats(statsRes.data.stats);
            setRequests(reqsRes.data.requests);
            setClients(clientsRes.data.clients);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAdminData();
    }, []);

    const handleLogout = async () => {
        await logout();
        router.replace('/login');
    };

    const updateLoanStatus = async (loanId: number, status: 'ACTIVE' | 'REJECTED') => {
        try {
            const endpoint = status === 'ACTIVE' ? `/admin/loans/${loanId}/approve` : `/admin/loans/${loanId}/reject`;
            await api.put(endpoint, {});
            showAlert('Éxito', status === 'ACTIVE' ? 'Préstamo aprobado' : 'Préstamo rechazado');
            loadAdminData(); // Refresh lists
        } catch (error: any) {
            showAlert('Error', error.response?.data?.error || 'No se pudo actualizar el préstamo');
        }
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
                    <Text style={styles.headerTitle}>Panel Admin</Text>
                    <TouchableOpacity onPress={handleLogout} activeOpacity={0.7}>
                        <Ionicons name="log-out-outline" size={22} color="rgba(255,255,255,0.5)" />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabRow}>
                    {(['resumen', 'solicitudes', 'clientes'] as const).map((t) => (
                        <TouchableOpacity key={t}
                            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
                            onPress={() => setTab(t)} activeOpacity={0.7}>
                            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                                {t === 'resumen' ? 'Resumen' : t === 'solicitudes' ? 'Solicitudes' : 'Clientes'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {tab === 'resumen' && (
                    <>
                        {/* Stats Grid */}
                        <View style={styles.statsGrid}>
                            {[
                                { icon: 'people' as const, label: 'Clientes activos', value: (stats?.totalActiveClients || 0).toString(), color: '#34C759' },
                                { icon: 'wallet' as const, label: 'Total prestado', value: `${LoanConfig.currency}${stats?.totalLent || 0}`, color: '#9B7FD4' },
                                { icon: 'document-text' as const, label: 'Solicitudes', value: (stats?.pendingRequests || 0).toString(), color: '#FF9500' },
                                { icon: 'analytics' as const, label: 'Score promedio', value: Math.round(stats?.averageScore || 0).toString(), color: '#00B4D8' },
                            ].map((s, i) => (
                                <View key={i} style={styles.statCard}>
                                    <View style={[styles.statIcon, { backgroundColor: s.color + '18' }]}>
                                        <Ionicons name={s.icon} size={20} color={s.color} />
                                    </View>
                                    <Text style={styles.statValue}>{s.value}</Text>
                                    <Text style={styles.statLabel}>{s.label}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Recent Clients */}
                        <Text style={styles.sectionTitle}>Clientes Recientes</Text>
                        {clients.slice(0, 3).map((c, i) => {
                            // Deriving a status from the first loan if exists
                            const status = c.loans?.[0]?.status || 'PENDING';
                            return (
                                <View key={i} style={styles.clientRow}>
                                    <View style={styles.clientAvatar}>
                                        <Text style={styles.clientInitial}>{(c.name || 'U').charAt(0)}</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.clientName}>{c.name}</Text>
                                        <Text style={styles.clientDni}>DNI: {c.dni} · Score: {c.score}</Text>
                                    </View>
                                    <View style={[styles.badge, { backgroundColor: (statusColors[status] || '#666') + '20' }]}>
                                        <Text style={[styles.badgeText, { color: statusColors[status] || '#666' }]}>
                                            {statusLabels[status] || status}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </>
                )}

                {tab === 'solicitudes' && (
                    <>
                        <Text style={styles.sectionTitle}>Solicitudes Pendientes ({requests.length})</Text>
                        {requests.length === 0 && (
                            <Text style={{ color: 'rgba(255,255,255,0.5)', paddingHorizontal: 20 }}>No hay solicitudes pendientes.</Text>
                        )}
                        {requests.map((req, i) => (
                            <View key={i} style={styles.requestCard}>
                                <View style={styles.requestTop}>
                                    <View>
                                        <Text style={styles.requestName}>{req.client.nombres}</Text>
                                        <Text style={styles.requestDni}>DNI: {req.client.dni} · {new Date(req.createdAt).toLocaleDateString()}</Text>
                                    </View>
                                    <Text style={styles.requestRef}>#{req.id}</Text>
                                </View>

                                <View style={styles.requestMeta}>
                                    <View style={styles.requestMetaItem}>
                                        <Text style={styles.metaLabel}>Monto</Text>
                                        <Text style={styles.metaValue}>{LoanConfig.currency}{req.amount.toFixed(2)}</Text>
                                    </View>
                                    <View style={styles.requestMetaItem}>
                                        <Text style={styles.metaLabel}>Plazo</Text>
                                        <Text style={styles.metaValue}>{req.term} meses</Text>
                                    </View>
                                    <View style={styles.requestMetaItem}>
                                        <Text style={styles.metaLabel}>Propósito</Text>
                                        <Text style={styles.metaValue}>Nuevo crédito</Text>
                                    </View>
                                </View>

                                <View style={styles.requestActions}>
                                    <TouchableOpacity
                                        style={styles.rejectBtn} activeOpacity={0.7}
                                        onPress={() => updateLoanStatus(req.id, 'REJECTED')}
                                    >
                                        <Text style={styles.rejectText}>Rechazar</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.approveBtn} activeOpacity={0.85}
                                        onPress={() => updateLoanStatus(req.id, 'ACTIVE')}
                                    >
                                        <Text style={styles.approveText}>Aprobar</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </>
                )}

                {tab === 'clientes' && (
                    <>
                        <Text style={styles.sectionTitle}>Todos los Clientes ({clients.length})</Text>
                        {clients.map((c, i) => {
                            const activeAmount = c.loans?.filter((l: any) => l.status === 'ACTIVE').reduce((sum: number, l: any) => sum + l.amount, 0) || 0;
                            const status = c.loans?.[0]?.status || 'PENDING';

                            return (
                                <View key={i} style={styles.clientCard}>
                                    <View style={styles.clientCardTop}>
                                        <View style={styles.clientAvatar}>
                                            <Text style={styles.clientInitial}>{(c.name || 'U').charAt(0)}</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.clientName}>{c.name}</Text>
                                            <Text style={styles.clientDni}>DNI: {c.dni}</Text>
                                        </View>
                                        <View style={[styles.badge, { backgroundColor: (statusColors[status] || '#666') + '20' }]}>
                                            <Text style={[styles.badgeText, { color: statusColors[status] || '#666' }]}>
                                                {statusLabels[status] || status}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.clientMeta}>
                                        <View>
                                            <Text style={styles.metaLabel}>Préstamos</Text>
                                            <Text style={styles.metaValue}>{c.loans?.length || 0}</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.metaLabel}>Monto activo</Text>
                                            <Text style={styles.metaValue}>{LoanConfig.currency}{activeAmount.toFixed(2)}</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.metaLabel}>Score</Text>
                                            <Text style={[styles.metaValue, { color: c.score >= 70 ? '#34C759' : c.score >= 50 ? '#FF9500' : '#E53935' }]}>
                                                {c.score}/100
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            );
                        })}
                    </>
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
    tabRow: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 20, gap: 6 },
    tabBtn: {
        flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center',
        backgroundColor: 'rgba(155,127,212,0.06)',
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.1)',
    },
    tabBtnActive: { backgroundColor: 'rgba(107,78,174,0.2)', borderColor: '#6B4EAE' },
    tabText: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
    tabTextActive: { color: '#FFFFFF' },
    statsGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 10,
        paddingHorizontal: 20, marginBottom: 24,
    },
    statCard: {
        width: '47.5%', backgroundColor: '#1C1C32', borderRadius: 16, padding: 18,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    statIcon: {
        width: 40, height: 40, borderRadius: 12,
        justifyContent: 'center', alignItems: 'center', marginBottom: 12,
    },
    statValue: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
    statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
    sectionTitle: {
        fontSize: 18, fontWeight: '700', color: '#FFFFFF',
        paddingHorizontal: 20, marginBottom: 12,
    },
    clientRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        marginHorizontal: 20, padding: 16,
        backgroundColor: '#1C1C32', borderRadius: 14, marginBottom: 8,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    clientAvatar: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: 'rgba(107,78,174,0.15)',
        justifyContent: 'center', alignItems: 'center',
    },
    clientInitial: { fontSize: 16, fontWeight: '700', color: '#9B7FD4' },
    clientName: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
    clientDni: { fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    badgeText: { fontSize: 11, fontWeight: '700' },
    requestCard: {
        marginHorizontal: 20, marginBottom: 12, padding: 20,
        backgroundColor: '#1C1C32', borderRadius: 16,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    requestTop: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16,
    },
    requestName: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
    requestDni: { fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
    requestRef: { fontSize: 12, color: '#9B7FD4', fontWeight: '600' },
    requestMeta: {
        flexDirection: 'row', justifyContent: 'space-between',
        paddingVertical: 14, borderTopWidth: 1, borderTopColor: 'rgba(155,127,212,0.08)',
        marginBottom: 16,
    },
    requestMetaItem: {},
    metaLabel: { fontSize: 11, color: 'rgba(255,255,255,0.55)' },
    metaValue: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
    requestActions: { flexDirection: 'row', gap: 10 },
    rejectBtn: {
        flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center',
        borderWidth: 1.5, borderColor: 'rgba(229,57,53,0.3)',
    },
    rejectText: { fontSize: 14, fontWeight: '600', color: '#E53935' },
    approveBtn: {
        flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    approveText: { fontSize: 14, fontWeight: '700', color: '#09090F' },
    clientCard: {
        marginHorizontal: 20, marginBottom: 10, padding: 18,
        backgroundColor: '#16162A', borderRadius: 14,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.12)',
    },
    clientCardTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
    clientMeta: {
        flexDirection: 'row', justifyContent: 'space-between',
        paddingTop: 14, borderTopWidth: 1, borderTopColor: 'rgba(155,127,212,0.08)',
    },
});
