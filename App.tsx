
import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AppProvider } from './src/context/AppContext';

const App = () => {
    return (
        <SafeAreaProvider>
            <PaperProvider>
                <AppProvider>
                    <AppNavigator />
                </AppProvider>
            </PaperProvider>
        </SafeAreaProvider>
    );
};

export default App;
