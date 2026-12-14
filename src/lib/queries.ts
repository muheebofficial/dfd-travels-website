import { one, query, type Destination, type Post, type Service } from "./db";

export const getServices = () => query<Service>("SELECT * FROM services WHERE published = 1 ORDER BY sort, id");
export const getService = (slug: string) => one<Service>("SELECT * FROM services WHERE slug = ? AND published = 1", [slug]);

export const getDestinations = () => query<Destination>("SELECT * FROM destinations WHERE published = 1 ORDER BY sort, id");
export const getDestination = (slug: string) => one<Destination>("SELECT * FROM destinations WHERE slug = ? AND published = 1", [slug]);

export const getPosts = (limit = 50) =>
  query<Post>("SELECT * FROM posts WHERE published = 1 ORDER BY COALESCE(published_at, created_at) DESC LIMIT ?", [limit]);
export const getPost = (slug: string) => one<Post>("SELECT * FROM posts WHERE slug = ? AND published = 1", [slug]);
export const searchPosts = (q: string) =>
  query<Post>(
    "SELECT * FROM posts WHERE published = 1 AND (title LIKE ? OR excerpt LIKE ? OR content LIKE ?) ORDER BY COALESCE(published_at, created_at) DESC LIMIT 30",
    [`%${q}%`, `%${q}%`, `%${q}%`],
  );
