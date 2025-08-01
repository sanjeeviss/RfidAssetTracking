import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from '@mui/material';
import { NavLink } from 'react-router-dom';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import CellWifiIcon from '@mui/icons-material/CellWifi';
import DevicesIcon from '@mui/icons-material/Devices';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
const expandedWidth = 180;
const collapsedWidth = 50;

const Sidebar = () => {
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    { text: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
    { text: 'Tracking', path: '/RfidTrackingTable', icon: <PersonIcon /> },
    { text: 'Assign Device', path: '/DeviceAssignForm', icon: <DevicesIcon /> },
    { text: 'Reader Master', path: '/ReaderMasterForm', icon: <CellWifiIcon /> },
    { text: 'Reports', path: '/Reports', icon: <InsertDriveFileIcon /> },
    { text: 'Settings', path: '/settings', icon: <SettingsIcon /> },
  ];

  return (
    <Drawer
      variant="permanent"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        width: isHovered ? expandedWidth : collapsedWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        transition: 'width 0.3s',
        '& .MuiDrawer-paper': {
          width: isHovered ? expandedWidth : collapsedWidth,
          overflowX: 'hidden',
          boxSizing: 'border-box',
          transition: 'width 0.3s',
        },
      }}
    >
      <Toolbar />
      <List>
        {menuItems.map(({ text, path, icon }) => (
          <ListItem
            button
            key={text}
            component={NavLink}
            to={path}
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#e0e0e0' : 'transparent',
              textDecoration: 'none',
              color: 'inherit',
              paddingLeft: '12px',
            })}
          >
            <ListItemIcon sx={{ minWidth: 0, mr: isHovered ? 2 : 'auto', justifyContent: 'center' }}>
              {icon}
            </ListItemIcon>
            {isHovered && <ListItemText primary={text} />}
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
export const drawerWidth = expandedWidth;
