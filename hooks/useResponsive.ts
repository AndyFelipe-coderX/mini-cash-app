/**
 * Hook responsivo:
 * - Detecta si estamos en web y si la pantalla es grande (desktop/laptop)
 * - Retorna estilos para centrar el contenido y limitar su ancho
 *   de modo que en una laptop no se vea estirado a lo ancho
 * - En web, configura el fondo del body para que coincida con la app
 */
import { useEffect } from 'react';
import { Platform, useWindowDimensions, ViewStyle } from 'react-native';

export function useResponsive() {
    const { width } = useWindowDimensions();

    const isWeb = Platform.OS === 'web';
    const isDesktop = isWeb && width > 768;

    // En web, poner el fondo del <body> del mismo color que la app
    // para eliminar los bordes negros laterales
    useEffect(() => {
        if (isWeb && typeof document !== 'undefined') {
            document.body.style.backgroundColor = '#0D0D1A';
            document.body.style.margin = '0';
            document.body.style.padding = '0';
        }
    }, [isWeb]);

    // En desktop, limitamos el ancho a 480px (tamaño tipo celular)
    // y lo centramos horizontalmente
    const contentStyle: ViewStyle = isDesktop
        ? {
            maxWidth: 480,
            width: '100%' as any,
            alignSelf: 'center',
        }
        : {};

    return { isWeb, isDesktop, width, contentStyle };
}
