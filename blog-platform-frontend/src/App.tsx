import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppStoreProvider } from './app/store';
import router from './app/router';

function App() {
  return (
    <ThemeProvider>
      <AppStoreProvider>
        <RouterProvider router={router} />
      </AppStoreProvider>
    </ThemeProvider>
  );
}

export default App;
