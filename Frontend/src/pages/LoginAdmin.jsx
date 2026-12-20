import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/LoginAdmin.css";
import {
  GraduationCap,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  HelpCircle,
} from "lucide-react";

const LoginAdmin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const navigate = useNavigate();

  // Load saved username if rememberMe was previously set
  useEffect(() => {
    const savedUser = localStorage.getItem("saved_portal_user");
    if (savedUser) {
      setUsername(savedUser);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (!cleanUser || !cleanPass) {
      setError("Please enter both username and password.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // 1. Try authenticating with backend API
      let authSuccess = false;
      let userRole = null;
      let userData = null;

      try {
        const response = await fetch("http://localhost:3000/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: cleanUser, password: cleanPass }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          authSuccess = true;
          userRole = data.role;
          userData = data.user;
          if (data.token) {
            localStorage.setItem("authToken", data.token);
          }
        } else {
          setError(data.message || "Invalid credentials. Please try again.");
          setLoading(false);
          return;
        }
      } catch (backendError) {
        // 2. Fallback to client-side credential verification if backend is offline
        console.warn("Backend unavailable, using local authentication fallback.", backendError);

        const clientCreds = {
          admin: { pass: "admin123", role: "admin", name: "Karthiban R", id: "ADM001" },
          user: { pass: "user123", role: "user", name: "Bharathi", id: "001" },
        };

        const foundUser = clientCreds[cleanUser.toLowerCase()];
        if (foundUser && foundUser.pass === cleanPass) {
          authSuccess = true;
          userRole = foundUser.role;
          userData = { username: cleanUser, role: foundUser.role, name: foundUser.name, id: foundUser.id };
          localStorage.setItem("authToken", `mock_jwt_${foundUser.role}_${Date.now()}`);
        } else {
          setError("Invalid credentials. Please verify your username and password.");
          setLoading(false);
          return;
        }
      }

      if (authSuccess && userRole) {
        // Handle remember me
        if (rememberMe) {
          localStorage.setItem("saved_portal_user", cleanUser);
        } else {
          localStorage.removeItem("saved_portal_user");
        }

        // Store user role and profile details
        localStorage.setItem("userRole", userRole);
        if (userData) {
          localStorage.setItem("portalUser", JSON.stringify(userData));
        }

        if (typeof onLogin === "function") {
          onLogin(userRole);
        }

        // Dynamic routing based on role
        if (userRole === "admin") {
          navigate("/adashboard");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      console.error("Login exception:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-stage">
      {/* ── Main Unified Login Card ── */}
      <section className="login-card" aria-labelledby="login-heading">
        {/* Brand Header */}
        <div className="brand-header">
          <div className="brand-badge-icon">
            <GraduationCap size={24} />
          </div>
          <div className="brand-details">
            <h2 className="brand-title">
              SIET <span>Portal</span>
            </h2>
            <span className="brand-subtitle">Academic Management System</span>
          </div>
        </div>

        {/* Welcome Section */}
        <h1 className="welcome-title" id="login-heading">Welcome back</h1>
        <p className="welcome-desc">
          Sign in with your credentials to access your personalized dashboard.
        </p>

        {/* Error Notification */}
        {error && (
          <div className="error-banner" role="alert">
            <AlertCircle size={17} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Unified Login Form */}
        <form onSubmit={handleLogin} noValidate>
          {/* Username / ID field */}
          <div className="form-group">
            <label className="form-label" htmlFor="portal-username">
              Username or ID
            </label>
            <div className="input-container">
              <User size={18} className="input-lead-icon" />
              <input
                id="portal-username"
                type="text"
                className="form-input"
                placeholder="e.g. your username or ID"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError("");
                }}
                required
                autoComplete="username"
                autoFocus
                spellCheck="false"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="form-group">
            <label className="form-label" htmlFor="portal-password">
              Password
            </label>
            <div className="input-container">
              <Lock size={18} className="input-lead-icon" />
              <input
                id="portal-password"
                type={showPw ? "text" : "password"}
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-pw-btn"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember me & Help link */}
          <div className="form-options">
            <label className="remember-label">
              <input
                type="checkbox"
                className="remember-checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="help-link"
              onClick={() => setShowHelpModal(true)}
            >
              <HelpCircle size={14} />
              Need Help?
            </button>
          </div>

          {/* Submit Action */}
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <>
                <div className="btn-spinner" />
                <span>Verifying credentials…</span>
              </>
            ) : (
              <>
                <span>Sign In to Portal</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Security & System Info Footer */}
        <div className="card-footer">
          <span>
            <ShieldCheck size={14} color="#38bdf8" />
            256-bit Encrypted Access • SIET Academic Network
          </span>
        </div>
      </section>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="modal-overlay" onClick={() => setShowHelpModal(false)}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="help-heading" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">
              <Sparkles size={18} color="#38bdf8" />
              <span id="help-heading">Portal Access Assistance</span>
            </div>
            <div className="modal-body">
              <p>
                Please enter your registered college credentials. The system automatically
                verifies your identity and routes you to your authorized portal.
              </p>
              <br />
              <p>
                If you have forgotten your password or require access recovery, please contact
                the SIET IT Support Desk or your departmental administrator.
              </p>
            </div>
            <button
              type="button"
              className="modal-btn"
              onClick={() => setShowHelpModal(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default LoginAdmin;
