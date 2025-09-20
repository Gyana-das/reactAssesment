import React from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Button,
  CircularProgress,
} from "@mui/material";
import { Close } from "@mui/icons-material";

const ViewBookModal = ({ open, onClose, book, isLoading }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          color: "black",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Book Details</Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        {isLoading ? (
          <Box display="flex" justifyContent="center" my={4}>
            <CircularProgress />
          </Box>
        ) : book ? (
          <>
            <Typography mb={1}><strong>Title:</strong> {book.title || "N/A"}</Typography>
            <Typography mb={1}><strong>Author:</strong> {book.author || "N/A"}</Typography>
            <Typography mb={1}><strong>Genre:</strong> {book.genre || "N/A"}</Typography>
            <Typography mb={1}><strong>Year:</strong> {book.publishedYear || "N/A"}</Typography>
            <Typography mb={1}><strong>Status:</strong> {book.status || "N/A"}</Typography>

            <Box mt={3} textAlign="right">
              <Button variant="contained" onClick={onClose}>Close</Button>
            </Box>
          </>
        ) : (
          <Typography>No book details available.</Typography>
        )}
      </Box>
    </Modal>
  );
};

export default ViewBookModal;
