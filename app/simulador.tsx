import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LoanConfig } from '../constants/loanConfig';
import { useLoanCalculator } from '../hooks/useLoanCalculator';
import { useResponsive } from '../hooks/useResponsive';

// Solo importamos el Slider nativo si NO estamos en web
let NativeSlider: any = null;
if (Platform.OS !== 'web') {
    NativeSlider = require('@react-native-community/slider').default;
}

export default function SimuladorScreen() {
    const router = useRouter();
    const { amount, setAmount, term, setTerm, calculation } = useLoanCalculator();
    const { contentStyle } = useResponsive();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={contentStyle}>
                {/* Amount Card */}
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>¿Cuánto necesitas?</Text>
                    <View style={styles.amountBadge}>
                        <Text style={styles.amountText}>
                            {LoanConfig.currency}{amount.toFixed(0)}
                        </Text>
                    </View>

                    {Platform.OS === 'web' ? (
                        <input
                            type="range"
                            min={LoanConfig.minAmount}
                            max={LoanConfig.maxAmount}
                            step={LoanConfig.amountStep}
                            value={amount}
                            onChange={(e: any) => setAmount(Number(e.target.value))}
                            style={{
                                width: '100%',
                                height: 40,
                                accentColor: '#9B7FD4',
                                cursor: 'pointer',
                            }}
                        />
                    ) : (
                        NativeSlider && <NativeSlider
                            style={styles.slider}
                            minimumValue={LoanConfig.minAmount}
                            maximumValue={LoanConfig.maxAmount}
                            step={LoanConfig.amountStep}
                            value={amount}
                            onValueChange={setAmount}
                            minimumTrackTintColor="#9B7FD4"
                            maximumTrackTintColor="rgba(155, 127, 212, 0.2)"
                            thumbTintColor="#6B4EAE"
                        />
                    )}
                    <View style={styles.sliderRange}>
                        <Text style={styles.rangeText}>{LoanConfig.currency}{LoanConfig.minAmount}</Text>
                        <Text style={styles.rangeText}>{LoanConfig.currency}{LoanConfig.maxAmount}</Text>
                    </View>
                </View>

                {/* Term Card */}
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>¿En cuántos meses lo vas a devolver?</Text>
                    <View style={styles.termRow}>
                        {LoanConfig.terms.map((t) => (
                            <TouchableOpacity
                                key={t}
                                style={[styles.termOption, term === t && styles.termOptionActive]}
                                onPress={() => setTerm(t)}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.radio, term === t && styles.radioActive]}>
                                    {term === t && <View style={styles.radioInner} />}
                                </View>
                                <Text style={[styles.termText, term === t && styles.termTextActive]}>
                                    {t} {t === 1 ? 'mes' : 'meses'}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Results Card */}
                <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>
                        En {term} {term === 1 ? 'mes' : 'meses'} vas a devolver:
                    </Text>
                    <View style={styles.resultAmountRow}>
                        <Text style={styles.resultAmount}>
                            {LoanConfig.currency}{calculation.totalPayment.toFixed(0)}
                        </Text>
                    </View>

                    <View style={styles.resultDivider} />

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Te prestamos</Text>
                        <Text style={styles.detailValue}>{LoanConfig.currency}{amount.toFixed(0)}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Interés total</Text>
                        <Text style={styles.detailValue}>{LoanConfig.currency}{calculation.totalInterest.toFixed(0)}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Gastos admin. total ({term} × {LoanConfig.currency}{LoanConfig.adminFee})</Text>
                        <Text style={styles.detailValue}>{LoanConfig.currency}{calculation.totalAdminFees}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Cuota mensual total</Text>
                        <Text style={styles.detailValueHighlight}>{LoanConfig.currency}{calculation.monthlyTotal.toFixed(0)}</Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>TEM (Tasa Efectiva Mensual)</Text>
                        <Text style={styles.detailValue}>{(LoanConfig.monthlyRate * 100)}%</Text>
                    </View>
                </View>

                {/* Amortization Table — Siempre visible */}
                <View style={styles.tableCard}>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.thText, styles.colMonth]}>Mes</Text>
                        <Text style={[styles.thText, styles.colVal]}>Capital</Text>
                        <Text style={[styles.thText, styles.colVal]}>Interés</Text>
                        <Text style={[styles.thText, styles.colVal]}>G.Admin</Text>
                        <Text style={[styles.thText, styles.colVal]}>Total</Text>
                        <Text style={[styles.thText, styles.colVal]}>Saldo</Text>
                    </View>
                    {calculation.amortization.map((row) => (
                        <View key={row.month} style={[styles.tableRow, row.month % 2 === 0 && styles.tableRowAlt]}>
                            <Text style={[styles.tdText, styles.colMonth]}>{row.month}</Text>
                            <Text style={[styles.tdText, styles.colVal]}>{row.principal}</Text>
                            <Text style={[styles.tdText, styles.colVal]}>{row.interest}</Text>
                            <Text style={[styles.tdText, styles.colVal]}>{row.adminFee}</Text>
                            <Text style={[styles.tdTextHighlight, styles.colVal]}>{row.totalPayment}</Text>
                            <Text style={[styles.tdText, styles.colVal]}>{row.balance}</Text>
                        </View>
                    ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.acceptButton}
                        onPress={() => router.push('/solicitud')}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.acceptText}>Aceptar préstamo</Text>
                    </TouchableOpacity>
                </View>

                {/* Disclaimer */}
                <Text style={styles.disclaimer}>{LoanConfig.disclaimer}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0D0D1A',
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    card: {
        backgroundColor: '#1C1C32',
        borderRadius: 16,
        padding: 24,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(155, 127, 212, 0.18)',
    },
    cardLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    amountBadge: {
        alignSelf: 'center',
        backgroundColor: 'rgba(107, 78, 174, 0.15)',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(155, 127, 212, 0.3)',
        marginBottom: 12,
    },
    amountText: {
        fontSize: 28,
        fontWeight: '800',
        color: '#9B7FD4',
    },
    slider: {
        width: '100%',
        height: 40,
    },
    sliderRange: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -4,
    },
    rangeText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.55)',
    },
    termRow: {
        flexDirection: 'row',
        gap: 16,
    },
    termOption: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    termOptionActive: {},
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: 'rgba(155, 127, 212, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioActive: {
        borderColor: '#6B4EAE',
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#6B4EAE',
    },
    termText: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.7)',
        fontWeight: '500',
    },
    termTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    resultCard: {
        backgroundColor: '#1C1C32',
        borderRadius: 16,
        padding: 24,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(155, 127, 212, 0.18)',
    },
    resultLabel: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.75)',
        fontWeight: '600',
        marginBottom: 8,
    },
    resultAmountRow: {
        marginBottom: 16,
    },
    resultAmount: {
        fontSize: 36,
        fontWeight: '800',
        color: '#9B7FD4',
    },
    resultDivider: {
        height: 1,
        backgroundColor: 'rgba(155, 127, 212, 0.1)',
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 6,
    },
    detailLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.65)',
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    detailValueHighlight: {
        fontSize: 14,
        fontWeight: '700',
        color: '#9B7FD4',
    },
    toggleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 14,
        marginBottom: 12,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#9B7FD4',
    },
    tableCard: {
        backgroundColor: '#1C1C32',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(155, 127, 212, 0.18)',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: 'rgba(107, 78, 174, 0.15)',
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    thText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#9B7FD4',
        textAlign: 'center',
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    tableRowAlt: {
        backgroundColor: 'rgba(155, 127, 212, 0.03)',
    },
    tdText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
    },
    tdTextHighlight: {
        fontSize: 12,
        color: '#9B7FD4',
        fontWeight: '700',
        textAlign: 'center',
    },
    colMonth: { width: 36 },
    colVal: { flex: 1 },
    actions: {
        marginBottom: 16,
    },
    acceptButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
    },
    acceptText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#09090F',
    },
    disclaimer: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.5)',
        textAlign: 'center',
        lineHeight: 16,
        marginBottom: 32,
        paddingHorizontal: 8,
    },
});
