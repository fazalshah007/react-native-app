import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import counterSlice  from '@/redux/counterSlice';


// 1. combine root reducers
const rootReducer = combineReducers({
  counter: counterSlice,
  // product: productReducer,
  // cart: cartReducer,
});

// 2. Persist Configuration
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // whitelist: ['cart'], // Sirf cart ko save karne ke liye (optional)
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 3. Store Create Karein
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Redux Persist ke actions ko ignore karne ke liye taake errors na ayein
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
