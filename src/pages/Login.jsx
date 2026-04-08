import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAction = async () => {
    try {
      const res = await fetch("https://7g6z3q-8080.csb.app/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }
      console.log(data);

      // login thành công
      onLogin();
      navigate("/posts");
    } catch (err) {
      setError("Lỗi kết nối server");
    }
  };

  return (
    <div>
      <h2>Trang Đăng Nhập</h2>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={handleAction}>Đăng nhập</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
