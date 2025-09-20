import React, { useState, useEffect } from "react";
import { Box, Toolbar, Typography, CircularProgress } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import {
  useAllBooks,
  useFilteredBooks,
  useBookDetails,
  useUpdateBook,
  useAddeBook,
  useSearchBook,
} from "../api/booksApi";
import BooksTable from "./tables/BooksTable";
import ViewBookModal from "../modals/ViewBookModal";
import EditBookModal from "../modals/EditBookModal";
import AddBookModal from "../modals/AddBookModal";
import Notification from "../notification";
import Sidebar from "../Components/layout/Sidebar";
import TopBar from "../Components/layout/TopBar";
import { handleSearch, handleView, handleEdit, onEditSubmit, onSubmit, useHandleDelete } from "../handlers/UseBooksAction";

export const Home = () => {
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewBook, setViewBook] = useState(null);
  const [editBook, setEditBook] = useState(null);
  const [modalforView, setModalforView] = useState(false);
  const [modalforEdit, setModalforEdit] = useState(false);
  const [modalforAdd, setModalforAdd] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState(null);
  const [isFetchingBook, setIsFetchingBook] = useState(false);

  const queryClient = useQueryClient();
  const allBooksQuery = useAllBooks(page, rowsPerPage);
  const filteredBooksQuery = useFilteredBooks(genre, status, page, rowsPerPage);
  const fetchBookDetailsMutation = useBookDetails();
  const updateBookMutation = useUpdateBook();
  const addBookMutation = useAddeBook();
  const searchMutation = useSearchBook();

  useEffect(() => {
    const search = handleSearch(searchQuery, genre, status, searchMutation, queryClient, (err) => {
      if (err) setError(err);
    });
    search();
    return () => search.cancel();
  }, [searchQuery, genre, status, queryClient]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, genre, status]);

  let data;
  let isLoading;

  if (searchQuery && searchMutation.isSuccess) {
    data = searchMutation.data;
    isLoading = searchMutation.isLoading;
  } else if (genre || status) {
    data = filteredBooksQuery.data;
    isLoading = filteredBooksQuery.isLoading;
  } else {
    data = allBooksQuery.data;
    isLoading = allBooksQuery.isLoading;
  }

  const handleDelete = useHandleDelete();

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar onAddBook={() => setModalforAdd(true)} />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <TopBar />
        <Toolbar />
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress />
            <Typography sx={{ ml: 2 }}>Loading...</Typography>
          </Box>
        ) : (
          <BooksTable
            data={data}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onView={(book) =>
              handleView(book, fetchBookDetailsMutation, setViewBook, setModalforView, setIsFetchingBook).then(
                (result) => {
                  if (result?.error) setError(result.error);
                }
              )
            }
            onEdit={(book) =>
              handleEdit(book, fetchBookDetailsMutation, setEditBook, setModalforEdit, setIsFetchingBook).then(
                (result) => {
                  if (result?.error) setError(result.error);
                }
              )
            }
            onDelete={(id) => handleDelete(id, setToast, setError)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            genre={genre}
            setGenre={setGenre}
            status={status}
            setStatus={setStatus}
          />
        )}
      </Box>
      <ViewBookModal
        open={modalforView}
        onClose={() => setModalforView(false)}
        book={viewBook}
        isLoading={isFetchingBook}
      />
      <EditBookModal
        open={modalforEdit}
        onClose={() => setModalforEdit(false)}
        book={editBook}
        onSubmit={(formData) =>
          onEditSubmit(formData, editBook, updateBookMutation, setToast, setModalforEdit, setEditBook, queryClient).then(
            (result) => {
              if (result?.error) setError(result.error);
            }
          )
        }
      />
      <AddBookModal
        open={modalforAdd}
        onClose={() => setModalforAdd(false)}
        onSubmit={(formData) =>
          onSubmit(formData, addBookMutation, setToast, setModalforAdd, queryClient).then((result) => {
            if (result?.error) setError(result.error);
          })
        }
      />
      <Notification message={error} onClose={() => setError(null)} />
      <Notification message={toast} onClose={() => setToast("")} />
    </Box>
  );
};