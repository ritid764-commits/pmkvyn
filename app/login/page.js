

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(data.user)
      );

      setMessage("Login successful!");

      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);

    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #080d20, #17133a, #101b3d)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      color: "white"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "420px",
        background: "#171b35",
        padding: "35px",
        borderRadius: "18px",
        border: "1px solid #343b69",
        boxShadow: "0 10px 40px #0005"
      }}>
        <h1 style={{ textAlign: "center", color: "#a78bfa" }}>
          Welcome Back!
        </h1>

        <p style={{ textAlign: "center", color: "#b8bfd6" }}>
          Login to your SkillBridge account.
        </p>

        <form onSubmit={handleLogin}>
          <input
            style={inputStyle}
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && (
          <p style={{ textAlign: "center", color: "#a78bfa" }}>
            {message}
          </p>
        )}

        <p style={{ textAlign: "center", color: "#b8bfd6" }}>
          Don't have an account?{" "}
          <a href="/signup" style={{ color: "#a78bfa" }}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "15px",
  boxSizing: "border-box",
  background: "#242947",
  color: "white",
  border: "1px solid #454d78",
  borderRadius: "8px",
  outline: "none"
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "20px",
  background: "linear-gradient(90deg, #6366f1, #9333ea)",
  color: "white",
  border: "none",
  borderRadius: "9px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

