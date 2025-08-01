import React, { useState, useEffect } from "react";
import {
  Button,
  Container,
  Typography,
  IconButton,
  Box,
  Paper,
  Grid,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DoneOutlineIcon from "@mui/icons-material/DoneOutline";
import "../App.css";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const DeviceAssignForm = () => {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://localhost:7050/api/DeviceAssign");
      setGridData(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddRow = () => {
    const newRow = {
      id: Date.now(), // temporary ID
      brand: "",
      modelNo: "",
      serialNo: "",
      rfidTag: "",
      username: "",
      email: "",
      assignedAt: new Date().toISOString(),
      isNew: true,
    };
    setGridData((prev) => [...prev, newRow]);
  };

  const handleRowEdit = (updatedRow) => {
    setGridData((prev) =>
      prev.map((row) => (row.id === updatedRow.id ? updatedRow : row))
    );
  };

  const handleSubmit = async () => {
    try {
      const newRows = gridData.filter((row) => row.isNew);
      for (let row of newRows) {
        const { isNew, id, ...postData } = row;
        await axios.post("https://localhost:7050/api/DeviceAssign", postData);
      }
      fetchData();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  const handleUpdateRow = async (row) => {
    if (row.isNew) return; // skip update for new unsaved rows

    try {
      const { id, isNew, ...updateData } = row;
      await axios.put(`https://localhost:7050/api/DeviceAssign/${id}`, updateData);
      fetchData();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleDeleteRow = async (id) => {
    try {
      await axios.delete(`https://localhost:7050/api/DeviceAssign/${id}`);
      setGridData((prev) => prev.filter((row) => row.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const columns = [
{
  field: "sno",
  headerName: "S.No",
  width: 80,
  sortable: false,
  filterable: false,
  renderCell: (params) => {
    const visibleRows = params.api.getAllRowIds();
    const index = visibleRows.indexOf(params.id);
    return visibleRows.length - index;
  },
}
,
    { field: "brand", headerName: "Brand", width: 120, editable: true },
    { field: "modelNo", headerName: "Model No", width: 130, editable: true },
    { field: "serialNo", headerName: "Serial No", width: 140, editable: true },
    { field: "rfidTag", headerName: "RFID Tag", width: 220, editable: true },
    { field: "username", headerName: "Username", width: 130, editable: true },
    { field: "email", headerName: "Email", width: 240, editable: true },
    
   {
  field: "assignedAt",
  headerName: "Assigned At",
  width: 180,
  renderCell: (params) => (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        value={new Date(params.value)}
        onChange={(newDate) => {
          const updatedRow = { ...params.row, assignedAt: newDate.toISOString() };
          handleRowEdit(updatedRow);
        }}
      //  slotProps={{ textField: { variant: 'standard', size: 'small' } }}
      
      />
    </LocalizationProvider>
  ),
},

    {
      field: "action",
      headerName: "Actions",
      width: 120,
      renderCell: (params) => (
        <Box display="flex" gap={1}>
          {!params.row.isNew && (
            <IconButton
              onClick={() => handleUpdateRow(params.row)}
              color="success"
              size="small"
            >
              <DoneOutlineIcon />
            </IconButton>
          )}
          <IconButton
            onClick={() => handleDeleteRow(params.row.id)}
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
    <Box sx={{ height: 500, width: "100%", marginTop:'80px',padding:'10px' }}>
        <Paper elevation={3} sx={{ padding:'20px' }}>
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: "bold", mb: 2 }}
          >
            Assign Device
          </Typography>

          <Box sx={{ height: 450, mb: 2 }}>
            <DataGrid
              rows={gridData}
              columns={columns}
              pageSize={5}
              loading={loading}
              getRowId={(row) => row.id}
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
            <Button variant="contained" color="primary" onClick={handleSubmit}>
              Save All
            </Button>
          </Box>
        </Paper>
      </Box>
  );
};

export default DeviceAssignForm;
