
import axios from "axios";
export const getFavorite = async (id) => {
  const result = await axios.post("/api/getFavorite", { id });
  return result.data;
};
export const addFavorite = async (id, movieID) => {
  const result = await axios.post("/api/addFavorite", { id, movieID });
  return result.data;
};
export const deleteFavorite = async (id, movieID) => {
  const result = await axios.post("/api/removeFavorite", { id, movieID });
  return result.data;
};