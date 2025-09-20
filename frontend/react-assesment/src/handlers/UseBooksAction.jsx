import { debounce } from "lodash";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/api";


export const handleSearch = (searchQuery, genre, status, searchMutation, queryClient) =>
  debounce(async () => {
    if (!searchQuery && !genre && !status) return;
    console.log("Search triggered with:", { searchQuery, genre, status, page: 1 });
    try {
      await searchMutation.mutateAsync({
        search: searchQuery,
        genre,
        status,
        page: 1,
      });
      queryClient.invalidateQueries(["allBooks"]);
      queryClient.invalidateQueries(["filteredBooks"]);
    } catch (err) {
      return { error: "Failed to fetch search results: " + err.message };
    }
  }, 500);

// Handle view book
export const handleView = async (book, fetchBookDetailsMutation, setViewBook, setModalforView, setIsFetchingBook) => {
  setIsFetchingBook(true);
  try {
    const bookDetails = await fetchBookDetailsMutation.mutateAsync(book._id);
    setViewBook(bookDetails.data || bookDetails);
    setModalforView(true);
  } catch {
    return { error: "Failed to fetch book details." };
  } finally {
    setIsFetchingBook(false);
  }
};

// Handle edit book
export const handleEdit = async (book, fetchBookDetailsMutation, setEditBook, setModalforEdit, setIsFetchingBook) => {
  setIsFetchingBook(true);
  try {
    const bookDetails = await fetchBookDetailsMutation.mutateAsync(book._id);
    setEditBook(bookDetails.data || bookDetails);
    setModalforEdit(true);
  } catch {
    return { error: "Failed to fetch book details for editing." };
  } finally {
    setIsFetchingBook(false);
  }
};

// Handle edit form submission
export const onEditSubmit = async (formData, editBook, updateBookMutation, setToast, setModalforEdit, setEditBook, queryClient) => {
  if (!editBook?._id) return;
  try {
    await updateBookMutation.mutateAsync({
      id: editBook._id,
      bookData: formData,
    });
    setToast("Book updated successfully!");
    setModalforEdit(false);
    setEditBook(null);
    queryClient.invalidateQueries(["allBooks"]);
    queryClient.invalidateQueries(["filteredBooks"]);
  } catch {
    return { error: "Failed to update book." };
  }
};

// Handle add form submission
export const onSubmit = async (formData, addBookMutation, setToast, setModalforAdd, queryClient) => {
  if (!formData) return;
  try {
    await addBookMutation.mutateAsync({ bookData: formData });
    setToast("Book added successfully!");
    setModalforAdd(false);
    queryClient.invalidateQueries(["allBooks"]);
    queryClient.invalidateQueries(["filteredBooks"]);
  } catch {
    return { error: "Failed to add book." };
  }
};

// Handle delete book
export const useHandleDelete = () => {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: async (bookId) => await api.delete(`/books/deletebook/${bookId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["allBooks"]);
      queryClient.invalidateQueries(["filteredBooks"]);
      return { toast: "Book deleted successfully!" };
    },
    onError: () => ({ error: "Failed to delete book." }),
  });

  return (id, setToast, setError) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      deleteMutation.mutate(id, {
        onSuccess: () => setToast("Book deleted successfully!"),
        onError: () => setError("Failed to delete book."),
      });
    }
  };
};