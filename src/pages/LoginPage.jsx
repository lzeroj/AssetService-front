import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault(); // 페이지 리로드 방지
    setError(""); // 기존 에러 초기화

    try {
      // 프록시 사용: http://localhost:5173/api → http://localhost:8080/api
      const res = await axios.post("/api/login", {
        username,
        password,
      });

      // 예: 백엔드에서 JWT 토큰 반환
      const { token } = res.data;
      localStorage.setItem("token", token);

      // 로그인 성공 → 메인 페이지로 이동
      navigate("/main");
    } catch (err) {
      // 에러 메시지 처리
      setError(err.response?.data?.message || "로그인 실패");
    }
  };

  return (
    <div className="loginPage">
      <div className="loginBox">
        <h2>로그인</h2>

        <form className="loginForm" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="아이디"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="비밀번호"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">로그인</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="bottomLinks">
          <span onClick={() => alert("비밀번호 찾기 클릭")}>비밀번호 찾기</span>
          <span onClick={() => navigate("/signup")}>회원가입</span>
        </div>
      </div>
    </div>
  );
}
