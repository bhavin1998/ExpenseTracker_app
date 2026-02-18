
# Expense Tracker App

A complete, offline-first Expense Tracker mobile application built with React Native and SQLite.

## Features

*   **Offline First**: All data is stored locally on the device using SQLite.
*   **Dashboard**: View today's and monthly totals, and recent transactions.
*   **Add Expense**: Log expenses with amount, category, date, and notes.
*   **Reports**: Visual category-wise breakdown (Pie Chart) of expenses.
*   **History**: Complete list of expenses with Edit/Delete functionality.
*   **Settings**: Toggle Dark Mode, Change Currency, Export Data (CSV/PDF).
*   **Clean UI**: Modern, Material Design-inspired interface.

## Folder Structure

```
ExpenseTracker/
├── src/
│   ├── components/         # Reusable UI components (e.g., AdBanner)
│   ├── context/            # Context API for state management (AppContext)
│   ├── database/           # SQLite database connection and helper methods
│   ├── models/             # TypeScript interfaces and shared constants
│   ├── navigation/         # Navigation setup (Stack + Bottom Tabs)
│   ├── screens/            # Application screens
│   │   ├── AddExpenseScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── ReportsScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── SplashScreen.tsx
│   └── utils/              # Helper functions (formatters, etc.)
├── App.tsx                 # Main Application component
├── index.js                # Entry point
├── package.json            # Dependencies
├── babel.config.js         # Babel configuration
└── metro.config.js         # Metro configuration
```

## Architecture

The app follows a **Service-Oriented / Context-Based Architecture**:

*   **Data Layout**: `src/database/Database.ts` acts as a Singleton Service handling all SQLite interaction. It provides a clean API for CRUD operations.
*   **State Management**: `src/context/AppContext.tsx` uses React Context to manage global state (expenses list, currency, theme). It interacts with the Database service and provides data to Screens.
*   **UI Layer**: Screens consume data from the Context and render UI. `react-native-paper` is used for consistent material design.
*   **Navigation**: `react-navigation` handles routing. A Splash screen leads to a protected Main flow (Tab Navigator).

## Steps to Run Project

Prerequisites: Node.js, JDK 17, Android Studio / Xcode.

1.  **Initialize Project** (Since this code was generated file-by-file):
    Create a new React Native project and replace the `src` folder and config files with the ones provided.
    ```bash
    npx react-native init ExpenseTracker
    ```

2.  **Install Dependencies**:
    ```bash
    npm install @react-navigation/bottom-tabs @react-navigation/native @react-navigation/native-stack \
    date-fns react-native-chart-kit react-native-date-picker react-native-fs react-native-html-to-pdf \
    react-native-paper react-native-safe-area-context react-native-screens react-native-share \
    react-native-sqlite-storage react-native-svg react-native-vector-icons
    ```

3.  **Install CocoaPods (iOS only)**:
    ```bash
    cd ios && pod install && cd ..
    ```

4.  **Run on Android**:
    ```bash
    npx react-native run-android
    ```

5.  **Run on iOS**:
    ```bash
    npx react-native run-ios
    ```

## APK Build Steps (Play Store)

1.  **Generate Signing Key**:
    ```bash
    keytool -genkey -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
    ```
    Place `my-upload-key.keystore` in `android/app`.

2.  **Configure Gradle**:
    Edit `android/gradle.properties`:
    ```
    MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
    MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
    MYAPP_UPLOAD_STORE_PASSWORD=*****
    MYAPP_UPLOAD_KEY_PASSWORD=*****
    ```

    Edit `android/app/build.gradle` signing configs.

3.  **Build Release Bundle (AAB)**:
    ```bash
    cd android
    ./gradlew bundleRelease
    ```
    The AAB file will be at `android/app/build/outputs/bundle/release/app-release.aab`.

## Play Store Metadata

**App Name**: Smart Expense Tracker - Offline
**Short Description**: Track daily expenses, manage budget, and view reports offline.

**Full Description**:
Take control of your finances with Smart Expense Tracker. A simple, secure, and completely offline app to manage your daily spending.

Features:
- 📊 **Insightful Reports**: Visualize your spending habits with category-wise pie charts.
- 📱 **Offline First**: Your data stays on your device. No internet required.
- 📝 **Easy Log**: Add expenses in seconds with categorized entries.
- 📂 **Export Data**: Download your expense history as CSV or PDF.
- 🌙 **Dark Mode**: Comfortable viewing at night.
- 💰 **Multi-Currency**: Support for configurable currency symbols.

Keywords: expense tracker, budget manager, spending tracker, money manager, offline finance, personal finance, bill tracker, daily expenses

## Future Roadmap

1.  **Budget Setting**: Allow users to set monthly budgets per category and get alerts.
2.  **Recurring Expenses**: Auto-add fixed monthly bills (rent, subscription).
3.  **Backup/Restore**: Google Drive / Cloud backup option.
4.  **Multiple Accounts**: Manage cash, bank, and credit card separately.
5.  **Receipt Scanning**: OCR to auto-scan bills.

---
Developed by [DBSofttech](https://dbsofttech.com/)
