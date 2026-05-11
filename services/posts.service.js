import { pool } from "../lib/database.js";

const getPosts = async () => {
  const { rows } = await pool.query("SELECT * FROM posts");
  return rows;
};

const createPost = async ({ titulo, img, descripcion }) => {
  const query = "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, 0) RETURNING *";
  const values = [titulo, img, descripcion];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const likePost = async (id) => {
  const query = "UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *";
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

const deletePost = async (id) => {
  const query = "DELETE FROM posts WHERE id = $1 RETURNING *";
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

export const postsService = {
  getPosts,
  createPost,
  likePost,
  deletePost,
};
