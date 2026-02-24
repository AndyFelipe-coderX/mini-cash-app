import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LoanConfig } from '../constants/loanConfig';
import { useResponsive } from '../hooks/useResponsive';

interface FAQItem { question: string; answer: string; }

const faqData: FAQItem[] = [
    {
        question: '¿Cuál es el monto mínimo y máximo de préstamo?',
        answer: `Nuestros préstamos van desde ${LoanConfig.currency}${LoanConfig.minAmount} hasta ${LoanConfig.currency}${LoanConfig.maxAmount}.`
    },
    {
        question: '¿Cuáles son los plazos disponibles?',
        answer: `Ofrecemos plazos de ${LoanConfig.terms.join(', ')} meses.`
    },
    {
        question: '¿Cuál es la tasa de interés?',
        answer: `Nuestra tasa es del ${LoanConfig.annualRate * 100}% anual. Puede variar según normativa vigente.`
    },
    {
        question: '¿Qué documentos necesito?',
        answer: 'DNI vigente, datos de contacto y comprobante de ingresos (si los tienes).'
    },
    {
        question: '¿Cuánto demora la aprobación?',
        answer: 'Nos comunicaremos contigo dentro de las 24 horas hábiles.'
    },
    {
        question: '¿Cómo puedo pagar mi préstamo?',
        answer: 'Te informaremos los métodos de pago disponibles al aprobar tu préstamo.'
    },
    {
        question: '¿Puedo pagar antes del plazo?',
        answer: 'Sí, sin penalidades. Recalculamos los intereses al día de pago.'
    },
    {
        question: '¿Qué pasa si no puedo pagar a tiempo?',
        answer: 'Comunícate con nosotros antes del vencimiento. Pueden aplicarse intereses moratorios.'
    },
    {
        question: '¿Es segura mi información?',
        answer: 'Absolutamente. Cumplimos con la Ley de Protección de Datos Personales.'
    },
];

function FAQRow({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
    return (
        <TouchableOpacity style={[styles.faqItem, isOpen && styles.faqItemOpen]} onPress={onToggle} activeOpacity={0.7}>
            <View style={styles.faqQ}>
                <Text style={[styles.faqQText, isOpen && styles.faqQTextOpen]}>{item.question}</Text>
                <View style={[styles.faqIcon, isOpen && styles.faqIconOpen]}>
                    <Ionicons name={isOpen ? 'remove' : 'add'} size={18} color={isOpen ? '#FFFFFF' : '#9B7FD4'} />
                </View>
            </View>
            {isOpen && <Text style={styles.faqA}>{item.answer}</Text>}
        </TouchableOpacity>
    );
}

export default function FAQScreen() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { contentStyle } = useResponsive();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 }}>
            <View style={contentStyle}>

                <View style={styles.faqList}>
                    {faqData.map((item, i) => (
                        <FAQRow key={i} item={item} isOpen={openIndex === i}
                            onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
                    ))}
                </View>

                <View style={styles.ctaCard}>
                    <Text style={styles.ctaTitle}>¿No encontraste tu respuesta?</Text>
                    <Text style={styles.ctaSub}>Contáctanos por WhatsApp</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    faqList: { gap: 8 },
    faqItem: {
        backgroundColor: '#1C1C32', borderRadius: 14, padding: 20,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    faqItemOpen: { borderColor: 'rgba(155,127,212,0.2)' },
    faqQ: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
    faqQText: { flex: 1, fontSize: 15, fontWeight: '600', color: 'rgba(255,255,255,0.8)', lineHeight: 22 },
    faqQTextOpen: { color: '#9B7FD4' },
    faqIcon: {
        width: 28, height: 28, borderRadius: 14,
        backgroundColor: 'rgba(107,78,174,0.12)',
        justifyContent: 'center', alignItems: 'center',
    },
    faqIconOpen: { backgroundColor: '#6B4EAE' },
    faqA: {
        marginTop: 14, paddingTop: 14, fontSize: 14,
        color: 'rgba(255,255,255,0.75)', lineHeight: 22,
        borderTopWidth: 1, borderTopColor: 'rgba(155,127,212,0.1)',
    },
    ctaCard: {
        marginTop: 24, backgroundColor: 'rgba(107,78,174,0.1)',
        borderRadius: 16, padding: 24, alignItems: 'center',
    },
    ctaTitle: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
    ctaSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
});
