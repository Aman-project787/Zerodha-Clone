import "./Signup.css";

import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Signup() {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });

  const [loading, setLoading] = useState(false);

  const { email, password, username } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password || !username.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:3002/signup",
        {
          email: email.trim().toLowerCase(),
          password,
          username: username.trim(),
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        toast.success("Account created successfully!");

        setInputValue({
          email: "",
          password: "",
          username: "",
        });

        // Redirect to the separate Dashboard application's Login page
        setTimeout(() => {
          window.location.href = "http://localhost:5174/login";
        }, 1000);
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Signup failed. Please try again."
      );

      console.error("Signup Error:", error);
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="signup-page-layout">

    {/* LEFT SIDE: HEADLINE */}
    <div className="signup-hero">
      <span className="signup-welcome">
        WELCOME TO ZERODHA
      </span>

      <h1 className="signup-main-heading">
        Let's <span>Grow.</span>
      </h1>

      <p className="signup-description">
        Turn your investements into something extraordinary.
        Create, showcase, and grow your digital presence
        with Zerodha.
      </p>

      <div className="signup-hero-line"></div>
    </div>

    {/* RIGHT SIDE: SIGNUP FORM */}
    <div className="signup-form-section">
      <div className="signup-card">

        <h2>Create your account</h2>

        <p className="signup-subtitle">
          Start your investement journey today.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="signup-field">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="signup-field">
            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              name="username"
              value={username}
              placeholder="Enter your username"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="signup-field">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              name="password"
              value={password}
              placeholder="Enter your password"
              onChange={handleOnChange}
              minLength={8}
              required
            />
          </div>

          <button
            className="signup-submit-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

      </div>
    </div>

    <ToastContainer position="bottom-left" />

  </div>
);
}

export default Signup;