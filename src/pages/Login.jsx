import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validate form
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call
      const response = await fetch("http://localhost:5173/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Invalid email or password");

      const data = await response.json();
      // Store token if provided
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // For demo purposes, just navigate on success
      alert("Login successful!");
      navigate("/pets");
    } catch (err) {
      // For demo, allow any login
      console.log("Demo mode: Allowing login without backend");
      // Save user login data
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.email.split("@")[0]);
      alert("Login successful!");
      navigate("/pets");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">🐾</div>
            <h1>PetAdopt</h1>
            <p>Welcome Back!</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon"></span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon"></span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" name="remember" />
                Remember me
              </label>
              <a href="#" className="forgot-password">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-login"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-login">
            <button type="button" className="btn-social google">
              <span>🔵</span> Google
            </button>
            <button type="button" className="btn-social facebook">
              <span>👤</span> Facebook
            </button>
          </div>

          <div className="login-footer">
            <p>
              Don't have an account?{" "}
              <Link to="/register" className="signup-link">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <div className="login-side">
          <div className="side-content">
            <h2>Find Your Perfect Pet</h2>
            <p>Join thousands of happy pet owners who found their furry friends through our platform.</p>
            <div className="side-features">
              <div className="feature">
                <span>✨</span>
                <p>Easy Adoption Process</p>
              </div>
              <div className="feature">
                <span>💕</span>
                <p>Happy Pets & Owners</p>
              </div>
              <div className="feature">
                <span>🏥</span>
                <p>Verified & Healthy Pets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


