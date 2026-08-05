import { createStore, applyMiddleware } from 'redux';
import { rootReducer } from './reducer';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; 
import { thunk } from 'redux-thunk'; // 1. Import thunk

// 2. Added 'const' keywords to fix implicit globals
const customMiddleware = (store) => (next) => (action) => {
  return next(action);
};

const persistConfig = {
  key: 'root',
  storage: storage.default || storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 3. Add 'thunk' into applyMiddleware
const store = createStore(
  persistedReducer, 
  applyMiddleware(thunk, customMiddleware)
);

const persistor = persistStore(store);

export { store, persistor };