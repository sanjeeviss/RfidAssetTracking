// src/components/RFIDReaderUI.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Snackbar,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const API_BASE = 'https://localhost:7174/api/RFID'; // Changed from https to http

const RFIDReader = () => {
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState(null);
  const [pollingInterval, setPollingInterval] = useState(3000);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState(null);

  // Check API status on mount
  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const response = await axios.get(`${API_BASE}/status`);
        setApiStatus(response.data);
        console.log('API Status:', response.data);
      } catch (err) {
        console.error('API Status Check Failed:', err);
        setError('Backend API is not reachable');
        setSnackbarOpen(true);
      }
    };
    checkApiStatus();
  }, []);

  const handleToggleConnection = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!connected) {
        if (!ip) {
          throw new Error('IP address is required');
        }
        console.log('Attempting to connect to:', ip);
        const response = await axios.get(`${API_BASE}/start?ip=${ip}`);
        console.log('Connection response:', response.data);
        setConnected(true);
      } else {
        console.log('Attempting to disconnect');
        const response = await axios.get(`${API_BASE}/stop`);
        console.log('Disconnection response:', response.data);
        setConnected(false);
      }
    } catch (error) {
      console.error('Connection Error:', error);
      const errorMsg = error.response?.data || error.message;
      setError(errorMsg);
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    try {
      console.log('Fetching logs...');
      const response = await axios.get(`${API_BASE}/queue`);
      console.log('Raw API Response:', response);
      
      if (!response.data) {
        console.warn('Empty response from API');
        return;
      }

      const formattedLogs = Array.isArray(response.data) 
        ? response.data.map((log, index) => ({
            id: index,
            TagId: log.tagId || 'N/A',
            Antenna1Time: log.antenna1 || 'N/A',
            Antenna2Time: log.antenna2 || 'N/A',
            Status: log.Status || 'N/A',
            Duration: log.Duration || 'N/A'
          }))
        : [];

      console.log('Formatted Logs:', formattedLogs);
      setLogs(formattedLogs);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
      setError(`Log fetch failed: ${error.message}`);
      setSnackbarOpen(true);
    }
  };

  useEffect(() => {
    let interval;
    if (connected) {
      fetchLogs(); // Initial fetch
      interval = setInterval(fetchLogs, pollingInterval);
      console.log('Started polling interval:', pollingInterval);
    } else {
      console.log('Clearing polling interval');
      clearInterval(interval);
    }
    return () => {
      console.log('Cleanup: clearing interval');
      clearInterval(interval);
    };
  }, [connected, pollingInterval]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'TagId', headerName: 'Tag ID', width: 200 },
    { field: 'Antenna1Time', headerName: 'Antenna 1 Time', width: 200 },
    { field: 'Antenna2Time', headerName: 'Antenna 2 Time', width: 200 },
    { field: 'Status', headerName: 'Status', width: 120 },
    { field: 'Duration', headerName: 'Duration', width: 120 },
  ];

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 1200, margin: 'auto' }}>
      <Typography variant="h5" gutterBottom component="div">
        RFID Tag Reader
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
        <TextField
          label="Reader IP"
          variant="outlined"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          disabled={connected}
          size="small"
          sx={{ width: 200 }}
        />
        <Button
          variant="contained"
          onClick={handleToggleConnection}
          disabled={loading || (!connected && !ip)}
          startIcon={loading && <CircularProgress size={20} />}
        >
          {connected ? 'Disconnect' : 'Connect'}
        </Button>
        
        <TextField
          label="Polling Interval (ms)"
          type="number"
          value={pollingInterval}
          onChange={(e) => setPollingInterval(Math.max(1000, parseInt(e.target.value) || 3000))}
          size="small"
          sx={{ width: 180 }}
          inputProps={{ min: 1000 }}
        />
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body1">
          API Status: {apiStatus ? JSON.stringify(apiStatus) : 'Checking...'}
        </Typography>
        <Typography variant="body1">
          Connection: {connected ? `🟢 Connected to ${ip}` : '🔴 Disconnected'}
        </Typography>
      </Box>

      <Box sx={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={logs}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10, 25, 50]}
          getRowId={(row) => row.id}
        />
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="error" onClose={() => setSnackbarOpen(false)}>
          {error}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default RFIDReader;