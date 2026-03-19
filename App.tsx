import 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/app/store';
import { Provider } from 'react-redux';
import AppNavigator from '@/navigations/RouteNavigation';

function App() {
  return (
    // 1) gesture handle on main top
    <GestureHandlerRootView style={styles.rootContainer}>
      {/* 2) level redux toolkit provider store  */}
      <Provider store={store}>
        {/* 3. Redux Persist (Wait for data to load) */}
        <PersistGate loading={null} persistor={persistor}>
          {/* 4. Safe Area provider */}
          <SafeAreaProvider style={styles.container} >
          {/* 5. keyboard provider */}
            <KeyboardProvider>
          {/* 6. and last main entry like navigations and layout etc ... */}
              <AppNavigator />
            </KeyboardProvider>
          </SafeAreaProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
});

export default App;
