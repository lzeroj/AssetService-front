import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function SignupPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      const res = await axios.post("/api/signup", {
        username,
        password,
        email,
      });

      setSuccess("회원가입 성공! 로그인 페이지로 이동합니다.");
      setTimeout(() => {
        navigate("/login");
      }, 1500); // 1.5초 후 로그인 페이지로 이동
    } catch (err) {
      setError(err.response?.data?.message || "회원가입 실패");
    }
  };

  return (
    <div className="signupPage">
      <div className="signupBox">
        <h2>회원가입</h2>

        <form className="signupForm" onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="아이디"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="이메일"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="비밀번호"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="비밀번호 확인"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button type="submit">회원가입</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <div className="bottomLinks">
          <span onClick={() => navigate("/login")}>로그인으로 돌아가기</span>
        </div>
      </div>
    </div>
  );
}