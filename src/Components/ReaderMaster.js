import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  IconButton,
  Button,
  Box,
  Paper,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DoneOutlineIcon from "@mui/icons-material/DoneOutline";
import axios from "axios";

const ReaderMasterForm = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔄 Fetch all ReaderMasters
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://localhost:7050/api/ReaderMaster");
      setRows(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ➕ Add a new row
  const handleAddRow = () => {
    const newRow = {
      sno: Date.now(), // temp unique key for local usage
      readerid: 0,
      readerIp: "",
      portNO: 0,
      isactive: 0,
      isNew: true,
    };
    setRows((prev) => [...prev, newRow]);
  };

  // ✅ Save new rows to backend
  const handleSaveAll = async () => {
    try {
      const newRows = rows.filter((row) => row.isNew);
      for (let row of newRows) {
        const { isNew, sno, ...postData } = row;
        await axios.post("https://localhost:7050/api/ReaderMaster", postData);
      }
      fetchData();
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  // 🔄 Update a row
  const handleUpdate = async (row) => {
    try {
      await axios.put(`https://localhost:7050/api/ReaderMaster/${row.sno}`, row);
      fetchData();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  // ❌ Delete a row
  const handleDelete = async (sno) => {
    try {
      await axios.delete(`https://localhost:7050/api/ReaderMaster/${sno}`);
      fetchData();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // 🔧 Local row edit
  const handleRowEdit = (updatedRow) => {
    setRows((prev) =>
      prev.map((row) => (row.sno === updatedRow.sno ? updatedRow : row))
    );
  };

  // 📊 Columns
  const columns = [
   
    { field: "readerid", headerName: "Reader ID", width: 120, editable: true },
    { field: "readerIp", headerName: "Reader IP", width: 180, editable: true },
    { field: "portNO", headerName: "Port No", width: 100, editable: true },
    { field: "isactive", headerName: "Is Active", width: 100, editable: true },
    {
      field: "action",
      headerName: "Action",
      width: 120,
      renderCell: (params) => (
        <Box display="flex" gap={1}>
          {!params.row.isNew && (
            <IconButton
              onClick={() => handleUpdate(params.row)}
              color="success"
              size="small"
            >
              <DoneOutlineIcon />
            </IconButton>
          )}
          <IconButton
            onClick={() => handleDelete(params.row.sno)}
            color="error"
            size="small"
          >
            <DeleteOutlineIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 10 }}>
      <Paper elevation={3} sx={{ p: 3 ,width:'1000px'}}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Reader Master
        </Typography>

        <Box sx={{ height: 450, mb: 2 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            getRowId={(row) => row.sno}
            processRowUpdate={handleRowEdit}
            experimentalFeatures={{ newEditingApi: true }}
            getRowClassName={(params) =>
              params.indexRelativeToCurrentPage % 2 === 0
                ? "even-row"
                : "odd-row"
            }
          />
        </Box>

        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="outlined" onClick={handleAddRow}>
            + Add Row
          </Button>
          <Button variant="contained" color="primary" onClick={handleSaveAll}>
            Save All
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ReaderMasterForm;
