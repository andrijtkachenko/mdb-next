
import pool from "./connection";
export const createFavorite = async ({ id, movieID }) => {
  const connection = await pool.connect();
  console.log(id, movieID);
  try {
    const result = await connection.query(
      'INSERT INTO favorites ("movieID", "user") VALUES ($1, $2) RETURNING *',
      [movieID, id],
    );
    return result;
  } catch (err) {
    console.log(err);
  }
  connection.release();
};
export const removeFavorite = async ({ id, movieID }) => {
  const connection = await pool.connect();
  try {
    const result = await connection.query(
      'DELETE from favorites WHERE "movieID" = $1 AND "user" = $2 RETURNING *',
      [movieID, id],
    );
    return result;
  } catch (err) {
    console.log(err);
  }
  connection.release();
};
export const getFavorite = async ({ id }) => {
  const connection = await pool.connect();
  try {
    const result = await connection.query(
      'SELECT "movieID" FROM favorites WHERE "user" = $1',
      [id],
    );
    return result;
  } catch (err) {
    console.log(err);
  }
  connection.release();
};