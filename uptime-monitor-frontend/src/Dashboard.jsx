// uptime-monitor-frontend/src/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './firebaseConfig';
import { signOut } from 'firebase/auth';

// MUI Components
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import LinearProgress from '@mui/material/LinearProgress';

// Mock Data for Monitors (replace with actual data fetching later)
const mockMonitors = [
  { id: '1', name: 'Main Website', url: 'https://www.example.com', status: 'up', lastChecked: new Date(), uptime: '99.9%' },
  { id: '2', name: 'API Service', url: 'https://api.example.com', status: 'down', lastChecked: new Date(Date.now() - 300000), uptime: '95.2%' }, // 5 mins ago
  { id: '3', name: 'Database', url: 'tcp://db.example.com:5432', status: 'pending', lastChecked: null, uptime: 'N/A' },
  { id: '4', name: 'Blog', url: 'https://blog.example.com', status: 'up', lastChecked: new Date(Date.now() - 60000), uptime: '99.8%' }, // 1 min ago
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser; // Get current user info

  useEffect(() => {
    // Simulate data fetching
    const fetchMonitors = setTimeout(() => {
      setMonitors(mockMonitors);
      setLoading(false);
    }, 1500); // Simulate a network delay

    return () => clearTimeout(fetchMonitors);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/signin'); // Redirect to sign-in page after logout
    } catch (error) {
      console.error("Error logging out:", error.message);
      // Optionally show an error message to the user
    }
  };

  const getStatusChip = (status) => {
    switch (status) {
      case 'up':
        return <Chip label="Up" color="success" icon={<CheckCircleIcon />} size="small" />;
      case 'down':
        return <Chip label="Down" color="error" icon={<ErrorIcon />} size="small" />;
      case 'pending':
        return <Chip label="Pending" color="info" icon={<HourglassEmptyIcon />} size="small" />;
      default:
        return <Chip label="Unknown" size="small" />;
    }
  };

  const totalMonitors = monitors.length;
  const monitorsUp = monitors.filter(m => m.status === 'up').length;
  const monitorsDown = monitors.filter(m => m.status === 'down').length;

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Uptime Dashboard
          </Typography>
          {user && (
            <Typography variant="body1" sx={{ mr: 2 }}>
              Welcome, {user.email}
            </Typography>
          )}
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          {/* Overview Cards */}
          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Total Monitors
                </Typography>
                <Typography variant="h5" component="div">
                  {loading ? <LinearProgress sx={{ width: '50px' }} /> : totalMonitors}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Monitors Up
                </Typography>
                <Typography variant="h5" component="div" color="success.main">
                  {loading ? <LinearProgress sx={{ width: '50px' }} /> : monitorsUp}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card variant="outlined">
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Monitors Down
                </Typography>
                <Typography variant="h5" component="div" color="error.main">
                  {loading ? <LinearProgress sx={{ width: '50px' }} /> : monitorsDown}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Add New Monitor Button */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => console.log("Navigate to Add Monitor Page")}
            >
              Add New Monitor
            </Button>
          </Grid>

          {/* Monitor List */}
          <Grid item xs={12}>
            <Typography variant="h5" sx={{ mt: 2, mb: 2 }}>
              Your Monitors
            </Typography>
            {loading ? (
              <Box sx={{ width: '100%' }}>
                <LinearProgress />
                <Typography variant="body2" sx={{ mt: 1 }}>Loading monitors...</Typography>
              </Box>
            ) : (
              <Grid container spacing={2}>
                {monitors.length === 0 ? (
                  <Grid item xs={12}>
                    <Typography variant="body1">No monitors configured yet. Add your first one!</Typography>
                  </Grid>
                ) : (
                  monitors.map((monitor) => (
                    <Grid item xs={12} sm={6} md={4} key={monitor.id}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography variant="h6" component="div">
                            {monitor.name} {getStatusChip(monitor.status)}
                          </Typography>
                          <Typography color="text.secondary" sx={{ mb: 1.5 }}>
                            {monitor.url}
                          </Typography>
                          <Stack direction="column" spacing={0.5} sx={{ fontSize: '0.875rem' }}>
                            <Typography variant="body2">
                              Last Checked: {monitor.lastChecked ? monitor.lastChecked.toLocaleString() : 'N/A'}
                            </Typography>
                            <Typography variant="body2">
                              Uptime (30d): {monitor.uptime}
                            </Typography>
                            {/* Add actions like Edit/View Details/Delete */}
                            <Button size="small" sx={{ mt: 1 }} onClick={() => console.log('View details for', monitor.name)}>
                              View Details
                            </Button>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                )}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}