import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Typography, CircularProgress } from "@mui/material";
import axios from "axios";
import '../App.css'; 
const columns = [
  { field: "assestid", headerName: "ID", width: 90 },
  { field: "assetTagID", headerName: "Tag ID", width: 210 },
  { field: "antenna1", headerName: "Antenna 1", width: 190 },
  { field: "antenna2", headerName: "Antenna 2", width: 190 },
  { field: "reader1", headerName: "Reader", width: 120 },
  { field: "ipaddress", headerName: "IP Address", width: 150 },
  { field: "macaddress", headerName: "MAC", width: 150 },
  { field: "username", headerName: "User Name", width: 150 },
 {
    field: "status",
    headerName: "Status",
    width: 120,
    renderCell: (params) => {
      let color = "";
      switch (params.value) {
        case "Entry":
          color = "#4CAF50"; // Green
          break;
        case "Exit":
          color = "#2196F3"; // Blue
          break;
        case "Mispunch":
          color = "#F44336"; // Red
          break;
        default:
          color = "#000000"; // Black
      }

      return (
        <span style={{ color, fontWeight: "bold" }}>
          {params.value}
        </span>
      );
    },
  },]

const RfidTrackingTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRfidData = async () => {
    try {
      const res = await axios.get("https://localhost:7050/api/Rfid");
      setData(res.data);
    } catch (err) {
      console.error("Error fetching RFID data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRfidData(); // initial fetch
    const interval = setInterval(fetchRfidData, 1000); // 🔄 refresh every 1 second
    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <Box sx={{ height: 500, width: "100%", marginTop:'60px',padding:'10px' }}>
      
 <Typography
                  variant="h5"
                  gutterBottom
                  sx={{ textAlign: 'left', fontWeight: 'bold', color: 'black', lineHeight: '60px' }}
                >        RFID Tracking Records
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
      <DataGrid
  rows={data}
  columns={columns}
  getRowId={(row) => row.assestid}
  pageSize={10}
  rowsPerPageOptions={[10, 25, 50]}
  getRowClassName={(params) =>
    params.indexRelativeToCurrentPage % 2 === 0 ? 'even-row' : 'odd-row'
  }
/>

      )}
    </Box>
  );
};

export default RfidTrackingTable;
