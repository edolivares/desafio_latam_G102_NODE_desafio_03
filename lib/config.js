import "dotenv/config";

export const config = {
  db: {
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_DATABASE || "likeme",
    port: process.env.DB_PORT || 5432,
  },
  server: {
    port: process.env.PORT || 3000,
  },
};
