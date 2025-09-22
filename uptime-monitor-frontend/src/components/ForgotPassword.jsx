// uptime-monitor-frontend/src/components/ForgotPassword.jsx
// No changes needed here.

import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';

import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebaseConfig';

export default function ForgotPassword({ open, handleClose }) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSeverity, setFeedbackSeverity] = useState('info');

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailError('');
    setFeedbackMessage('');
  };

  const handleSendResetLink = async () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      setFeedbackMessage('');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setFeedbackMessage('A password reset link has been sent to your email.');
      setFeedbackSeverity('success');
      setEmail('');
    } catch (error) {
      console.error("Error sending password reset email:", error.message);
      setFeedbackMessage('Failed to send reset email. Please try again or check your email.');
      setFeedbackSeverity('error');
      if (error.code === 'auth/user-not-found') {
        setFeedbackMessage('No user found with that email address.');
      } else {
        setFeedbackMessage(`Error: ${error.message}`);
      }
    }
  };

  React.useEffect(() => {
    if (open) {
      setEmail('');
      setEmailError('');
      setFeedbackMessage('');
      setFeedbackSeverity('info');
    }
  }, [open]);


  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Reset Password</DialogTitle>
      <DialogContent>
        <DialogContentText>
          To reset your password, please enter your email address here. We will
          send you a link to reset your password.
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          id="email-reset"
          label="Email Address"
          type="email"
          fullWidth
          variant="standard"
          value={email}
          onChange={handleEmailChange}
          error={!!emailError}
          helperText={emailError}
        />
        {feedbackMessage && (
          <Typography
            variant="body2"
            color={feedbackSeverity === 'success' ? 'success.main' : 'error.main'}
            sx={{ mt: 2 }}
          >
            {feedbackMessage}
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSendResetLink}>Send Reset Link</Button>
      </DialogActions>
    </Dialog>
  );
}