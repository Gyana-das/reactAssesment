import { useQuery, useMutation } from "@tanstack/react-query";
import api from "./api.jsx";

export function useAllBooks(page = 1, limit = 10) {
  return useQuery({
    queryKey: ["allBooks", { page, limit }],
    queryFn: async () => {
      const { data } = await api.get("/books/getallbooks", { params: { page, limit } });
      return data;
    },
    keepPreviousData: true,
  });
}

export function useFilteredBooks(genre = "", status = "", page = 1, limit = 10) {
  return useQuery({
    queryKey: ["filteredBooks", { genre, status, page, limit }],
    queryFn: async () => {
      const { data } = await api.get("/books/searchbook", { params: { genre, status, page, limit } });
      return data;
    },
    keepPreviousData: true,
  });
}

export function useBookDetails() {
  return useMutation({
    mutationFn: async (id) => {
      const { data } = await api.get(`/books/fetchBookDetails?id=${id}`);
      return data;
    },
    onError: (error) => console.error("Error fetching book details:", error),
  });
}

export function useUpdateBook() {
  return useMutation({
    mutationFn: async ({ id, bookData }) => {
      await api.put(`/books/updatebook/${id}`, bookData);
    },
    onSuccess: () => {
      console.log("Book updated successfully!");
    },
    onError: (error) => console.error("Error updating book:", error),
  });
}


// booksApi.jsx
export const useSearchBook = () => {
  return useMutation({
    mutationFn: async ({ search, genre, status, page = 1 }) => {
      const response = await api.get(`/books/searchbook`, {
        params: { search, genre, status, page },
      });
      return response.data;
    },
  });
};


export function useAddeBook() {
  return useMutation({
    mutationFn: async ({  bookData }) => {
      await api.post(`/books/addbooks`, bookData);
    },
    onSuccess: () => {
      console.log("Book Added successfully!");
    },
    onError: (error) => console.error("Error Adding book:", error),
  });
}