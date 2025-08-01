import React, { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Card, Box,CardContent, Typography, CircularProgress } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import Antenna from './../images/Antenna2.png'
import CircleIcon from '@mui/icons-material/Circle';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,CartesianGrid,
  ResponsiveContainer,
} from "recharts";
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
const [summary, setSummary] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
const [readers, setReaders] = useState([]);

 useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes] = await Promise.all([
          axios.get("https://localhost:7050/api/Dashboard/summary"),
        ]);
        setSummary(summaryRes.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

useEffect(() => {
  const fetchData = async () => {
    try {
      const weeklyRes = await axios.get("https://localhost:7050/api/Dashboard/weekly");
      setWeeklyData(weeklyRes.data);
    } catch (err) {
      console.error("Error fetching weekly data", err);
    }
  };
  fetchData();
}, []);
console.log("WeeklyData:", weeklyData);
useEffect(() => {
    axios.get("https://localhost:7050/api/Dashboard/readers")
      .then(res => setReaders(res.data))
      .catch(err => console.error("Reader fetch error:", err));
  }, []);
//   const tagStatusData = [
//   { date: "23-07", Entry: 14, Exit: 10, Mispunch: 2 },
//   { date: "24-07", Entry: 11, Exit: 9, Mispunch: 1 },
//   { date: "25-07", Entry: 15, Exit: 13, Mispunch: 0 },
//   { date: "26-07", Entry: 10, Exit: 8, Mispunch: 3 },
//   { date: "27-07", Entry: 18, Exit: 16, Mispunch: 1 },
//   { date: "28-07", Entry: 20, Exit: 19, Mispunch: 0 },
//   { date: "29-07", Entry: 13, Exit: 12, Mispunch: 2 }
// ];

// const readerStatusData = [
//   { name: "Active", value: 5 },
//   { name: "Inactive", value: 2 }
// ];

// const COLORS = ["#4caf50", "#f44336"];





  if (loading) return <CircularProgress />;

  return (
  <Grid sx={{ marginTop: '60px', padding: '20px' }}>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Dashboard
      </Typography>
 <Grid container spacing={2} >
  <Grid size={6}>
    <Grid container spacing={2} sx={{display:'flex'}}>
    
     <Grid item sm={3} sx={{flexGrow:'1'}}>
   <Card sx={{ minWidth: '190px' }}>
        <CardContent >
          <Box display="flex" alignItems="center" gap={2}>
            <PersonIcon fontSize="large" />
            <Box>
              <Typography variant="h6">Users</Typography>
          <Typography variant="body2">{summary?.userCount ?? 0}</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Grid>
     <Grid item sm={3} sx={{flexGrow:'1'}}>
    <Card sx={{ minWidth: '190px' }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2} >
          <PersonIcon fontSize="large" />
          <Box>
            <Typography variant="h6">Entry </Typography>
          <Typography variant="body2">{summary?.entryCount ?? 0}</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>
     <Grid item sm={3} sx={{flexGrow:'1'}}>
    <Card sx={{ minWidth: '190px' }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <PersonIcon fontSize="large" />
          <Box>
            <Typography variant="h6">Exit</Typography>
                    <Typography variant="body2">{summary?.exitCount ?? 0}</Typography>

          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>

  <Grid item sm={3} sx={{flexGrow:'1'}}>
    <Card sx={{ minWidth: '190px' }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <PersonIcon fontSize="large" />
          <Box>
            <Typography variant="h6">Mispunch</Typography>
                    <Typography variant="body2">{summary?.mispunchCount ?? 0}</Typography>

          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>
    <Grid item sm={3}sx={{flexGrow:'1'}}>
    <Card sx={{ minWidth: '190px' }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <PersonIcon fontSize="large" />
          <Box>
            <Typography variant="h6">Readers</Typography>
                    <Typography variant="body2">{summary?.readerCount ?? 0}</Typography>

          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>
    <Grid item sm={3}sx={{flexGrow:'1'}}>
    <Card sx={{ minWidth: '190px' }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <PersonIcon fontSize="large" />
          <Box>
            <Typography variant="h6">Act Reader</Typography>
                    <Typography variant="body2">{summary?.activeReaderCount ?? 0}</Typography>

          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>
<Grid item  md={6} width={'100%'}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              📊 Tag Status - Last 7 Days
            </Typography>
          <ResponsiveContainer width="100%" height={300}>
 <BarChart data={weeklyData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="date" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Bar dataKey="entry" fill="#4caf50" />
  <Bar dataKey="exit" fill=" #2196f3" />
  <Bar dataKey="mispunch" fill="#f44336" />
</BarChart>

</ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </Grid>
<Grid size={6}   >
  <Card style={{padding:'20px'}}>
    <Typography variant="h5" fontWeight={'400'}>Reader</Typography>
  <Grid container spacing={2} sx={{display:'flex'}}>
     {readers.map((reader, index) => (
      <Grid item sm={2} sx={{flexGrow:'1'}}>
      
          <Box display="flex" flexDirection="column" alignItems="center">
            <img src={Antenna} alt="Antenna" width={130} />
            <Box mt={1} display="flex" alignItems="center" gap={1}>
              <CircleIcon sx={{ color: reader.status === "Active" ? "green" : "red", fontSize: 14 }} />
              <Typography variant="body2">Reader ID: {reader.readerid}</Typography>
            </Box>
          </Box>
      </Grid>
  ))}

      {/* <Grid item sm={2} sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>2</Typography>
            </Box>
         
      </Grid>
       <Grid item sm={2} sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>3</Typography>
            </Box>
          
      </Grid>
       <Grid item sm={2} sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>4</Typography>
            </Box>
        
      </Grid>
       <Grid item sm={2} sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>5</Typography>
            </Box>
         
      </Grid>
       <Grid item sm={2} sx={{flexGrow:'1'}}>
      
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>6</Typography>
            </Box>
        
      </Grid>
       <Grid item sm={2}sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>7</Typography>
            </Box>
         
      </Grid>
       <Grid item sm={2} sx={{flexGrow:'1'}}>
       
            <Box display="flex" flexDirection="column" alignItems="center">
              <img width={130} src={Antenna} alt="Antenna" />
              <Typography>8</Typography>
            </Box>
        
      </Grid> */}
    
    </Grid>
    </Card>
  
</Grid>
 
  </Grid>
  </Grid>
     );
};

export default Dashboard;
