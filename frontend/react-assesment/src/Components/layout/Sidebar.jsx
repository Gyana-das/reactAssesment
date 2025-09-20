
import React from "react";
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar } from "@mui/material";
import { Dashboard, Add, Book } from "@mui/icons-material";

const drawerWidth = 220;

const Sidebar = ({ onAddBook, onNavigate }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" ,backgroundColor: "#c2c5e5ff" },
      }}
    >
      <Toolbar />
      <List>
       
        <ListItem button onClick={() => onNavigate("dashboard")}>
          <ListItemIcon><Dashboard /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        
        <ListItem button onClick={onAddBook}>
          <ListItemIcon><Add /></ListItemIcon>
          <ListItemText primary="Add Book" />
        </ListItem>

        
      </List>
    </Drawer>
  );
};

export default Sidebar;
