import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent, CardActions } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import { motion } from 'framer-motion';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } } };

const HomePage = () => {
  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <Container maxWidth="lg" sx={{pt: 3, pb: 3}}>
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <motion.div variants={itemVariants}><Typography variant="h2" component="h1" gutterBottom sx={{ background: 'linear-gradient(45deg, #0052D4 30%, #FF416C 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Monitor. Predict. Protect.</Typography></motion.div>
          <motion.div variants={itemVariants}><Typography variant="h5" color="text.secondary" paragraph>A predictive intelligence platform for managing groundwater heavy metal contamination.</Typography></motion.div>
        </Box>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}><motion.div variants={itemVariants}><Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}><CardContent sx={{ flexGrow: 1, textAlign: 'center' }}><MapIcon color="primary" sx={{ fontSize: 50, mb: 2 }} /><Typography gutterBottom variant="h5" component="h2">Live Contamination Map</Typography><Typography>View a real-time map of monitored wells with color-coded risk levels based on the HMPI.</Typography></CardContent><CardActions sx={{ justifyContent: 'center', mb: 1 }}><Button variant="contained" size="large" component={RouterLink} to="/map">View Live Map</Button></CardActions></Card></motion.div></Grid>
          <Grid item xs={12} sm={6} md={4}><motion.div variants={itemVariants}><Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}><CardContent sx={{ flexGrow: 1, textAlign: 'center' }}><OnlinePredictionIcon color="primary" sx={{ fontSize: 50, mb: 2 }} /><Typography gutterBottom variant="h5" component="h2">AI-Powered Predictions</Typography><Typography>Leverage our models to forecast future contamination hotspots and take proactive measures.</Typography></CardContent><CardActions sx={{ justifyContent: 'center', mb: 1 }}><Button variant="contained" size="large" component={RouterLink} to="/predictions">Analyze Predictions</Button></CardActions></Card></motion.div></Grid>
          <Grid item xs={12} sm={6} md={4}><motion.div variants={itemVariants}><Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}><CardContent sx={{ flexGrow: 1, textAlign: 'center' }}><AddLocationAltIcon color="primary" sx={{ fontSize: 50, mb: 2 }} /><Typography gutterBottom variant="h5" component="h2">Contribute Data</Typography><Typography>Easily add new sample data from the field to keep the map and predictions up-to-date.</Typography></CardContent><CardActions sx={{ justifyContent: 'center', mb: 1 }}><Button variant="contained" size="large" component={RouterLink} to="/map">Add Data</Button></CardActions></Card></motion.div></Grid>
        </Grid>
      </Container>
    </motion.div>
  );
};
export default HomePage;