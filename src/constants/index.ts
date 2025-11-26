// 🎨 UNIVERSITY OFFICIAL BRAND COLORS - Complete shade system
export const COLORS = {
    // Primary (UAF Green) - Complete shade palette
    // UAF Green for brand consistency
    primary: '#1a472a', // DEFAULT - UAF Green
    primary100: '#0a1f0f',
    primary200: '#143e1e',
    primary300: '#1a472a', // Dark UAF green for gradient start
    primary400: '#2a623d', // Medium UAF green
    primary500: '#1a472a', // DEFAULT - UAF Green
    primary600: '#2a623d', // Lighter UAF green
    primary700: '#3a7a4a',
    primary800: '#4a9258',
    primary900: '#d4e6d9',
    primaryDark: '#1a472a', // 300
    primaryLight: '#2a623d', // 600
    primaryGradient: ['#1a472a', '#2a623d', '#3a7a4a'], // UAF green gradient

    lightGray: '#57b2df', // Info 600

    // Info color - Complementary to UAF Green
    info: '#2E9FD7', // Celestial Blue - complements UAF Green
    infoLight: '#5bb3e0',
    infoDark: '#1e7bb3',

    // Secondary (UAF Gold) - Complete shade palette
    secondary: '#d4af37', // DEFAULT - UAF Gold
    secondary100: '#2d2410',
    secondary200: '#5a4820',
    secondary300: '#876c30',
    secondary400: '#b49040',
    secondary500: '#d4af37', // DEFAULT - UAF Gold
    secondary600: '#e6c547',
    secondary700: '#f0d66b',
    secondary800: '#f4e08f',
    secondary900: '#f9eab3',
    secondaryDark: '#876c30', // 300
    secondaryLight: '#e6c547', // 600
    secondaryGradient: ['#d4af37', '#e6c547'], // UAF Gold gradient

    // 🎨 University background colors
    background: '#FFFFFF', // Official white
    backgroundSecondary: '#F8FAFC', // Light gray
    surface: '#FFFFFF', // White
    surfaceElevated: '#FFFFFF',
    surfaceHover: '#F8FAFC', // Light gray for hover states

    // 🎨 University text colors with better hierarchy
    text: '#343435', // Dark - Official dark text (exact)
    textSecondary: '#1a472a', // UAF Green for secondary text (changed from zinc)
    textTertiary: '#2a623d', // UAF Green Light for tertiary text (changed from zinc)
    textLight: '#1a472a', // UAF Green for placeholder text (changed from zinc)
    textInverse: '#FFFFFF', // White for inverse text

    // 🎨 University accent colors (UAF Gold) - Complete shade palette
    accent: '#d4af37', // DEFAULT - UAF Gold
    accent100: '#2d2410',
    accent200: '#5a4820',
    accent300: '#876c30',
    accent400: '#b49040',
    accent500: '#d4af37', // DEFAULT - UAF Gold
    accent600: '#e6c547',
    accent700: '#f0d66b',
    accent800: '#f4e08f',
    accent900: '#f9eab3',
    accentLight: '#e6c547', // 600

    // 🎨 University status colors
    error: '#DC2626', // Red for errors
    errorLight: '#FEE2E2',
    warning: '#F59E0B', // Professional amber for warnings (better contrast)
    warningLight: '#FEF3C7', // Light amber background
    success: '#10B981', // Professional emerald for success (better contrast)
    successLight: '#D1FAE5', // Light emerald background

    // 🎨 Info (Celestial Blue) - Complete shade palette
    info100: '#08202c',
    info200: '#114057',
    info300: '#196083',
    info400: '#2180af',
    info500: '#2e9fd7', // DEFAULT
    info600: '#57b2df',
    info700: '#81c5e7',
    info800: '#abd8ef',
    info900: '#d5ecf7',

    // 🎨 University UI colors
    border: '#1a472a', // UAF Green for borders - professional and branded
    borderLight: '#2a623d', // Lighter UAF Green for light borders
    divider: '#1a472a', // UAF Green for dividers
    overlay: 'rgba(46, 159, 215, 0.6)', // Info overlay
    backdrop: 'rgba(46, 159, 215, 0.4)', // Info backdrop

    // 🎨 Dark (Jet) - Complete shade palette
    dark100: '#0b0b0b',
    dark200: '#151516',
    dark300: '#202020',
    dark400: '#2a2a2b',
    dark500: '#343435', // DEFAULT
    dark600: '#5d5d5f',
    dark700: '#858587',
    dark800: '#aeaeaf',
    dark900: '#d6d6d7',

    // 🎨 University gradients
    gradientPrimary: ['#3E3D82', '#2E9FD7'], // Primary to Info gradient
    gradientSecondary: ['#2E9FD7', '#3E3D82'], // Info to Primary
    gradientAccent: ['#FBE068', '#C2975D'], // Accent to Secondary
    gradientNeutral: ['#F8FAFC', '#FFFFFF'], // Light gray to white
    gradientDark: ['#343435', '#3E3D82'], // Dark to Primary

    // 🌙 University dark theme colors
    darkBackground: '#343435', // Dark 500
    darkSurface: '#3E3D82', // Primary 500
    darkSurfaceElevated: '#5251ac', // Primary 600
    darkPrimary: '#2E9FD7', // Info 500
    darkText: '#FFFFFF', // White
    darkTextSecondary: '#57b2df', // Info 600
    darkTextTertiary: '#fce788', // Accent 600
    darkBorder: '#57b2df', // Info 600
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const SIZES = {
    base: 8,
    small: 12,
    font: 14,
    medium: 16,
    large: 18,
    extraLarge: 24,
    padding: 10,
    radius: 12,
    // Additional spacing values
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

// Clean, organized font system
export const FONTS = {
    // Outfit font family (primary)
    thin: 'Outfit-Thin',
    extraLight: 'Outfit-ExtraLight',
    light: 'Outfit-Light',
    regular: 'Outfit-Regular',
    medium: 'Outfit-Medium',
    semiBold: 'Outfit-SemiBold',
    bold: 'Outfit-Bold',
    extraBold: 'Outfit-ExtraBold',
    black: 'Outfit-Black',

    // Inter font family (secondary)
    interThin: 'Inter-Thin',
    interExtraLight: 'Inter-ExtraLight',
    interLight: 'Inter-Light',
    interRegular: 'Inter-Regular',
    interMedium: 'Inter-Medium',
    interSemiBold: 'Inter-SemiBold',
    interBold: 'Inter-Bold',
    interExtraBold: 'Inter-ExtraBold',
    interBlack: 'Inter-Black',
    interExtraBlack: 'Inter-ExtraBlack',

    // Inter italic variants
    interLightItalic: 'Inter-LightItalic',
    interRegularItalic: 'Inter-RegularItalic',
    interMediumItalic: 'Inter-MediumItalic',
    interSemiBoldItalic: 'Inter-SemiBoldItalic',
    interBoldItalic: 'Inter-BoldItalic',
    interExtraBoldItalic: 'Inter-ExtraBoldItalic',
    interBlackItalic: 'Inter-BlackItalic',
    interExtraBlackItalic: 'Inter-ExtraBlackItalic',
};

export const SHADOWS = {
    // 🎨 PREMIUM SHADOWS - More sophisticated shadow system
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    xs: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    sm: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    light: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    medium: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 6,
    },
    large: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 10,
    },
    xl: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 14,
    },
    // 🎨 Premium card shadows
    card: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    cardHover: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 8,
    },
    // 🎨 Floating element shadows
    floating: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 12,
    },
};

