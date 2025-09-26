import React, { useState, useEffect, useCallback } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import { Grid, Paper, Typography, TextField, Button, Box, Alert, CircularProgress } from '@mui/material';
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import { motion, AnimatePresence } from 'framer-motion';
import MapResizer from '../components/MapResizer';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png', iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png', shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png' });

const riskColors = { Low: '#4caf50', Moderate: '#ff9800', High: '#f44336' };
const getMarkerIcon = (risk) => {
  const color = riskColors[risk] || '#757575';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" style="filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));"><path fill="${color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`;
  return L.divIcon({ html: svg, className: '', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
};

const LiveMapPage = () => {
  const [wells, setWells] = useState([]);
  const [selectedWell, setSelectedWell] = useState(null);
  const [formState, setFormState] = useState({ arsenic_ugL: '', lead_ugL: '', cadmium_ugL: '' });
  const [alert, setAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchWells = useCallback(() => {
    axios.get('http://127.0.0.1:8000/api/wells').then(response => setWells(response.data)).catch(error => console.error("Error fetching wells:", error));
  }, []);

  useEffect(() => { fetchWells(); }, [fetchWells]);

  const handleWellSelect = (well) => {
    setSelectedWell(well);
    setFormState({ arsenic_ugL: '', lead_ugL: '', cadmium_ugL: '' });
    setAlert(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (/^\d*\.?\d*$/.test(value)) setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedWell) return;
    setIsLoading(true);
    const payload = { well_id: selectedWell.well_id, arsenic_ugL: parseFloat(formState.arsenic_ugL) || 0, lead_ugL: parseFloat(formState.lead_ugL) || 0, cadmium_ugL: parseFloat(formState.cadmium_ugL) || 0 };
    axios.post('http://127.0.0.1:8000/api/samples', payload)
      .then(response => {
        setAlert({ severity: response.data.new_risk === 'High' ? 'error' : 'success', message: `Sample for ${selectedWell.name} submitted! New Risk: ${response.data.new_risk}.` });
        fetchWells();
        setSelectedWell(null);
      })
      .catch(error => setAlert({ severity: 'error', message: error.response?.data?.detail || 'Failed to submit sample.' }))
      .finally(() => { setIsLoading(false); setTimeout(() => setAlert(null), 8000); });
  };

  return (
    <Box sx={{ display: 'flex', flexGrow: 1, p: { xs: 1, sm: 2, md: 3 } }}>
      <Grid container spacing={3} sx={{ flexGrow: 1 }}>
        <Grid item xs={12} md={8} sx={{ display: 'flex' }}>
          <Paper elevation={3} sx={{ flexGrow: 1, width: '100%', borderRadius: 4, overflow: 'hidden' }}>
            <MapContainer center={[12.88, 74.84]} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" attribution='&copy; OpenStreetMap &copy; CARTO' />
              {wells.map(well => (<Marker key={well.well_id} position={[well.lat, well.lon]} icon={getMarkerIcon(well.risk)} eventHandlers={{ click: () => handleWellSelect(well) }}><Popup><b>{well.name}</b><br />Risk: {well.risk}<br/>HMPI: {well.hmpi.toFixed(2)}</Popup></Marker>))}
              <MapResizer />
            </MapContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
          <Paper elevation={3} sx={{ padding: 3, flexGrow: 1, borderRadius: 4 }}>
            <AnimatePresence mode="wait">
              {selectedWell ? (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Typography variant="h5">Add New Sample for:</Typography>
                    <Typography variant="h6" color="primary" gutterBottom>{selectedWell.name}</Typography>
                    <TextField label="Arsenic (µg/L)" name="arsenic_ugL" value={formState.arsenic_ugL} onChange={handleInputChange} fullWidth margin="normal" type="text" inputMode="decimal" required/>
                    <TextField label="Lead (µg/L)" name="lead_ugL" value={formState.lead_ugL} onChange={handleInputChange} fullWidth margin="normal" type="text" inputMode="decimal" required/>
                    <TextField label="Cadmium (µg/L)" name="cadmium_ugL" value={formState.cadmium_ugL} onChange={handleInputChange} fullWidth margin="normal" type="text" inputMode="decimal" required/>
                    <Box sx={{ mt: 'auto' }}>
                      <Button type="submit" variant="contained" color="primary" fullWidth disabled={isLoading} size="large">{isLoading ? <CircularProgress size={24} color="inherit" /> : 'Submit Sample'}</Button>
                      <Button variant="text" fullWidth sx={{ mt: 1 }} onClick={() => setSelectedWell(null)}>Cancel</Button>
                    </Box>
                  </Box>
                </motion.div>
              ) : (
                <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                    <AddLocationAltIcon sx={{ fontSize: 80, color: 'primary.light', mx: 'auto' }}/>
                    <Typography variant="h5" sx={{ mt: 2 }}>Select a Well</Typography>
                    <Typography color="text.secondary">Click any marker on the map to add new sample data.</Typography>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
            {alert && <Alert severity={alert.severity} sx={{ mt: 2, width: '100%' }}>{alert.message}</Alert>}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LiveMapPage;