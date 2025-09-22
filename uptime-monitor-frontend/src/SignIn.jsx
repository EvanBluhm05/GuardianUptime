// /uptime-monitor-frontend/src/SignIn.jsx

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card'; // Import MuiCard for styled component
import { styled } from '@mui/material/styles'; // Import styled
import ForgotPassword from './components/ForgotPassword';
import { GoogleIcon, SitemarkIcon } from './components/CustomIcons';

// Import Firebase authentication services
import {
  signInWithEmailAndPassword,
  signInWithPopup
} from 'firebase/auth';
import { auth, googleProvider } from './firebaseConfig'; // Corrected to FirebaseConfig
import { useNavigate, Link as RouterLink } from 'react-router-dom';

// --- Styled Components from SignUp.jsx ---
const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const SignInContainer = styled(Stack)(({ theme }) => ({ // Renamed for clarity in SignIn.jsx
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));
// --- End Styled Components ---


export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [generalError, setGeneralError] = useState('');
  const [openForgotPassword, setOpenForgotPassword] = useState(false);

  const navigate = useNavigate();

  const handleCloseForgotPassword = () => setOpenForgotPassword(false);
  const handleClickOpenForgotPassword = () => setOpenForgotPassword(true);

  const validateInputs = () => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');
    setGeneralError('');

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    }
    if (!password || password.length < 6) {
      setPasswordError('Password must be at least 6 characters long.');
      isValid = false;
    }
    return isValid;
  };

  const handleSignIn = async (event) => {
    event.preventDefault();
    if (validateInputs()) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        console.log('User signed in successfully!');
        navigate('/dashboard');
      } catch (error) {
        console.error("Error signing in:", error.message);
        if (error.code === 'auth/invalid-credential') {
          setGeneralError('Invalid email or password.');
        } else {
          setGeneralError(error.message);
        }
      }
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      console.log('Signed in with Google successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error("Error signing in with Google:", error.message);
      setGeneralError(error.message);
    }
  };

  return (
    <SignInContainer direction="column" justifyContent="space-between"> {/* Use the new SignInContainer */}
      <Card variant="outlined"> {/* Use the styled Card */}
        <SitemarkIcon />
        <Typography component="h1" variant="h4" sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}>
          Sign in
        </Typography>
        <Box component="form" onSubmit={handleSignIn} noValidate sx={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 2 }}>
          <TextField
            error={!!emailError} helperText={emailError} id="email" type="email" label="Email" name="email"
            value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoFocus required fullWidth
          />
          <TextField
            error={!!passwordError} helperText={passwordError} name="password" label="Password" type="password" id="password"
            value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required fullWidth
          />
          {generalError && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {generalError}
            </Typography>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <FormControlLabel control={<Checkbox value="remember" color="primary" />} label="Remember me" />
            <Link component="button" type="button" onClick={handleClickOpenForgotPassword} variant="body2">
              Forgot password?
            </Link>
          </Box>
          <Button type="submit" fullWidth variant="contained">
            Sign in
          </Button>
        </Box>
        <Divider>or</Divider>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button fullWidth variant="outlined" startIcon={<GoogleIcon />} onClick={handleGoogleSignIn}>
            Sign in with Google
          </Button>
          <Typography sx={{ textAlign: 'center' }}>
            Don&apos;t have an account?{' '}
            <Link component={RouterLink} to="/signup" variant="body2">
              Sign up
            </Link>
          </Typography>
        </Box>
      </Card>
      <ForgotPassword open={openForgotPassword} handleClose={handleCloseForgotPassword} />
    </SignInContainer>
  );
}