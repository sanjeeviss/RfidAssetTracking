import React, { useState } from 'react';
import {
  Box, Card, Checkbox, FormControlLabel, Grid,
  Typography, Button, RadioGroup, Radio, FormLabel, TextField,
  TableContainer, Table, TableHead, TableRow, TableCell, TableBody,
  CircularProgress
} from '@mui/material';
import axios from 'axios';
import { exportToPDF } from './pdfexport';
import '../App.css'; 

const reportOptions = [
  { label: "Asset Movement", value: "asset-movement" },
  { label: "Daily Summary", value: "daily-summary" },
  { label: "Exit", value: "exit" },
  { label: "Mispunch", value: "mispunch" },
  { label: "Reader", value: "reader-master" },
  { label: "Active Reader", value: "act-reader" },
  { label: "Device Assigned", value: "device-assignments" }
];

export default function Reports() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const [selectedReport, setSelectedReport] = useState('');
  const [period, setPeriod] = useState('daily');
  const [weekDate, setWeekDate] = useState(() => {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(now.setDate(diff)).toISOString().slice(0, 10);
  });
  const [monthFrom, setMonthFrom] = useState(() => new Date().toISOString().slice(0, 7));
  const [monthTo, setMonthTo] = useState(() => new Date().toISOString().slice(0, 7));
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const todayStr = new Date().toISOString().slice(0, 10);
  const currentMonth = new Date().toISOString().slice(0, 7);

  const handleCheckboxChange = (value) => {
    setSelectedReport(selectedReport === value ? '' : value);
    setReportData(null);
  };

  const fetchReport = async () => {
    if (!selectedReport) {
      alert("Please select a report type.");
      return;
    }
    setLoading(true);
    try {
      const url = `https://localhost:7050/api/report/${selectedReport}`;
      const params = {};
      if (period === 'weekly') {
        params.period = 'weekly';
        params.date = weekDate;
      } else if (period === 'monthly') {
        params.period = 'monthly';
        params.fromMonth = monthFrom;
        params.toMonth = monthTo;
      } else {
        params.period = 'daily';
      }

      const response = await axios.get(url, { params });
      setReportData(response.data);
    } catch (error) {
      console.error("Error fetching report:", error);
      alert("Failed to fetch report.");
    } finally {
      setLoading(false);
    }
  };

  const getReportTitle = (type) => {
    const titles = {
      "asset-movement": "Asset Movement Report",
      "daily-summary": "Daily Summary Report",
      "exit": "Exit Report",
      "mispunch": "Mispunch Report",
      "reader-master": "Reader Master Report",
      "act-reader": "Active Reader Report",
      "device-assignments": "Device Assignment Report"
    };
    return titles[type] || "Report";
  };

  const getTableStructure = (type) => {
    const structures = {
      "asset-movement": {
        columns: ['Reader', 'AssetTagID', 'Username', 'Antenna 1', 'Antenna 2', 'Status'],
        rows: reportData?.map(d => [
          d.reader1,
          d.assetTagID,
          d.username,
          d.antenna1 ? new Date(d.antenna1).toLocaleString() : "--",
          d.antenna2 ? new Date(d.antenna2).toLocaleString() : "--",
          d.status
        ])
      },
      "daily-summary": {
        columns: ["Date", 'Reader', "Entry", "Exit", "Mispunch"],
        rows: reportData?.map(d => [
          new Date(d.date).toLocaleDateString(),
          d.reader1,
          d.entry,
          d.exit,
          d.mispunch
        ])
      },
      "mispunch": {
        columns: ["Reader", "AssetTagID", "Username", "Antenna1", "Antenna2", "Status"],
        rows: Array.isArray(reportData) ? reportData.map(d => [
          d.reader1 || "--",
          d.assetTagID || "--",
          d.username || "--",
          d.antenna1 ? new Date(d.antenna1).toLocaleString() : "--",
          d.antenna2 ? new Date(d.antenna2).toLocaleString() : "--",
          d.status || "--"
        ]) : []
      },
      "exit": {
        columns: ["Reader", "AssetTagID", "Username", "Antenna1", "Antenna2", "Status"],
        rows: Array.isArray(reportData) ? reportData.map(d => [
          d.reader1 || "--",
          d.assetTagID || "--",
          d.username || "--",
          d.antenna1 ? new Date(d.antenna1).toLocaleString() : "--",
          d.antenna2 ? new Date(d.antenna2).toLocaleString() : "--",
          d.status || "--"
        ]) : []
      },
      "reader-master": {
        columns: ["Reader ID", "IP Address", "Port"],
        rows: reportData?.map(d => [d.readerid, d.readerIp, d.portNO])
      },
      "act-reader": {
        columns: ["Reader ID", "IP Address", "Port", "Status"],
        rows: reportData?.map(d => [d.readerId, d.ipAddress, d.port, d.status])
      },
      "device-assignments": {
        columns: ["Brand", "ModelNo", "Serial.No", "Tag", "Username", "Email", "Assigned"],
        rows: reportData?.map(d => [
          d.brand,
          d.modelNo,
          d.serialNo,
          d.rfidTag,
          d.username,
          d.email,
          d.assignedAt ? new Date(d.assignedAt).toLocaleDateString() : "--"
        ])
      }
    };
    return structures[type] || { columns: [], rows: [] };
  };

  const { columns, rows } = getTableStructure(selectedReport);

  return (
    <Grid container sx={{ marginTop: 6, padding: 3 }}>
      <Grid item xs={12}>
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Reports Dashboard
        </Typography>
        <Card sx={{ padding: 3, borderRadius: 2 }}>
          <Grid container spacing={2}>
            {reportOptions.map(option => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={option.value}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectedReport === option.value}
                      onChange={() => handleCheckboxChange(option.value)}
                      color="primary"
                    />
                  }
                  label={option.label}
                />
              </Grid>
            ))}
          </Grid>

          <Box mt={3}>
            <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1 }}>
              Report Period
            </FormLabel>
            <RadioGroup row value={period} onChange={(e) => setPeriod(e.target.value)}>
              <FormControlLabel value="daily" control={<Radio />} label="Daily" />
              <FormControlLabel value="weekly" control={<Radio />} label="Weekly" />
              <FormControlLabel value="monthly" control={<Radio />} label="Monthly" />
            </RadioGroup>
          </Box>

          {period === 'weekly' && (
            <Box mt={2} maxWidth={300}>
              <TextField
                label="Week Start Date (Monday)"
                type="date"
                value={weekDate}
                onChange={(e) => {
                  if (e.target.value <= todayStr) setWeekDate(e.target.value);
                }}
                InputLabelProps={{ shrink: true }}
                inputProps={{ max: todayStr }}
                fullWidth
                variant="outlined"
                size="small"
              />
            </Box>
          )}

          {period === 'monthly' && (
            <Box mt={2} display="flex" gap={2} maxWidth={600}>
              <TextField
                label="From Month"
                type="month"
                value={monthFrom}
                onChange={(e) => {
                  if (e.target.value <= currentMonth) setMonthFrom(e.target.value);
                }}
                InputLabelProps={{ shrink: true }}
                inputProps={{ max: currentMonth }}
                fullWidth
                variant="outlined"
                size="small"
              />
              <TextField
                label="To Month"
                type="month"
                value={monthTo}
                onChange={(e) => {
                  if (e.target.value >= monthFrom && e.target.value <= currentMonth) {
                    setMonthTo(e.target.value);
                  }
                }}
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: monthFrom, max: currentMonth }}
                fullWidth
                variant="outlined"
                size="small"
              />
            </Box>
          )}

          <Box mt={4} display="flex" gap={2} flexWrap="wrap">
            <Button
              variant="contained"
              color="primary"
              onClick={fetchReport}
              disabled={!selectedReport || loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
              sx={{ minWidth: 180 }}
            >
              {loading ? "Generating..." : "Generate Report"}
            </Button>

           <Button
        variant="outlined"
        color="secondary"
        disabled={!reportData || reportData.length === 0}
        onClick={() => exportToPDF(
          getReportTitle(selectedReport), 
          columns, 
          rows
        )}
      >
        Export as PDF
      </Button>
          </Box>

          {reportData && (
            <Box mt={4}>
              <Box textAlign="right" mb={2}>
                <Typography variant="caption" color="text.secondary">
                  Generated: {formattedDate}
                </Typography>
              </Box>
              
              <Typography variant="h5" textAlign="center" fontWeight={600} gutterBottom>
                Bahwan Cyber Tek
              </Typography>
              
              <Typography variant="h6" textAlign="center" mb={3}>
                {getReportTitle(selectedReport)}
              </Typography>

              <TableContainer sx={{ border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell sx={{ fontWeight: 600 }}>S.No</TableCell>
                      {columns.map((col, idx) => (
                        <TableCell key={idx} sx={{ fontWeight: 600 }}>
                          {col}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row, idx) => (
                      <TableRow
                        key={idx}
                        sx={{
                          '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                          '&:last-child td': { borderBottom: 0 }
                        }}
                      >
                        <TableCell>{idx + 1}</TableCell>
                        {row.map((cell, i) => (
                          <TableCell key={i} sx={{ whiteSpace: 'nowrap' }}>
                            {cell}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </Card>
      </Grid>
    </Grid>
  );
}