export const Colors = {
    // Morado minimalista
    primary: '#6B4EAE',
    primaryDark: '#4A2D7A',
    primaryLight: '#9B7FD4',
    primaryUltraLight: '#F0EBF8',

    // Fondos
    background: '#FAFAFE',
    surface: '#FFFFFF',
    surfaceElevated: '#F5F3FA',

    // Texto
    textPrimary: '#1A1025',
    textSecondary: '#5A5067',
    textMuted: '#8E849A',
    textOnPrimary: '#FFFFFF',

    // Acentos
    accent: '#D4A843',
    accentLight: '#F5EDD8',
    success: '#34C759',
    error: '#E53935',
    warning: '#FF9800',

    // Bordes y sombras
    border: '#E8E4EF',
    borderLight: '#F0ECF5',
    shadow: 'rgba(107, 78, 174, 0.08)',
    shadowDark: 'rgba(26, 16, 37, 0.12)',

    // WhatsApp
    whatsapp: '#25D366',
};

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

export const FontSize = {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 22,
    xxl: 28,
    xxxl: 36,
    hero: 44,
};

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
};

export const Shadows = {
    small: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 2,
    },
    medium: {
        shadowColor: Colors.shadowDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 16,
        elevation: 4,
    },
    large: {
        shadowColor: Colors.shadowDark,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 24,
        elevation: 8,
    },
};
