import { Outlet } from "react-router-dom";
import { useParams, Link } from "react-router-dom";
export default function Posts() {
  return (
    <div>
      <h2>Blog</h2>
      {/* <nav>
        <Link to="/posts">DS</Link>
        <Link to="/posts/slugs">Trang Slugs</Link>
      </nav> */}

      <Outlet />
    </div>
  );
}