// Professional mobile app styling - Facebook/Instagram style
export const STATUS_BAR = {
    // Status bar should be transparent with content behind it
    translucent: true,
    // Content starts below status bar but background extends behind
    contentInsetTop: 0,
    // Status bar text color based on theme
    light: 'dark-content',
    dark: 'light-content',
};

// Professional screen styling - Facebook/Instagram style
export const SCREEN_STYLES = {
    // Full screen with status bar background extending behind status bar
    fullScreen: {
        flex: 1,
    },
    // Safe area with proper status bar handling
    safeArea: {
        flex: 1,
        // SafeAreaView will automatically handle the status bar area
        // Content will start below status bar but background extends behind
    },
    // Content container
    content: {
        flex: 1,
    },
};

export const ANNOUNCEMENT_CATEGORIES = [
    { label: 'General', value: 'general', color: COLORS.info },
    { label: 'Academic', value: 'academic', color: COLORS.primary }, // Purple
    { label: 'Event', value: 'event', color: COLORS.secondary }, // Green
    { label: 'Deadline', value: 'deadline', color: COLORS.warning },
    { label: 'Reminder', value: 'reminder', color: COLORS.success },
];

export const PRIORITY_LEVELS = [
    { label: 'Low', value: 'low', color: COLORS.success },
    { label: 'Medium', value: 'medium', color: COLORS.warning },
    { label: 'High', value: 'high', color: COLORS.error },
];

// 🎨 PREMIUM ANIMATION CONSTANTS
export const ANIMATIONS = {
    // Timing functions for smooth, premium feel
    timing: {
        fast: 200,
        normal: 300,
        slow: 500,
        slower: 800,
    },
    // Easing curves for natural motion
    easing: {
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out',
        spring: 'spring',
    },
    // Scale values for micro-interactions
    scale: {
        press: 0.95,
        hover: 1.02,
        focus: 1.05,
    },
    // Opacity values for smooth transitions
    opacity: {
        disabled: 0.5,
        hover: 0.8,
        focus: 0.9,
        active: 1,
    },
};

// 🎨 PREMIUM BORDER RADIUS SYSTEM
export const RADIUS = {
    none: 0,
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 20,
    xxxl: 24,
    full: 9999,
    // Semantic radius values
    button: 12,
    card: 16,
    input: 12,
    badge: 20,
    avatar: 50,
};

// 🎨 PREMIUM SPACING SYSTEM (Enhanced)
export const SPACING_ENHANCED = {
    ...SPACING,
    // Additional semantic spacing
    section: 32,
    component: 24,
    element: 16,
    text: 8,
    // Micro spacing for fine-tuning
    micro: 2,
    nano: 1,
};
