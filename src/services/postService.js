const BASE_URL = "https://7g6z3q-8080.csb.app";

export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`);
  return res.json();
};

export const getPostById = async (id) => {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  return res.json();
};

export const getAuthors = async () => {
  const res = await fetch("https://7g6z3q-8080.csb.app/posts/authors");
  return res.json();
};
