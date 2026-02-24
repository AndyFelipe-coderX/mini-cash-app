import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Linking,
    KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompanyInfo } from '../constants/loanConfig';
import { useResponsive } from '../hooks/useResponsive';

const contactMethods = [
    {
        icon: 'logo-whatsapp' as const, title: 'WhatsApp', detail: CompanyInfo.phone,
        color: '#25D366',
        action: () => Linking.openURL(`${CompanyInfo.whatsappLink}?text=${encodeURIComponent('Hola, necesito información.')}`),
    },
    {
        icon: 'call-outline' as const, title: 'Teléfono', detail: CompanyInfo.phone,
        color: '#9B7FD4',
        action: () => Linking.openURL(`tel:${CompanyInfo.whatsapp}`),
    },
];

export default function ContactoScreen() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);
    const { contentStyle } = useResponsive();

    const handleSend = () => {
        if (!name.trim() || !phone.trim() || !message.trim()) return;
        const text = `Hola, soy ${name}.\nTeléfono: ${phone}\n\nMensaje: ${message}`;
        Linking.openURL(`${CompanyInfo.whatsappLink}?text=${encodeURIComponent(text)}`);
        setSent(true);
    };

    if (sent) {
        return (
            <View style={[styles.container, styles.sentContainer]}>
                <Ionicons name="checkmark-circle" size={64} color="#34C759" />
                <Text style={styles.sentTitle}>¡Mensaje enviado!</Text>
                <Text style={styles.sentSub}>Te responderemos lo antes posible.</Text>
                <TouchableOpacity style={styles.sentBtn}
                    onPress={() => { setSent(false); setName(''); setPhone(''); setMessage(''); }}>
                    <Text style={styles.sentBtnText}>Enviar otro mensaje</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
                <View style={contentStyle}>

                    {/* Contact methods */}
                    <View style={styles.methodContainer}>
                        {contactMethods.map((m, i) => (
                            <TouchableOpacity key={i} style={styles.methodCard} onPress={m.action} activeOpacity={0.7}>
                                <View style={[styles.methodIcon, { backgroundColor: m.color + '18' }]}>
                                    <Ionicons name={m.icon} size={24} color={m.color} />
                                </View>
                                <View style={styles.methodInfo}>
                                    <Text style={styles.methodTitle}>{m.title}</Text>
                                    <Text style={styles.methodDetail}>{m.detail}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.4)" />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Schedule */}
                    <View style={styles.scheduleCard}>
                        <Ionicons name="time-outline" size={20} color="#9B7FD4" />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.scheduleTitle}>Horario de atención</Text>
                            <Text style={styles.scheduleLine}>Lunes a Viernes: 9:00 AM - 6:00 PM</Text>
                            <Text style={styles.scheduleLine}>Sábados: 9:00 AM - 1:00 PM</Text>
                        </View>
                    </View>

                    {/* Form */}
                    <View style={styles.formCard}>
                        <View style={styles.formHeader}>
                            <Ionicons name="mail-outline" size={18} color="#9B7FD4" />
                            <Text style={styles.formTitle}>Envíanos un mensaje</Text>
                        </View>

                        <Text style={styles.label}>Nombre</Text>
                        <TextInput style={styles.input} value={name} onChangeText={setName}
                            placeholder="Tu nombre" placeholderTextColor="rgba(255,255,255,0.4)" />

                        <Text style={styles.label}>Teléfono</Text>
                        <TextInput style={styles.input} value={phone}
                            onChangeText={(v) => setPhone(v.replace(/\D/g, ''))}
                            placeholder="Tu número" keyboardType="phone-pad" maxLength={9}
                            placeholderTextColor="rgba(255,255,255,0.4)" />

                        <Text style={styles.label}>Mensaje</Text>
                        <TextInput style={[styles.input, styles.textArea]} value={message}
                            onChangeText={setMessage} placeholder="¿En qué podemos ayudarte?"
                            multiline numberOfLines={4} textAlignVertical="top"
                            placeholderTextColor="rgba(255,255,255,0.4)" />

                        <TouchableOpacity
                            style={[styles.sendBtn, (!name.trim() || !phone.trim() || !message.trim()) && styles.sendBtnDisabled]}
                            onPress={handleSend} activeOpacity={0.85}
                            disabled={!name.trim() || !phone.trim() || !message.trim()}>
                            <Text style={styles.sendBtnText}>Enviar mensaje</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    methodContainer: { gap: 8, marginBottom: 12 },
    methodCard: {
        flexDirection: 'row', alignItems: 'center', gap: 14,
        backgroundColor: '#1C1C32', borderRadius: 14, padding: 18,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    methodIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    methodInfo: { flex: 1 },
    methodTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
    methodDetail: { fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
    scheduleCard: {
        flexDirection: 'row', alignItems: 'flex-start', gap: 12,
        backgroundColor: 'rgba(107,78,174,0.08)', borderRadius: 14, padding: 18, marginBottom: 16,
    },
    scheduleTitle: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
    scheduleLine: { fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 20 },
    formCard: {
        backgroundColor: '#1C1C32', borderRadius: 16, padding: 24,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    formHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
    formTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
    label: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.75)', marginBottom: 6, marginTop: 14 },
    input: {
        backgroundColor: 'rgba(155,127,212,0.06)', borderRadius: 12,
        paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#FFFFFF',
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    textArea: { minHeight: 100, paddingTop: 14 },
    sendBtn: { backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 20 },
    sendBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.15)' },
    sendBtnText: { fontSize: 15, fontWeight: '700', color: '#09090F' },
    sentContainer: { justifyContent: 'center', alignItems: 'center', padding: 32 },
    sentTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginTop: 16 },
    sentSub: { fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 8, marginBottom: 28 },
    sentBtn: { backgroundColor: '#FFFFFF', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 14 },
    sentBtnText: { fontSize: 15, fontWeight: '700', color: '#09090F' },
});
