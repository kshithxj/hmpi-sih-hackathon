import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import WaterDropIcon from '@mui/icons-material/WaterDrop';

const Navbar = () => {
  const location = useLocation();
  const getButtonVariant = (path) => (location.pathname === path ? 'outlined' : 'text');
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #e0e0e0' }}>
      <Toolbar>
        <WaterDropIcon color="primary" sx={{ mr: 1.5, fontSize: '2rem' }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>GeoContaminant AI</Typography>
        <Box>
          <Button color="primary" variant={getButtonVariant('/')} component={RouterLink} to="/" sx={{ mx: 1 }}>Home</Button>
          <Button color="primary" variant={getButtonVariant('/map')} component={RouterLink} to="/map" sx={{ mx: 1 }}>Live Map & Data Entry</Button>
          <Button color="primary" variant={getButtonVariant('/predictions')} component={RouterLink} to="/predictions" sx={{ mx: 1 }}>AI Predictions</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
export default Navbar;