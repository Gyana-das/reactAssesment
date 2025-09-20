
import React from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { Controller, useForm } from "react-hook-form";

const AddBookModal = ({ open, onClose, onSubmit }) => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      publishedYear: "",
      status: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      reset({
        title: "",
        author: "",
        genre: "",
        publishedYear: "",
        status: "",
      });
    }
  }, [open, reset]);

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 450,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          color: "black",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Add New Book</Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field, fieldState }) => (
              <TextField {...field} fullWidth label="Title" margin="normal" error={!!fieldState.error} helperText={fieldState.error?.message} />
            )}
          />

          <Controller
            name="author"
            control={control}
            rules={{ required: "Author is required" }}
            render={({ field, fieldState }) => (
              <TextField {...field} fullWidth label="Author" margin="normal" error={!!fieldState.error} helperText={fieldState.error?.message} />
            )}
          />

          <Controller
            name="genre"
            control={control}
            rules={{ required: "Genre is required" }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth margin="normal" error={!!fieldState.error}>
                <InputLabel>Genre</InputLabel>
                <Select {...field} label="Genre">
                  <MenuItem value="Fiction">Fiction</MenuItem>
                                    <MenuItem value="Non-Fiction">Non-Fiction</MenuItem>
                                    <MenuItem value="Story">Story</MenuItem>
                                    <MenuItem value="Fantasy">Fantasy</MenuItem>
                                    <MenuItem value="Biography">Biography</MenuItem>
                                    <MenuItem value="Comics">Comics</MenuItem>
                                    <MenuItem value="Others">Others</MenuItem>
                                    <MenuItem value="Personal Development">Personal Development</MenuItem>
                                    <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
                </Select>
                <Typography variant="caption" color="error">
                  {fieldState.error?.message}
                </Typography>
              </FormControl>
            )}
          />

          <Controller
            name="publishedYear"
            control={control}
            rules={{
              required: "Year is required",
              pattern: { value: /^[0-9]{4}$/, message: "Enter a valid year" },
            }}
            render={({ field, fieldState }) => (
              <TextField {...field} fullWidth label="Year" type="number" margin="normal" error={!!fieldState.error} helperText={fieldState.error?.message} />
            )}
          />

          <Controller
            name="status"
            control={control}
            rules={{ required: "Status is required" }}
            render={({ field, fieldState }) => (
              <TextField {...field} select fullWidth label="Status" margin="normal" error={!!fieldState.error} helperText={fieldState.error?.message}>
                <MenuItem value="Issued">Issued</MenuItem>
                <MenuItem value="Available">Available</MenuItem>
              </TextField>
            )}
          />

          <Box mt={3} textAlign="right">
            <Button onClick={onClose} sx={{ mr: 2 }}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">Add</Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default AddBookModal;
