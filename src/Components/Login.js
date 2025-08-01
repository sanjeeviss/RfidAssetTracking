import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../App.css'; 
import logins from "./../images/Assests.png";
import icon from "./../images/Login.png"
const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [passwordHash, setPasswordHash] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 const handleLogin = async () => {
  setError("");
  setMessage("");

  try {
    const response = await axios.post("https://localhost:7050/api/Login/login", {
      username,
      passwordHash,
    });

    setMessage(response.data); // "Login successful"
    navigate('/RfidTrackingTable');
  } catch (err) {
    if (err.response && err.response.status === 401) {
      setError("Invalid username or password");
    } else if (err.response?.data) {
      setError(err.response.data);
    } else {
      setError("Server error");
    }
  }
};


  return (
   <>
  <Container  sx={{width: '70%',alignContent:'center',  margin: '0 auto' ,paddingTop:'50px'}}>
    <Paper elevation={3} >
      <Box sx={{display:'inline-flex',justifyContent:'space-between',padding:'15px', }}  className="login" >
      <Box sx={{ width: '100%' }}>
        <img 
          src={logins} 
          style={{height:'400px',width:'90%',backgroundSize:'cover'}}
        />
      </Box>

      {/* Right Side Login Form */}
      <Box sx={{ width: '100%' ,padding:'20px' }}
      >
        <img 
  src={icon}
  alt="Icon"
  style={{ width: '50px', height: '50px', display: 'block', margin: '0 auto' }}
/>

          <Typography   variant="h4" gutterBottom align="center" fontWeight={700} >
            Login
          </Typography>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={passwordHash}
            onChange={(e) => setPasswordHash(e.target.value)}
          />

          <Box mt={2}>
            <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>
              Login
            </Button>
          </Box>

          {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Box>
      </Box>
    </Paper>
  </Container>
</>

  );
};

export default LoginForm;
