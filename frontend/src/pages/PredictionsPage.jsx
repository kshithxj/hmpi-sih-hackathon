import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, FormControl, InputLabel, Select, MenuItem, Paper, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PredictionsPage = () => {
  const [wells, setWells] = useState([]);
  const [selectedWellId, setSelectedWellId] = useState('');
  const [history, setHistory] = useState([]);
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/wells').then(response => setWells(response.data)).catch(error => console.error("Error fetching wells:", error));
  }, []);

  useEffect(() => {
    if (selectedWellId) {
      axios.get(`http://127.0.0.1:8000/api/wells/${selectedWellId}`)
        .then(response => {
          setHistory(response.data);
          if (response.data.length > 1) {
            const latestValue = response.data[response.data.length - 1].arsenic_ugL;
            const secondLatestValue = response.data[response.data.length - 2].arsenic_ugL;
            const trend = latestValue - secondLatestValue;
            setPrediction(latestValue + trend);
          } else { setPrediction(response.data.length > 0 ? response.data[0].arsenic_ugL : null); }
        });
    } else { setHistory([]); setPrediction(null); }
  }, [selectedWellId]);

  const chartData = {
    labels: history.map(d => d.timestamp),
    datasets: [
      { label: 'Historical Arsenic (µg/L)', data: history.map(d => d.arsenic_ugL), borderColor: 'rgb(54, 162, 235)', backgroundColor: 'rgba(54, 162, 235, 0.5)' },
      { label: 'Predicted Arsenic (µg/L)', data: [...history.map(() => null), prediction], borderColor: 'rgb(255, 99, 132)', backgroundColor: 'rgba(255, 99, 132, 0.5)', pointRadius: 10, pointHoverRadius: 15 },
    ],
  };

  return (
    <Container maxWidth="lg" sx={{pt: 3, pb: 3}}>
      <Typography variant="h4" gutterBottom>Contamination Predictions</Typography>
      <Paper elevation={3} sx={{ padding: 2, marginBottom: 4 }}>
        <FormControl fullWidth>
          <InputLabel id="well-select-label">Select a Well to Analyze</InputLabel>
          <Select labelId="well-select-label" value={selectedWellId} label="Select a Well to Analyze" onChange={(e) => setSelectedWellId(e.target.value)}>
            {wells.map((well) => (<MenuItem key={well.well_id} value={well.well_id}>{well.name}</MenuItem>))}
          </Select>
        </FormControl>
      </Paper>
      {selectedWellId && (
        <Grid container spacing={3}>
            <Grid item xs={12} md={8}><Paper elevation={3} sx={{ padding: 2 }}><Typography variant="h6">Arsenic Concentration Trend & Prediction</Typography><Line data={chartData} /></Paper></Grid>
            <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h6" color="text.secondary" gutterBottom>Prediction Summary</Typography><Typography variant="h4" component="div">{prediction !== null ? `${prediction.toFixed(2)} µg/L` : 'N/A'}</Typography><Typography sx={{ mb: 1.5 }} color="text.secondary">Predicted Arsenic in next cycle</Typography><Typography variant="body2">This prediction is based on a simple linear trend from the last two data points.</Typography></CardContent></Card></Grid>
        </Grid>
      )}
    </Container>
  );
};
export default PredictionsPage;