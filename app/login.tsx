import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { showAlert } from '../utils/alert';
import { useResponsive } from '../hooks/useResponsive';

type UserRole = 'cliente' | 'admin';

export default function LoginScreen() {
    const router = useRouter();
    const [role, setRole] = useState<UserRole>('cliente');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const { contentStyle } = useResponsive();

    const handleLogin = async () => {
        if (!phone.trim() || !password.trim()) return;

        setIsLoading(true);
        try {
            // Real API call to our Node.js backend
            const response = await api.post('/auth/login', {
                identifier: phone,
                password: password,
            });

            // Save token and user data to context
            await login(response.data.token, response.data.user);

            // Navigate based on role from DB
            if (response.data.user.role === 'ADMIN') {
                router.replace('/admin');
            } else {
                router.replace('/dashboard');
            }
        } catch (error: any) {
            console.error('Login error:', error.response?.data || error.message);
            showAlert(
                'Error de inicio de sesión',
                error.response?.data?.error || 'No se pudo conectar al servidor. Verifica tus credenciales.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={contentStyle}>
                    {/* Logo */}
                    <View style={styles.logoContainer}>
                        <View style={styles.logoIconBox}>
                            <Ionicons name="lock-closed" size={28} color="#9B7FD4" />
                        </View>
                        <Text style={styles.logoText}>
                            <Text style={styles.logoMini}>Mini</Text>
                            {' '}
                            <Text style={styles.logoCash}>Cash</Text>
                        </Text>
                        <Text style={styles.subtitle}>Inicia sesión en tu cuenta</Text>
                    </View>

                    {/* Role Tabs */}
                    <View style={styles.roleTabs}>
                        <TouchableOpacity
                            style={[styles.roleTab, role === 'cliente' && styles.roleTabActive]}
                            onPress={() => setRole('cliente')}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="person-outline" size={18}
                                color={role === 'cliente' ? '#FFFFFF' : 'rgba(255,255,255,0.45)'} />
                            <Text style={[styles.roleTabText, role === 'cliente' && styles.roleTabTextActive]}>
                                Cliente
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.roleTab, role === 'admin' && styles.roleTabActive]}
                            onPress={() => setRole('admin')}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="shield-outline" size={18}
                                color={role === 'admin' ? '#FFFFFF' : 'rgba(255,255,255,0.45)'} />
                            <Text style={[styles.roleTabText, role === 'admin' && styles.roleTabTextActive]}>
                                Administrador
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Form */}
                    <View style={styles.formCard}>
                        <Text style={styles.label}>
                            {role === 'admin' ? 'Usuario' : 'Teléfono o DNI'}
                        </Text>
                        <View style={styles.inputRow}>
                            <Ionicons name={role === 'admin' ? 'person' : 'call'} size={18}
                                color="rgba(155,127,212,0.5)" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                value={phone}
                                onChangeText={setPhone}
                                placeholder={role === 'admin' ? 'admin@minicash.pe' : '922 163 731'}
                                placeholderTextColor="rgba(255,255,255,0.25)"
                                keyboardType={role === 'admin' ? 'email-address' : 'phone-pad'}
                                autoCapitalize="none"
                            />
                        </View>

                        <Text style={styles.label}>Contraseña</Text>
                        <View style={styles.inputRow}>
                            <Ionicons name="lock-closed" size={18}
                                color="rgba(155,127,212,0.5)" style={styles.inputIcon} />
                            <TextInput
                                style={[styles.input, { flex: 1 }]}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••••"
                                placeholderTextColor="rgba(255,255,255,0.25)"
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20}
                                    color="rgba(255,255,255,0.35)" />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.forgotBtn} activeOpacity={0.7}>
                            <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.loginBtn, (!phone.trim() || !password.trim() || isLoading) && styles.loginBtnDisabled]}
                            onPress={handleLogin}
                            activeOpacity={0.85}
                            disabled={!phone.trim() || !password.trim() || isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#09090F" />
                            ) : (
                                <Text style={styles.loginBtnText}>Iniciar sesión</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Register CTA */}
                    {role === 'cliente' && (
                        <View style={styles.registerRow}>
                            <Text style={styles.registerText}>¿No tienes cuenta? </Text>
                            <TouchableOpacity onPress={() => router.push('/solicitud')} activeOpacity={0.7}>
                                <Text style={styles.registerLink}>Solicita tu préstamo</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/')} activeOpacity={0.7}>
                        <Ionicons name="arrow-back" size={16} color="rgba(255,255,255,0.45)" />
                        <Text style={styles.backText}>Volver al inicio</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D1A' },
    scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 },
    logoContainer: { alignItems: 'center', marginBottom: 36 },
    logoIconBox: {
        width: 64, height: 64, borderRadius: 20,
        backgroundColor: 'rgba(107,78,174,0.12)',
        justifyContent: 'center', alignItems: 'center', marginBottom: 16,
    },
    logoText: { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },
    logoMini: { color: '#9B7FD4' },
    logoCash: { color: '#FFFFFF' },
    subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.65)', marginTop: 8 },
    roleTabs: {
        flexDirection: 'row', gap: 8, marginBottom: 24,
    },
    roleTab: {
        flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 8, paddingVertical: 14, borderRadius: 12,
        backgroundColor: 'rgba(155,127,212,0.06)',
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    roleTabActive: {
        backgroundColor: 'rgba(107,78,174,0.2)', borderColor: '#6B4EAE',
    },
    roleTabText: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
    roleTabTextActive: { color: '#FFFFFF' },
    formCard: {
        backgroundColor: '#1C1C32', borderRadius: 20, padding: 24,
        borderWidth: 1, borderColor: 'rgba(155,127,212,0.18)',
    },
    label: {
        fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.7)',
        marginBottom: 8, marginTop: 16,
    },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: 'rgba(155,127,212,0.06)', borderRadius: 14,
        borderWidth: 1.5, borderColor: 'rgba(155,127,212,0.1)',
    },
    inputIcon: { paddingLeft: 16 },
    input: {
        flex: 1, paddingVertical: 16, paddingHorizontal: 12,
        fontSize: 15, color: '#FFFFFF',
    },
    eyeBtn: { paddingRight: 16 },
    forgotBtn: { alignSelf: 'flex-end', marginTop: 12, marginBottom: 4 },
    forgotText: { fontSize: 13, color: '#9B7FD4', fontWeight: '500' },
    loginBtn: {
        backgroundColor: '#FFFFFF', paddingVertical: 18, borderRadius: 14,
        alignItems: 'center', marginTop: 20,
    },
    loginBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.15)' },
    loginBtnText: { fontSize: 16, fontWeight: '700', color: '#09090F' },
    registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
    registerText: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
    registerLink: { fontSize: 14, color: '#9B7FD4', fontWeight: '600' },
    backBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 6, marginTop: 24,
    },
    backText: { fontSize: 14, color: 'rgba(255,255,255,0.45)' },
});
