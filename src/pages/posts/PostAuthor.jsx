import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAuthors } from "../../services/postService";

export default function PostDetail() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    getAuthors().then(setAuthors).catch(console.error);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách tác giả</h2>
      <ul>
        {authors.map((author) => (
          <li key={author.id}>
            <strong>{author.name}</strong>
            <small> ({author.postCount} bài viết)</small>
          </li>
        ))}
      </ul>

      <hr />
      <Link to="/posts"> Quay lại</Link>
    </div>
  );
}
