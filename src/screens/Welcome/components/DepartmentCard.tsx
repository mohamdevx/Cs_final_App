import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { typography, spacing } from '../../../theme';

const DepartmentCard: React.FC = () => {
  return (
    <View style={styles.wrapper}>
      {/* Outer Glass Container */}
      <TouchableOpacity activeOpacity={0.85} style={styles.outerGlass}>
        
        {/* Inner Glass Layer with Gradient */}
        <LinearGradient
          colors={[
            'rgba(255, 255, 255, 0.15)',
            'rgba(255, 255, 255, 0.08)',
            'rgba(255, 255, 255, 0.05)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.innerGlassGradient}>
          
          <View style={styles.content}>
            {/* Compact Icon Bubble */}
            <View style={styles.iconBubble}>
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.18)', 'rgba(255, 255, 255, 0.10)']}
                style={styles.iconGradient}>
                <Icon name="code" size={16} color="rgba(255,255,255,0.95)" />
              </LinearGradient>
            </View>

            {/* Text Container */}
            <View style={styles.textContainer}>
              <Text style={styles.departmentText}>Computer Science</Text>
              <Text style={styles.departmentText}>Department</Text>
            </View>
          </View>

        </LinearGradient>

        {/* Top Light Highlight */}
        <View style={styles.topHighlight} />

      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },

  outerGlass: {
    width: '88%',
    borderRadius: 20,
    
    // Outer glass border
    borderWidth: 0.8,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    
    // Soft shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
    
    overflow: 'hidden',
  },

  innerGlassGradient: {
    paddingVertical: spacing.base + 2,
    paddingHorizontal: spacing.lg,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  iconBubble: {
    width: 38,
    height: 38,
    borderRadius: 11,
    overflow: 'hidden',
    
    // Subtle border
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.20)',
  },

  iconGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textContainer: {
    flex: 1,
    paddingLeft: spacing.xs,
  },

  departmentText: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.95)',
    letterSpacing: 0.2,
    lineHeight: 20,
  },

  // Top light reflection
  topHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
});

export default React.memo(DepartmentCard);
