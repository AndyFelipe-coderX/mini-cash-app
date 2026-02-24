import React from 'react';
import { Tabs, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { CompanyInfo } from '../constants/loanConfig';
import { AuthProvider } from '../context/AuthContext';

function WhatsAppButton() {
    const pathname = usePathname();
    if (pathname === '/' || pathname === '') return null;

    const openWhatsApp = () => {
        const url = `${CompanyInfo.whatsappLink}?text=${encodeURIComponent('Hola, me gustaría obtener información sobre sus préstamos.')}`;
        Linking.openURL(url);
    };

    return (
        <TouchableOpacity style={styles.whatsappButton} onPress={openWhatsApp} activeOpacity={0.85}>
            <Ionicons name="logo-whatsapp" size={28} color="#FFFFFF" />
        </TouchableOpacity>
    );
}

export default function Layout() {
    return (
        <AuthProvider>
            <View style={styles.container}>
                <StatusBar style="light" />
                <Tabs
                    screenOptions={{
                        headerShown: true,
                        headerStyle: {
                            backgroundColor: '#0D0D14',
                            elevation: 0,
                            shadowOpacity: 0,
                            borderBottomWidth: 1,
                            borderBottomColor: 'rgba(155, 127, 212, 0.1)',
                        },
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 17,
                            color: '#FFFFFF',
                        },
                        headerTintColor: '#9B7FD4',
                        tabBarActiveTintColor: '#9B7FD4',
                        tabBarInactiveTintColor: 'rgba(255,255,255,0.35)',
                        tabBarStyle: {
                            backgroundColor: '#0D0D14',
                            borderTopWidth: 1,
                            borderTopColor: 'rgba(155, 127, 212, 0.1)',
                            paddingBottom: Platform.OS === 'ios' ? 20 : 8,
                            paddingTop: 8,
                            height: Platform.OS === 'ios' ? 88 : 64,
                        },
                        tabBarLabelStyle: {
                            fontSize: 10,
                            fontWeight: '600',
                        },
                    }}
                >
                    <Tabs.Screen
                        name="index"
                        options={{
                            title: 'Inicio',
                            headerShown: false,
                            tabBarStyle: { display: 'none' },
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="home-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="simulador"
                        options={{
                            title: 'Simulador',
                            headerTitle: 'Simula tu Crédito',
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="calculator-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="solicitud"
                        options={{
                            title: 'Solicitar',
                            headerTitle: 'Solicitar Préstamo',
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="document-text-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="nosotros"
                        options={{
                            title: 'Nosotros',
                            headerTitle: 'Quiénes Somos',
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="people-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="faq"
                        options={{
                            title: 'FAQ',
                            headerTitle: 'Preguntas Frecuentes',
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="help-circle-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="contacto"
                        options={{
                            title: 'Contacto',
                            headerTitle: 'Contáctanos',
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="chatbubble-ellipses-outline" size={size} color={color} />
                            ),
                        }}
                    />
                    {/* Hidden screens - not visible in tab bar */}
                    <Tabs.Screen
                        name="login"
                        options={{ href: null, headerShown: false, tabBarStyle: { display: 'none' } }}
                    />
                    <Tabs.Screen
                        name="dashboard"
                        options={{ href: null, headerShown: false, tabBarStyle: { display: 'none' } }}
                    />
                    <Tabs.Screen
                        name="admin"
                        options={{ href: null, headerShown: false, tabBarStyle: { display: 'none' } }}
                    />
                </Tabs>
                <WhatsAppButton />
            </View>
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0D0D1A',
    },
    whatsappButton: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 100 : 76,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#25D366',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#25D366',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
        zIndex: 999,
    },
});
