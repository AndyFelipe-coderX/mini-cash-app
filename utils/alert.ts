/**
 * Alerta multiplataforma:
 * - En celular: usa la alerta nativa de React Native
 * - En web: usa window.alert() del navegador
 */
import { Platform, Alert as RNAlert } from 'react-native';

export function showAlert(title: string, message?: string) {
    if (Platform.OS === 'web') {
        window.alert(message ? `${title}\n\n${message}` : title);
    } else {
        RNAlert.alert(title, message);
    }
}
