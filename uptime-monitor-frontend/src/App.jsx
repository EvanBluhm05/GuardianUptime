import React, { useEffect, useState } from 'react';
// Remove 'import theme from './theme';' if AppTheme manages the theme directly
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './SignIn';
import SignUp from './SignUp';
import Dashboard from './Dashboard'; // Import the new Dashboard component
import { auth } from './firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import ColorModeSelect from './theme/ColorModeSelect';
import AppTheme from './theme/AppTheme';

// (No changes to PrivateRoute or HomeRedirect components)
// A simple PrivateRoute component to protect routes
function PrivateRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return user ? children : <Navigate to="/signin" />;
}


function App() {
  return (
    <AppTheme>
      <CssBaseline enableColorScheme />
      <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
      <Router>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={
            <Navigate to="/signin" />
          } />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard /> {/* Render the new Dashboard component */}
              </PrivateRoute>
            }
          />
          {/* Default route to redirect based on auth status */}
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </Router>
    </AppTheme>
  );
}

// Component to handle redirection from the root path
function HomeRedirect() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return user ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />;
}

export default App;