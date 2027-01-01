import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import { AuthProvider } from './context/AuthContext.jsx'
import { store, persistor } from './redux/store.js'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </PersistGate>
    </Provider>
  </StrictMode>,
)

// already using AuthProvider, we'll keep it and 
// add Redux Provider and PersistGate around our app.
/*
- Provider makes Redux available throughout the application.
- PersistGate waits for the cart to load from LocalStorage.
- AuthProvider makes authentication context available to components.
- App renders your actual application.

*/