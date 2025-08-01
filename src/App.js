import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RFIDReader from './Components/Assest';
import RfidTrackingTable from './Components/Assesttracking';
import LoginForm from './Components/Login';
import { Box } from '@mui/material';
import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import DeviceAssignForm from './Components/Divceassign';
import ReaderMasterForm from './Components/ReaderMaster';
import Dashboard from './Components/Dasboared';
import Reports from './Components/Reports';
import SimpleReport from './Components/exportPdf';
import PdfGenerator from './Components/exportPdf';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <BrowserRouter>
        <Routes>
          {/* Login page has no layout */}
          <Route path='/' element={<LoginForm />} />

          {/* Other pages use layout */}
          <Route
            path='/*'
            element={
              <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
                <Navbar />
                <Sidebar />
                <Box component="main" sx={{ flexGrow: 1, overflow: 'auto' }}>
                  <Routes>
                    <Route path="RFIDReader" element={<RFIDReader />} />
                    <Route path="RfidTrackingTable" element={<RfidTrackingTable />} />
                    <Route path="/DeviceAssignForm" element={<DeviceAssignForm/>}/>
                    <Route path='/ReaderMasterForm' element={<ReaderMasterForm/>}/>
                    <Route path='/Dashboard' element={<Dashboard/>}/>
                    <Route path='/Reports' element={<Reports/>}/>
                    <Route path='/SimpleReport'element={<SimpleReport/>}/>
                    <Route path='/PdfGenerator' element={<PdfGenerator/>}/>

                  </Routes>
                </Box>
              </Box>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
