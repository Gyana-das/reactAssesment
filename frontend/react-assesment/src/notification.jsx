import React from "react";
import { Snackbar } from "@mui/material";

function Notification({ message, onClose }) {
  return (
    <Snackbar
      open={!!message}
      autoHideDuration={6000}
      onClose={onClose}
      message={message}
    />
  );
}

export default Notification;
