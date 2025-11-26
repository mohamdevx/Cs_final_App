import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useTheme, ThemeMode } from '../contexts';
import { spacing, radius, typography } from '../theme';

interface ThemeToggleProps {
  compact?: boolean;
}

/**
 * ThemeToggle Component
 * 
 * Allows users to switch between light, dark, and auto theme modes.
 * Auto mode follows the system theme preference.
 */
const ThemeToggle: React.FC<ThemeToggleProps> = ({ compact = false }) => {
  const { theme, themeMode, setThemeMode, isDark } = useTheme();

  const modes: Array<{ key: ThemeMode; label: string; icon: string }> = [
    { key: 'light', label: 'Light', icon: 'sun' },
    { key: 'dark', label: 'Dark', icon: 'moon' },
    { key: 'auto', label: 'Auto', icon: 'smartphone' },
  ];

  const handleModeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  if (compact) {
    return (
      <TouchableOpacity
        style={[
          styles.compactButton,
          {
            backgroundColor: theme.background.card,
            borderColor: theme.border.light,
          },
        ]}
        onPress={() => {
          const nextMode: ThemeMode =
            themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'auto' : 'light';
          setThemeMode(nextMode);
        }}
        activeOpacity={0.7}>
        <Icon
          name={isDark ? 'moon' : 'sun'}
          size={20}
          color={theme.text.primary}
        />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {modes.map(mode => (
        <TouchableOpacity
          key={mode.key}
          style={[
            styles.modeButton,
            {
              backgroundColor:
                themeMode === mode.key
                  ? theme.background.glass
                  : theme.background.card,
              borderColor:
                themeMode === mode.key
                  ? theme.border.medium
                  : theme.border.light,
            },
          ]}
          onPress={() => handleModeChange(mode.key)}
          activeOpacity={0.7}>
          <Icon
            name={mode.icon}
            size={18}
            color={
              themeMode === mode.key
                ? theme.text.primary
                : theme.text.secondary
            }
          />
          <Text
            style={[
              styles.modeText,
              {
                color:
                  themeMode === mode.key
                    ? theme.text.primary
                    : theme.text.secondary,
              },
            ]}>
            {mode.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.sm,
  },
  modeText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
  compactButton: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default React.memo(ThemeToggle);
