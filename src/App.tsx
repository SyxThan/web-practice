import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";

import Posts from "./pages/posts/Posts";
import PostList from "./pages/posts/PostList";
import PostDetail from "./pages/posts/PostDetail";
import PostAuthor from "./pages/posts/PostAuthor";

import ProtectedRoute from "./component/ProtectedRoute";

function NoMatch() {
  return (
    <div>
      <h2>Page Not Found</h2>
      <p>Không tìm thấy trang</p>
    </div>
  );
}

export default function App() {
  const [login, setLogin] = useState(false);

  const doLogin = () => setLogin(true);
  const doLogout = () => setLogin(false);

  return (
    <Router>
      {/* ================= NAVBAR ================= */}
      <nav>
        <Link to="/" style={{ margin: "10px" }}>
          {" "}
          Home{" "}
        </Link>

        <Link to="/posts" style={{ margin: "10px" }}>
          {" "}
          Post{" "}
        </Link>

        <Link to="/about" style={{ margin: "10px" }}>
          {" "}
          About{" "}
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

      {/* ================= ROUTES ================= */}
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
          <Route index element={<PostList />} />
          <Route path="authors" element={<PostAuthor />} />
          <Route path=":slug" element={<PostDetail />} />
        </Route>

        <Route path="*" element={<NoMatch />} />
      </Routes>
    </Router>
  );
}
