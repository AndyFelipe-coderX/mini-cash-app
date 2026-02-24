import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    useWindowDimensions,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useResponsive } from '../hooks/useResponsive';

export default function HomeScreen() {
    const router = useRouter();
    const { width, height } = useWindowDimensions();
    const { contentStyle } = useResponsive();

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1, minHeight: height }}>
            <View style={[contentStyle, { flex: 1 }]}>
                {/* Abstract glowing elements - integrated with background */}
                <View style={styles.glowContainer}>
                    {/* Large purple glow - top left */}
                    <View style={{ position: 'absolute', borderRadius: 999, width: width * 0.8, height: width * 0.8, top: -width * 0.15, left: -width * 0.2, backgroundColor: 'rgba(107, 78, 174, 0.12)' }} />
                    {/* Subtle violet accent - center right */}
                    <View style={{ position: 'absolute', borderRadius: 999, width: width * 0.5, height: width * 0.5, top: height * 0.25, right: -width * 0.15, backgroundColor: 'rgba(74, 45, 122, 0.1)' }} />
                    {/* Deep purple glow - bottom */}
                    <View style={{ position: 'absolute', borderRadius: 999, width: width * 0.7, height: width * 0.7, bottom: -width * 0.1, left: width * 0.1, backgroundColor: 'rgba(107, 78, 174, 0.06)' }} />
                </View>

                {/* Top Bar */}
                <View style={styles.topBar}>
                    <Text style={styles.logoText}>
                        <Text style={styles.logoMini}>Mini</Text>
                        {' '}
                        <Text style={styles.logoCash}>Cash</Text>
                    </Text>
                </View>

                {/* Center visual element */}
                <View style={styles.centerArea}>
                    {/* Abstract floating rings */}
                    <View style={styles.ringOuter}>
                        <View style={styles.ringMiddle}>
                            <View style={styles.ringInner}>
                                <View style={styles.ringCore}>
                                    <Ionicons name="trending-up" size={32} color="rgba(155, 127, 212, 0.8)" />
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Floating dots */}
                    <View style={[styles.dot, { top: '15%', left: '20%', width: 6, height: 6, backgroundColor: 'rgba(107, 78, 174, 0.5)' }]} />
                    <View style={[styles.dot, { top: '25%', right: '15%', width: 4, height: 4, backgroundColor: 'rgba(155, 127, 212, 0.4)' }]} />
                    <View style={[styles.dot, { bottom: '30%', left: '15%', width: 5, height: 5, backgroundColor: 'rgba(107, 78, 174, 0.3)' }]} />
                    <View style={[styles.dot, { top: '40%', right: '25%', width: 3, height: 3, backgroundColor: 'rgba(155, 127, 212, 0.6)' }]} />
                    <View style={[styles.dot, { bottom: '20%', right: '18%', width: 4, height: 4, backgroundColor: 'rgba(107, 78, 174, 0.35)' }]} />
                </View>

                {/* Bottom Content */}
                <View style={styles.bottomContent}>
                    <Text style={styles.heroTitle}>
                        Préstamos{'\n'}simples.{'\n'}
                        <Text style={styles.heroTitleAccent}>Confianza real.</Text>
                    </Text>
                    <Text style={styles.heroSubtitle}>
                        Solicita tu préstamo, simula tu crédito y crece con respaldo financiero de verdad.
                    </Text>

                    <TouchableOpacity
                        style={styles.ctaButton}
                        onPress={() => router.push('/simulador')}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.ctaButtonText}>Comenzar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.loginLink}
                        onPress={() => router.push('/login')}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.loginLinkText}>Ya tengo cuenta · </Text>
                        <Text style={styles.loginLinkAccent}>Iniciar sesión</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0D0D1A',
    },

    // ── Abstract glow elements ──
    glowContainer: {
        ...StyleSheet.absoluteFillObject,
        overflow: 'hidden',
    },

    // ── Top Bar ──
    topBar: {
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'ios' ? 56 : 40,
        paddingBottom: 8,
    },
    logoText: {
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.3,
    },
    logoMini: {
        color: '#9B7FD4',
    },
    logoCash: {
        color: '#FFFFFF',
    },

    // ── Center visual ──
    centerArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringOuter: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: 'rgba(107, 78, 174, 0.12)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringMiddle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 1,
        borderColor: 'rgba(107, 78, 174, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringInner: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: 'rgba(107, 78, 174, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringCore: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(107, 78, 174, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dot: {
        position: 'absolute',
        borderRadius: 999,
    },

    // ── Bottom Content ──
    bottomContent: {
        paddingHorizontal: 28,
        paddingBottom: Platform.OS === 'ios' ? 44 : 28,
    },
    heroTitle: {
        fontSize: 38,
        fontWeight: '800',
        color: '#FFFFFF',
        lineHeight: 46,
        marginBottom: 14,
        letterSpacing: -0.5,
    },
    heroTitleAccent: {
        color: '#9B7FD4',
    },
    heroSubtitle: {
        fontSize: 15,
        color: 'rgba(255, 255, 255, 0.45)',
        lineHeight: 22,
        marginBottom: 28,
    },
    ctaButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
    },
    ctaButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#09090F',
    },
    loginLink: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 18,
    },
    loginLinkText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.4)',
    },
    loginLinkAccent: {
        fontSize: 14,
        color: '#9B7FD4',
        fontWeight: '600',
    },
});
