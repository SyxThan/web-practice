import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ isLogin, children }) {
  if (!isLogin) {
    alert("Bạn cần đăng nhập để vào mục này!");
    return <Navigate to="/login" replace />;
  }
  return children;
}
