import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LoanConfig, CompanyInfo } from '../constants/loanConfig';
import { api } from '../services/api';
import { showAlert } from '../utils/alert';
import { useResponsive } from '../hooks/useResponsive';

interface FormData {
    dni: string;
    nombres: string;
    apellidos: string;
    telefono: string;
    email: string;
    direccion: string;
    ocupacion: string;
    ingresoMensual: string;
    montoSolicitado: string;
    plazo: string;
    proposito: string;
}

const initialForm: FormData = {
    dni: '', nombres: '', apellidos: '', telefono: '', email: '',
    direccion: '', ocupacion: '', ingresoMensual: '', montoSolicitado: '',
    plazo: '', proposito: '',
};

const propositos = [
    'Gastos personales', 'Negocio', 'Salud', 'Educación', 'Hogar', 'Otro',
];

export default function SolicitudScreen() {
    const [form, setForm] = useState<FormData>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [selectedPlazo, setSelectedPlazo] = useState<number | null>(null);
    const { contentStyle } = useResponsive();

    const updateField = (field: keyof FormData, value: string) => {
        setForm({ ...form, [field]: value });
        if (errors[field]) setErrors({ ...errors, [field]: undefined });
    };

    const validate = (): boolean => {
        const e: Partial<Record<keyof FormData, string>> = {};
        if (!form.dni || form.dni.length !== 8) e.dni = 'DNI debe tener 8 dígitos';
        if (!form.nombres.trim()) e.nombres = 'Requerido';
        if (!form.apellidos.trim()) e.apellidos = 'Requerido';
        if (!form.telefono || form.telefono.length < 9) e.telefono = 'Teléfono inválido';
        if (!form.ocupacion.trim()) e.ocupacion = 'Requerido';
        if (!form.ingresoMensual.trim()) e.ingresoMensual = 'Requerido';
        if (!form.montoSolicitado.trim()) e.montoSolicitado = 'Requerido';
        if (!selectedPlazo) e.plazo = 'Seleccione un plazo';
        if (!form.proposito) e.proposito = 'Seleccione un propósito';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            await api.post('/loans/apply', {
                amount: parseFloat(form.montoSolicitado),
                term: selectedPlazo,
                purpose: form.proposito
            });
            setSubmitted(true);
        } catch (error: any) {
            console.error('Error applying for loan:', error);
            showAlert(
                'Error en la solicitud',
                error.response?.data?.error || error.response?.data?.message || 'Ocurrió un error al procesar tu solicitud.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        const refNumber = `MC-${Date.now().toString().slice(-6)}`;
        return (
            <ScrollView style={styles.container} contentContainerStyle={styles.successContent}>
                <View style={styles.successIcon}>
                    <Ionicons name="checkmark-circle" size={72} color="#34C759" />
                </View>
                <Text style={styles.successTitle}>¡Solicitud Enviada!</Text>
                <Text style={styles.successSub}>
                    Nuestro equipo se pondrá en contacto contigo pronto.
                </Text>

                <View style={styles.refCard}>
                    <Text style={styles.refLabel}>Número de referencia</Text>
                    <Text style={styles.refNumber}>{refNumber}</Text>
                </View>

                <View style={styles.summaryCard}>
                    {[
                        ['Solicitante', `${form.nombres} ${form.apellidos}`],
                        ['DNI', form.dni],
                        ['Monto', `${LoanConfig.currency} ${form.montoSolicitado}`],
                        ['Plazo', `${selectedPlazo} ${selectedPlazo === 1 ? 'mes' : 'meses'}`],
                        ['Propósito', form.proposito],
                    ].map(([label, value], i) => (
                        <View key={i}>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>{label}</Text>
                                <Text style={styles.summaryValue}>{value}</Text>
                            </View>
                            {i < 4 && <View style={styles.summaryDivider} />}
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.newButton}
                    onPress={() => { setSubmitted(false); setForm(initialForm); setSelectedPlazo(null); }}
                    activeOpacity={0.85}
                >
                    <Text style={styles.newButtonText}>Nueva solicitud</Text>
                </TouchableOpacity>
            </ScrollView>
        );
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
                <View style={contentStyle}>
                    {/* Personal Data */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="person-outline" size={18} color="#9B7FD4" />
                            <Text style={styles.cardTitle}>Datos Personales</Text>
                        </View>

                        <View style={styles.row}>
                            <View style={styles.half}>
                                <Text style={styles.label}>DNI *</Text>
                                <TextInput style={[styles.input, errors.dni && styles.inputError]} value={form.dni}
                                    onChangeText={(v) => updateField('dni', v.replace(/\D/g, ''))}
                                    placeholder="12345678" keyboardType="numeric" maxLength={8}
                                    placeholderTextColor="rgba(255,255,255,0.4)" />
                                {errors.dni && <Text style={styles.error}>{errors.dni}</Text>}
                            </View>
                            <View style={styles.half}>
                                <Text style={styles.label}>Teléfono *</Text>
                                <TextInput style={[styles.input, errors.telefono && styles.inputError]} value={form.telefono}
                                    onChangeText={(v) => updateField('telefono', v.replace(/\D/g, ''))}
                                    placeholder="922163731" keyboardType="phone-pad" maxLength={9}
                                    placeholderTextColor="rgba(255,255,255,0.4)" />
                                {errors.telefono && <Text style={styles.error}>{errors.telefono}</Text>}
                            </View>
                        </View>

                        <Text style={styles.label}>Nombres *</Text>
                        <TextInput style={[styles.input, errors.nombres && styles.inputError]} value={form.nombres}
                            onChangeText={(v) => updateField('nombres', v)} placeholder="Tus nombres"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                        {errors.nombres && <Text style={styles.error}>{errors.nombres}</Text>}

                        <Text style={styles.label}>Apellidos *</Text>
                        <TextInput style={[styles.input, errors.apellidos && styles.inputError]} value={form.apellidos}
                            onChangeText={(v) => updateField('apellidos', v)} placeholder="Tus apellidos"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                        {errors.apellidos && <Text style={styles.error}>{errors.apellidos}</Text>}

                        <Text style={styles.label}>Email</Text>
                        <TextInput style={styles.input} value={form.email}
                            onChangeText={(v) => updateField('email', v)} placeholder="correo@ejemplo.com"
                            keyboardType="email-address" autoCapitalize="none"
                            placeholderTextColor="rgba(255,255,255,0.4)" />

                        <Text style={styles.label}>Dirección</Text>
                        <TextInput style={styles.input} value={form.direccion}
                            onChangeText={(v) => updateField('direccion', v)} placeholder="Tu dirección"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                    </View>

                    {/* Financial Data */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="cash-outline" size={18} color="#9B7FD4" />
                            <Text style={styles.cardTitle}>Datos Financieros</Text>
                        </View>

                        <Text style={styles.label}>Ocupación *</Text>
                        <TextInput style={[styles.input, errors.ocupacion && styles.inputError]} value={form.ocupacion}
                            onChangeText={(v) => updateField('ocupacion', v)} placeholder="Ej: Comerciante"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                        {errors.ocupacion && <Text style={styles.error}>{errors.ocupacion}</Text>}

                        <Text style={styles.label}>Ingreso mensual (S/) *</Text>
                        <TextInput style={[styles.input, errors.ingresoMensual && styles.inputError]} value={form.ingresoMensual}
                            onChangeText={(v) => updateField('ingresoMensual', v.replace(/[^\d.]/g, ''))}
                            placeholder="Ej: 1500" keyboardType="numeric"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                        {errors.ingresoMensual && <Text style={styles.error}>{errors.ingresoMensual}</Text>}

                        <Text style={styles.label}>Monto solicitado ({LoanConfig.currency}{LoanConfig.minAmount}-{LoanConfig.currency}{LoanConfig.maxAmount}) *</Text>
                        <TextInput style={[styles.input, errors.montoSolicitado && styles.inputError]} value={form.montoSolicitado}
                            onChangeText={(v) => updateField('montoSolicitado', v.replace(/[^\d.]/g, ''))}
                            placeholder={`${LoanConfig.minAmount} - ${LoanConfig.maxAmount}`} keyboardType="numeric"
                            placeholderTextColor="rgba(255,255,255,0.4)" />
                        {errors.montoSolicitado && <Text style={styles.error}>{errors.montoSolicitado}</Text>}

                        <Text style={styles.label}>Plazo *</Text>
                        {errors.plazo && <Text style={styles.error}>{errors.plazo}</Text>}
                        <View style={styles.termRow}>
                            {LoanConfig.terms.map((t) => (
                                <TouchableOpacity key={t}
                                    style={[styles.termChip, selectedPlazo === t && styles.termChipActive]}
                                    onPress={() => { setSelectedPlazo(t); updateField('plazo', t.toString()); }}
                                    activeOpacity={0.7}>
                                    <Text style={[styles.termChipText, selectedPlazo === t && styles.termChipTextActive]}>
                                        {t} {t === 1 ? 'mes' : 'meses'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.label}>Propósito *</Text>
                        {errors.proposito && <Text style={styles.error}>{errors.proposito}</Text>}
                        <View style={styles.chipGrid}>
                            {propositos.map((p) => (
                                <TouchableOpacity key={p}
                                    style={[styles.chip, form.proposito === p && styles.chipActive]}
                                    onPress={() => updateField('proposito', p)} activeOpacity={0.7}>
                                    <Text style={[styles.chipText, form.proposito === p && styles.chipTextActive]}>{p}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.85} disabled={loading}>
                        {loading ? (
                            <ActivityIndicator color="#09090F" />
                        ) : (
                            <Text style={styles.submitText}>Enviar solicitud</Text>
                        )}
                    </TouchableOpacity>

                    <View style={styles.privacyRow}>
                        <Ionicons name="lock-closed-outline" size={13} color="rgba(255,255,255,0.4)" />
                        <Text style={styles.privacyText}>
                            Tu información es confidencial y será utilizada únicamente para evaluar tu solicitud.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    card: {
        backgroundColor: '#1C1C32', borderRadius: 16, padding: 24, marginBottom: 12,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    cardHeader: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        marginBottom: 20, paddingBottom: 12,
        borderBottomWidth: 1, borderBottomColor: 'rgba(155,127,212,0.1)',
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
    row: { flexDirection: 'row', gap: 12 },
    half: { flex: 1 },
    label: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.75)', marginBottom: 6, marginTop: 14 },
    input: {
        backgroundColor: 'rgba(155,127,212,0.06)', borderRadius: 12,
        paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#FFFFFF',
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    inputError: { borderColor: '#E53935' },
    error: { fontSize: 11, color: '#E53935', marginTop: 4 },
    termRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
    termChip: {
        flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center',
        backgroundColor: 'rgba(155,127,212,0.06)',
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    termChipActive: { backgroundColor: 'rgba(107,78,174,0.15)', borderColor: '#6B4EAE' },
    termChipText: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.65)' },
    termChipTextActive: { color: '#9B7FD4' },
    chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
    chip: {
        paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
        backgroundColor: 'rgba(155,127,212,0.06)',
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    chipActive: { backgroundColor: 'rgba(107,78,174,0.15)', borderColor: '#6B4EAE' },
    chipText: { fontSize: 13, color: 'rgba(255,255,255,0.65)', fontWeight: '500' },
    chipTextActive: { color: '#9B7FD4', fontWeight: '600' },
    submitButton: {
        backgroundColor: '#FFFFFF', paddingVertical: 18, borderRadius: 14,
        alignItems: 'center', marginTop: 8,
    },
    submitText: { fontSize: 16, fontWeight: '700', color: '#09090F' },
    privacyRow: {
        flexDirection: 'row', alignItems: 'flex-start', gap: 6,
        marginTop: 16, marginBottom: 20,
    },
    privacyText: { flex: 1, fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 16 },
    // Success
    successContent: { flexGrow: 1, padding: 24, alignItems: 'center', paddingTop: 60 },
    successIcon: { marginBottom: 20 },
    successTitle: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
    successSub: { fontSize: 15, color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginTop: 8, marginBottom: 28 },
    refCard: {
        backgroundColor: 'rgba(107,78,174,0.12)', borderRadius: 16, padding: 20,
        alignItems: 'center', width: '100%', marginBottom: 20,
    },
    refLabel: { fontSize: 13, color: 'rgba(255,255,255,0.65)', marginBottom: 4 },
    refNumber: { fontSize: 24, fontWeight: '800', color: '#9B7FD4' },
    summaryCard: {
        backgroundColor: '#1C1C32', borderRadius: 16, padding: 20, width: '100%',
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)', marginBottom: 28,
    },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
    summaryLabel: { fontSize: 13, color: 'rgba(255,255,255,0.4)' },
    summaryValue: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
    summaryDivider: { height: 1, backgroundColor: 'rgba(155,127,212,0.08)' },
    newButton: { backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 40, borderRadius: 14 },
    newButtonText: { fontSize: 15, fontWeight: '700', color: '#09090F' },
});
