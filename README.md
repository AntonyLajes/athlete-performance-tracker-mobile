# 🏃‍♂️ Athlete Performance Tracker

A comprehensive React Native mobile application for tracking athletic performance, workouts, and AI-powered insights. Built with Expo, TypeScript, and modern React patterns.

## ✨ Features

### 🏠 Dashboard

- **Performance Overview**: Visual charts and metrics
- **Recent Workouts**: Quick access to latest activities
- **Active Goals**: Track progress towards fitness objectives
- **Workout Trends**: Analyze performance patterns over time

### 💪 Workouts

- **Create Workouts**: Log detailed workout sessions
- **Sport Selection**: Support for multiple sports (Running, Cycling, Swimming, etc.)
- **Metrics Tracking**: Distance, duration, reps, sets, weight, and more
- **Date & Time**: Precise workout scheduling
- **Notes**: Add personal observations and comments

### 📊 AI Insights

- **Performance Analysis**: AI-generated performance insights
- **Smart Recommendations**: Personalized workout suggestions
- **Recovery Tips**: AI-powered recovery recommendations
- **Goal Progress**: Track advancement towards fitness goals
- **Interactive Cards**: Beautiful, categorized insight displays

### 👤 Profile Management

- **User Profile**: Complete profile information
- **Sport Preferences**: Set primary sport and experience level
- **Account Settings**: Manage personal information
- **Secure Authentication**: Login/logout functionality

## 🛠️ Tech Stack

### Core Technologies

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and toolchain
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based navigation

### UI & Styling

- **Gluestack UI v3** - Modern component library
- **NativeWind** - Tailwind CSS for React Native
- **Lucide React Native** - Beautiful icons
- **React Native Reanimated** - Smooth animations

### State Management & Data

- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Backend Integration

- **Axios** - HTTP client
- **AsyncStorage** - Local data persistence
- **RESTful API** - Backend communication

## 📱 Screenshots

The app features a modern, intuitive interface with:

- Clean dashboard with performance metrics
- Easy workout creation with sport selection
- AI-powered insights with beautiful cards
- Professional profile management
- Smooth navigation between sections

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **iOS Simulator** (for iOS development)
- **Android Studio** (for Android development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd athlete-performance-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platforms**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

### Environment Setup

1. **Backend API**: Ensure your backend API is running and accessible
2. **Environment Variables**: Configure API endpoints in your environment
3. **Device/Simulator**: Use iOS Simulator or Android Emulator for testing

## 📁 Project Structure

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Dashboard
│   │   ├── workouts.tsx   # Workouts list
│   │   ├── insights.tsx   # AI Insights
│   │   └── account.tsx    # User profile
│   └── auth/              # Authentication screens
│       ├── sign-in.tsx    # Login
│       └── sign-up.tsx    # Registration
├── components/            # Reusable components
│   ├── ui/               # UI components (Gluestack)
│   ├── form/             # Form components
│   ├── dashboard/         # Dashboard components
│   ├── workouts/          # Workout-related components
│   ├── insights/          # Insights components
│   └── account/           # Profile components
├── lib/                   # Utilities and services
│   ├── api/              # API services
│   ├── hooks/            # Custom React hooks
│   ├── providers/        # Context providers
│   └── stores/           # Zustand stores
├── contracts/            # TypeScript interfaces
│   ├── entities/         # Data models
│   ├── dto/              # Data transfer objects
│   └── enums/            # Enumerations
└── schemas/              # Zod validation schemas
    ├── auth/             # Authentication schemas
    ├── user/             # User schemas
    └── workout/          # Workout schemas
```

## 🔧 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 🎨 Design System

### Color Palette

- **Primary**: Blue tones for main actions
- **Success**: Green for positive feedback
- **Warning**: Orange for recommendations
- **Error**: Red for errors and deletions
- **Info**: Light blue for information

### Typography

- **Headings**: Bold, clear hierarchy
- **Body**: Readable, comfortable spacing
- **Captions**: Subtle, informative

### Components

- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Consistent sizing and states
- **Forms**: Clear labels and validation
- **Modals**: Smooth animations and overlays

## 🔐 Authentication

The app includes a complete authentication system:

- **Login/Register**: Secure user authentication
- **Token Management**: Automatic token handling
- **Protected Routes**: Secure navigation
- **User State**: Persistent user data

## 📊 Data Management

### State Management

- **Zustand**: Global state for authentication
- **TanStack Query**: Server state caching
- **React Hook Form**: Form state management
- **AsyncStorage**: Local data persistence

### API Integration

- **RESTful API**: Standard HTTP methods
- **Error Handling**: Comprehensive error management
- **Loading States**: User-friendly loading indicators
- **Optimistic Updates**: Smooth user experience

## 🧪 Testing

The project is set up for testing with:

- **TypeScript**: Compile-time error checking
- **ESLint**: Code quality enforcement
- **Prettier**: Code formatting consistency
- **React Native Testing**: Component testing capabilities

## 🚀 Deployment

### Development

- Use Expo Go app for quick testing
- Hot reloading for rapid development
- Cross-platform compatibility

### Production

- Build for app stores
- Optimize bundle size
- Performance monitoring

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Expo Team** - Amazing development platform
- **Gluestack UI** - Beautiful component library
- **React Native Community** - Excellent ecosystem
- **TanStack** - Powerful data fetching
- **Zustand** - Simple state management

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ for athletes and fitness enthusiasts**
