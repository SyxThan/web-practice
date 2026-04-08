import React, { useState, useEffect } from "react";
import "./styles.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Outlet,
  useParams,
  Navigate,
  useNavigate,
} from "react-router-dom";

const BASE_URL = "https://7g6z3q-3000.csb.app";

/* ================= FETCH FUNCTIONS ================= */
// Hàm lấy danh sách tất cả bài viết
async function fetchAllPosts() {
  try {
    const response = await fetch(`${BASE_URL}/posts`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log("Posts:", data);
    return data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách bài viết:", error);
    throw error;
  }
}

// Hàm lấy chi tiết một bài viết theo ID
async function fetchPostById(postId) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${postId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log("Post detail:", data);
    return data;
  } catch (error) {
    console.error("Lỗi khi lấy chi tiết bài viết:", error);
    throw error;
  }
}

/* ================= PAGES ================= */
function Home() {
  return (
    <div>
      <h2>Home View</h2>
      <p>Welcome to trang chủ</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About View</h2>
      <p>This is about page.</p>
    </div>
  );
}

/* ================= POSTS LAYOUT ================= */
function Posts() {
  return (
    <div>
      <h2>Blog</h2>
      <Outlet />
    </div>
  );
}

/* ================= POSTS LIST ================= */
function PostLists() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchAllPosts();
        setPosts(data);
      } catch (err) {
        setError("Không thể tải danh sách bài viết");
        setPosts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadPosts();
  }, []);

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (posts.length === 0) return <div>Không có bài viết nào</div>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link to={`/posts/${post.id}`}>
            <h3>{post.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ================= SINGLE POST ================= */
function Post() {
  const { slug } = useParams(); // slug = id
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchPostById(slug);
        setPost(data);
      } catch (err) {
        setError("Không thể tải bài viết này");
        setPost(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadPost();
  }, [slug]);

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!post) return <div>Không tìm thấy bài viết</div>;

  return (
    <div>
      <h3>{post.title}</h3>
      <p>{post.name}</p>
      <p>Tác giả: {post.author_name}</p>
      <p>Ngày đăng: {post.published_at}</p>
      <Link to="/posts">Quay lại</Link>
    </div>
  );
}

/* ================= 404 ================= */
function NoMatch() {
  return (
    <div>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist</p>
    </div>
  );
}

/* ================= PROTECTED ROUTE ================= */
function ProtectedRoute({ isLogin, children }) {
  if (!isLogin) {
    alert("Bạn cần đăng nhập để vào mục này!");
    return <Navigate to="/login" replace />;
  }
  return children;
}

/* ================= LOGIN ================= */
function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleAction = () => {
    onLogin();
    navigate("/posts");
  };

  return (
    <div>
      <h2>Trang Đăng Nhập</h2>
      <button onClick={handleAction}>Nhấn để Đăng nhập</button>
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function First() {
  const [login, setLogin] = useState(false);

  const doLogin = () => setLogin(true);
  const doLogout = () => setLogin(false);

  return (
    <Router>
      <nav>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/posts" style={{ marginRight: "10px" }}>
          Post
        </Link>
        <Link to="/about" style={{ marginRight: "10px" }}>
          About
        </Link>

        {!login ? (
          <Link to="/login" style={{ color: "blue" }}>
            Login
          </Link>
        ) : (
          <button onClick={doLogout} style={{ color: "red" }}>
            Logout
          </button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login onLogin={doLogin} />} />

        <Route
          path="/posts"
          element={
            <ProtectedRoute isLogin={login}>
              <Posts />
            </ProtectedRoute>
          }
        >
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>

        <Route path="*" element={<NoMatch />} />
      </Routes>
    </Router>
  );
}
