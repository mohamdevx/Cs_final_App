# Welcome Screen

## Overview
Modern, minimalistic Welcome Screen for the University of Agriculture Faisalabad mobile application featuring a professional design with smooth gradients and clean UI elements.

## Design Features

### Visual Elements
- **Background**: Deep green gradient (#0B3D2E → #0F5132 → #1A6B4A) with subtle decorative circles
- **Logo**: UAF official logo in a glassmorphic card with elevation and borders
- **Typography**: System fonts with proper hierarchy and spacing
- **Color Scheme**: Professional green theme matching UAF branding

### Components

#### 1. Logo Section
- 200x200 rounded card with glassmorphic effect
- Soft shadows and border for depth
- Contains official UAF logo

#### 2. Title Section
- University name in clean sans-serif
- PARS location badge with pin icon
- Proper letter spacing and line height

#### 3. Department Card
- Interactive selectable card
- Code icon (`</>`) for Computer Science
- Semi-transparent background with borders
- Subtle elevation shadows

#### 4. CTA Buttons
- **Primary Button**: White gradient with "Get Started →"
- **Secondary Button**: Transparent with "Sign In" text
- Proper touch feedback with opacity changes

### Styling Details
- Border Radius: 20-32px for soft corners
- Shadows: Ambient shadows for depth perception
- Spacing: Consistent 24px horizontal padding
- Typography: Professional weight hierarchy (400-700)

## Dependencies
- `react-native-linear-gradient`: For gradient backgrounds
- `react-native-safe-area-context`: For safe area handling

## Usage
```tsx
import WelcomeScreen from './screens/Welcome';

<WelcomeScreen navigation={navigationObject} />
```

## Navigation Props
The screen expects a navigation prop for routing to:
- SignUp screen (Get Started button)
- SignIn screen (Sign In link)
