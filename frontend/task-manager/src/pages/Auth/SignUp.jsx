import React, { useState, useEffect } from "react";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUpload,
} from "react-icons/fi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../../components/Layouts/AuthLayout";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteToken, setInviteToken] = useState("");
  const [accountType, setAccountType] = useState("member");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get("type");
    if (type === "admin") {
      setAccountType("admin");
    } else {
      setAccountType("member");
    }
  }, [location.search]);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (accountType === "admin" && !inviteToken.trim()) {
      setError("Admin registration requires an invite token.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email,
          password,
          adminInviteToken: accountType === "admin" ? inviteToken.trim() : "",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to sign up. Please try again.");
        setLoading(false);
        return;
      }

      localStorage.setItem("userInfo", JSON.stringify(data));
      if (data.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[80%] h-full flex flex-col justify-center">
        <div className="max-w-3xl w-full mx-auto space-y-8">
          <div className="space-y-3">
            <h3 className="text-3xl font-semibold text-slate-950">
              Create an Account
            </h3>
            <p className="text-sm text-slate-600">
              Join us today by entering your details below.
            </p>
          </div>

          <div className="flex justify-center lg:justify-start">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
              <FiUser className="text-4xl text-slate-400" />
              <button
                type="button"
                className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-[#1368ec33] transition hover:bg-[#0f56d9]"
              >
                <FiUpload className="text-[18px]" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSignUp} className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <p className="text-sm font-medium text-slate-800">Account Type</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("member")}
                  className={`rounded-3xl border px-4 py-3 text-sm font-medium transition ${accountType === "member"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                >
                  Normal User
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType("admin")}
                  className={`rounded-3xl border px-4 py-3 text-sm font-medium transition ${accountType === "admin"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                >
                  Admin
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John"
                className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@gmail.com"
                className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Password</label>
              <div className="flex items-center gap-3 rounded-3xl border border-slate-300 bg-white px-4 py-3 transition focus-within:border-primary">
                <FiLock className="text-slate-400 text-lg" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 Characters"
                  className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-slate-400 transition hover:text-slate-700"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {accountType === "admin" && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-800">Admin Invite Token</label>
                <input
                  type="text"
                  value={inviteToken}
                  onChange={(e) => setInviteToken(e.target.value)}
                  placeholder="6 Digit Code"
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary"
                  required={accountType === "admin"}
                />
              </div>
            )}

            {error && (
              <div className="sm:col-span-2">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-3xl bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#1368ec33] transition duration-200 hover:bg-[#0f56d9] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing up..." : "Sign Up"}
              </button>
            </div>
          </form>

          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-primary transition hover:text-[#0f56d9]"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;