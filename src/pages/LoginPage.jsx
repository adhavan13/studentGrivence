import { useState } from "react";
import RoleToggle from "../components/auth/RoleToggle";
import LoginForm from "../components/auth/LoginForm";

/**
 * Main Login Page Component
 * Provides authentication interface for both students and admins
 */
function LoginPage({ onLoginSuccess }) {
  // State for active role (student or admin)
  const [activeRole, setActiveRole] = useState("student");
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  /**
   * Mock login handler - simulates API authentication
   * In production, this would make an actual API call
   */
  const handleLogin = async (formData) => {
    setIsLoading(true);
    setLoginError("");

    // Simulate API call delay
    setTimeout(() => {
      // Mock credentials for demo purposes
      const mockCredentials = {
        student: { email: "student@university.edu", password: "student123" },
        admin: { email: "admin@university.edu", password: "admin123" },
      };

      const validCredentials = mockCredentials[activeRole];

      // Check credentials
      if (
        formData.email === validCredentials.email &&
        formData.password === validCredentials.password
      ) {
        // Successful login
        console.log("Login successful:", {
          role: activeRole,
          email: formData.email,
          rememberMe: formData.rememberMe,
        });

        // Call parent callback with user data
        onLoginSuccess({
          role: activeRole,
          email: formData.email,
          name: activeRole === "admin" ? "Admin User" : "Asha Rao",
        });
      } else {
        // Failed login
        setLoginError("Invalid email or password. Please try again.");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      {/* Background decorative elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-teal-100 opacity-40 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-100 opacity-40 blur-3xl" />
      </div>

      {/* Main login card */}
      <div className="w-full max-w-md">
        <div className="space-y-6 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200/80 backdrop-blur sm:p-10">
          {/* Portal branding */}
          <div className="text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30">
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3 8.5 12 4l9 4.5L12 13 3 8.5Z" />
                <path d="M7 10.5V14c0 1.8 2.2 3.3 5 3.3s5-1.5 5-3.3v-3.5" />
              </svg>
            </div>
            <h1 className="font-heading text-2xl font-bold text-slate-900">
              Student Grievance Portal
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Sign in to access your dashboard
            </p>
          </div>

          {/* Role toggle (Student/Admin) */}
          <RoleToggle activeRole={activeRole} onRoleChange={setActiveRole} />

          {/* Login form */}
          <LoginForm
            role={activeRole}
            onSubmit={handleLogin}
            isLoading={isLoading}
            error={loginError}
          />

          {/* Demo credentials hint */}
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="flex gap-3">
              <div className="shrink-0 text-blue-600">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
              </div>
              <div className="text-xs text-blue-900">
                <p className="font-semibold">Demo Credentials</p>
                <div className="mt-2 space-y-1 font-mono text-blue-800">
                  <p>
                    <span className="font-semibold">Student:</span>{" "}
                    student@university.edu / student123
                  </p>
                  <p>
                    <span className="font-semibold">Admin:</span>{" "}
                    admin@university.edu / admin123
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer links */}
          <div className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
            <p>
              Need help?{" "}
              <button
                type="button"
                className="font-medium text-teal-600 hover:text-teal-700 hover:underline"
              >
                Contact Support
              </button>
            </p>
          </div>
        </div>

        {/* Privacy footer */}
        <p className="mt-6 text-center text-xs text-slate-500">
          By signing in, you agree to our{" "}
          <button type="button" className="underline hover:text-slate-700">
            Terms of Service
          </button>{" "}
          and{" "}
          <button type="button" className="underline hover:text-slate-700">
            Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
