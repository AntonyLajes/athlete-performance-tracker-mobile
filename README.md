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

## 🚀 Complete Local Installation Guide for Beginners

### 📋 Prerequisites (What you need to install first)

#### **1. Node.js (Required)**

- **Visit:** https://nodejs.org/
- **Download:** The **LTS version** (recommended)
- **Install:** Follow the on-screen instructions
- **Verify:** Open terminal and type `node --version`
- **Should show:** Something like `v18.17.0` or higher

#### **2. Git (Required)**

- **Visit:** https://git-scm.com/
- **Download:** Version for your operating system
- **Install:** Follow the on-screen instructions
- **Verify:** Open terminal and type `git --version`
- **Should show:** Something like `git version 2.40.0` or higher

#### **3. Expo CLI (Required)**

- **Open terminal**
- **Type:** `npm install -g @expo/cli`
- **Wait:** For installation to complete
- **Verify:** Type `expo --version`
- **Should show:** Something like `@expo/cli 0.20.0` or higher

### 📱 For Mobile Testing (Recommended)

#### **Android:**

- **Download:** "Expo Go" from Google Play Store
- **Install:** The app on your phone

#### **iOS:**

- **Download:** "Expo Go" from App Store
- **Install:** The app on your phone

### 🛠️ Project Setup (Step by Step)

#### **Step 1: Download the Project**

```bash
# 1. Open terminal
# 2. Navigate to folder where you want to save the project
cd ~/Desktop  # or any folder you prefer

# 3. Clone the repository
git clone https://github.com/YOUR_USERNAME/athlete-performance-tracker.git

# 4. Enter the project folder
cd athlete-performance-tracker
```

#### **Step 2: Install Dependencies**

```bash
# Install all necessary libraries
npm install

# Wait for installation to complete (may take a few minutes)
# You'll see something like: "added 1234 packages"
```

#### **Step 3: Configure Environment Variables**

```bash
# Create .env file in project root
touch .env

# Edit the .env file (use any text editor)
# Add this line to the file:
EXPO_PUBLIC_API_URL=http://localhost:8000
```

#### **Step 4: Start the Project**

```bash
# Start the development server
npm start

# Wait for something like:
# "Metro waiting on exp://192.168.1.100:8081"
# "Scan the QR code above with Expo Go (Android) or the Camera app (iOS)"
```

### 📱 How to Test on Mobile

#### **Method 1: QR Code (Easiest)**

1. **Run:** `npm start`
2. **You'll see:** A QR code in the terminal
3. **Open:** Expo Go on your phone
4. **Scan:** The QR code with your camera
5. **Wait:** For the app to load automatically

#### **Method 2: Direct Link**

1. **Copy:** The link that appears in terminal (e.g., `exp://192.168.1.100:8081`)
2. **Paste:** In Expo Go
3. **Wait:** For the app to load

### 🖥️ How to Test on Computer

#### **Web (Browser):**

```bash
# Press 'w' in the terminal where the project is running
# Or visit: http://localhost:8081
```

#### **iOS Simulator (Mac):**

```bash
# Press 'i' in the terminal
# Requires Xcode to be installed
```

#### **Android Emulator:**

```bash
# Press 'a' in the terminal
# Requires Android Studio to be installed
```

### 🔧 Useful Commands

```bash
# See all available commands
npm start

# Clear cache (if you have problems)
npm start -- --clear

# Stop the server
Ctrl + C (in terminal)

# See detailed logs
npm start -- --verbose
```

### ❌ Common Problems and Solutions

#### **Error: "Command not found"**

- **Problem:** Node.js or Git not installed
- **Solution:** Reinstall Node.js and Git
- **Check:** `node --version` and `git --version`

#### **Error: "Module not found"**

- **Problem:** Dependencies not installed
- **Solution:** Run `npm install` again
- **Clean:** `rm -rf node_modules && npm install`

#### **App doesn't load on phone**

- **Problem:** Different networks
- **Solution:** Make sure you're on the same WiFi network
- **Test:** Access the link in your phone's browser

#### **QR Code doesn't work**

- **Problem:** Camera doesn't recognize it
- **Solution:** Use the direct link in Expo Go
- **Alternative:** Type the link manually

#### **Error: "Port already in use"**

- **Problem:** Port 8081 is occupied
- **Solution:** `npx expo start --port 8082`
- **Or:** Kill the process: `lsof -ti:8081 | xargs kill -9`

### 📞 Need Help?

1. **Check if everything is installed:**

   ```bash
   node --version    # Should show v18+
   git --version     # Should show v2+
   expo --version    # Should show @expo/cli
   ```

2. **Restart terminal** after installing Node.js

3. **Run `npm install`** every time you download the project

4. **Use `npm start -- --clear`** if you get any errors

5. **Check connection:** Test if you can access the link in your browser

### 🎯 Final Checklist

- [ ] Node.js installed and working
- [ ] Git installed and working
- [ ] Expo CLI installed and working
- [ ] Project downloaded and in correct folder
- [ ] `npm install` executed successfully
- [ ] `npm start` working without errors
- [ ] Expo Go installed on phone
- [ ] App loading on phone
- [ ] Same WiFi network on computer and phone

**If all items are checked, you're ready to go! 🚀**

### 🆘 If Nothing Works

1. **Restart everything:**

   ```bash
   # Stop the server (Ctrl + C)
   # Close terminal
   # Open a new terminal
   # Run again
   ```

2. **Clean everything:**

   ```bash
   rm -rf node_modules
   npm install
   npm start -- --clear
   ```

3. **Check internet:** Make sure you have stable connection

4. **Test on another device:** Use another phone or computer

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
