
import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Tooltip,
  Box,
  InputBase,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Delete, Edit, Visibility } from "@mui/icons-material";

function BooksTable({
  data,
  page,
  rowsPerPage,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  searchQuery,
  setSearchQuery,
  genre,
  setGenre,
  status,
  setStatus,
}) {
  return (
    <div className="main-content" style={{ paddingTop: "80px" }}>
     
      <Box
  sx={{
    display: "flex",
    justifyContent: "space-between", 
    alignItems: "center",
    mb: 2,
    px: 2,
    marginTop: "-60px",
  }}
>
  
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      background: "white",
      borderRadius: 1,
      px: 1,
      height: 40,
      border: 1,
    }}
  >
    <SearchIcon sx={{ color: "gray", mr: 1 }} />
    <InputBase
      placeholder="Search by title or author"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      sx={{ width: 170, fontSize: 14 }}
    />
  </Box>

 
  <Box sx={{ display: "flex", gap: 2 }}>
   
    <FormControl
      size="small"
      sx={{
        minWidth: 120,
        backgroundColor: "white",
        borderRadius: 1,
      }}
    >
      <InputLabel style={{ marginTop: "2px" }}>Genre</InputLabel>
      <Select
        value={genre}
        label="Genre"
        onChange={(e) => setGenre(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Fiction">Fiction</MenuItem>
        <MenuItem value="Non-fiction">Non-fiction</MenuItem>
        <MenuItem value="Mystery">Mystery</MenuItem>
        <MenuItem value="Fantasy">Fantasy</MenuItem>
        <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
        <MenuItem value="Romance">Romance</MenuItem>
      </Select>
    </FormControl>

    
    <FormControl
      size="small"
      sx={{
        minWidth: 120,
        backgroundColor: "white",
        borderRadius: 1,
      }}
    >
      <InputLabel>Status</InputLabel>
      <Select
        value={status}
        label="Status"
        onChange={(e) => setStatus(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Available">Available</MenuItem>
        <MenuItem value="Issued">Issued</MenuItem>
      </Select>
    </FormControl>
  </Box>
</Box>


      
      <Paper sx={{ width: "100%", overflowX: "auto" }}>
        <TableContainer sx={{ width: "100%" }}>
          <Table sx={{ width: "100%", tableLayout: "fixed" }}>
            <TableHead sx={{ backgroundColor: "#f3f4f6", position: "sticky" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Author</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Genre</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Year</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.data?.map((book) => (
                <TableRow
                  key={book._id}
                  sx={{ "&:hover": { backgroundColor: "#f9fafb" } }}
                >
                  <TableCell
                    sx={{
                      maxWidth: 200,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {book.title}
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 150,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {book.author}
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 120,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {book.genre}
                  </TableCell>
                  <TableCell>{book.publishedYear}</TableCell>
                  <TableCell>{book.status}</TableCell>
                  <TableCell sx={{ display: "flex", gap: 1 }}>
                    <Tooltip title="View">
                      <IconButton onClick={() => onView(book)}>
                        <Visibility sx={{ color: "#18b618ff" }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton onClick={() => onEdit(book)}>
                        <Edit sx={{ color: "#3409b5ff" }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton onClick={() => onDelete(book._id)}>
                        <Delete sx={{ color: "#d32f2f" }} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={data?.totalBooks || 0}
          page={page - 1}
          onPageChange={(e, newPage) => onPageChange(newPage + 1)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[]}
        />
      </Paper>
    </div>
  );
}

export default BooksTable;
