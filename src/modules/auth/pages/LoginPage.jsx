import { useLoginForm } from "../hooks/useLoginForm";
import "../styles/LoginPage.css";

export default function LoginPage() {
  const form = useLoginForm();

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-form-section">
          <div className="login-logo" aria-label="COCOCARA">
            <span className="logo-icon" aria-hidden="true">⏻</span>
            <span className="logo-text">ModOne</span>
          </div>

          <div className="login-heading">
            <h1>Welcome Back !</h1>
            <p>Enter your Email and Password to continue</p>
          </div>

          {form.error && (
            <div className="login-error" role="alert">
              {form.error}
            </div>
          )}

          <form onSubmit={form.submit}>
            <div className="form-group">
              <label htmlFor="email">Enter Email</label>
              <input
                id="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => form.setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Enter Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={form.showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => form.setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={form.toggleShowPassword}
                  aria-label={form.showPassword ? "Hide password" : "Show password"}
                  aria-pressed={form.showPassword}
                >
                  {form.showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={(e) => form.setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <button type="button" className="forgot-password" onClick={form.forgotPassword}>
                Forgot Password?
              </button>
            </div>

            <button className="login-button" type="submit" disabled={form.loading}>
              {form.loading ? "Please Wait..." : "Login"}
            </button>
          </form>
        </div>

        {/* Decorative CSS background: not downloaded when hidden on small screens */}
        <div className="login-image-section" aria-hidden="true" />
      </section>
    </main>
  );
}
