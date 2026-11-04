import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import api from "../helpers/api.js";
import { saveToken } from "../utils/auth.js";
import { redirectToTodoPage } from "../utils/redirectToTodoPage.js";
import { auth, isFirebaseConfigured, provider } from "../helpers/firebase.js";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "",});
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const email = form.email.trim().toLowerCase();
    if (!email || !form.password) {
      setErrorMessage("Email and password are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Enter a valid email address.");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/auth/login", { email, password: form.password });
      saveToken(res.data.token, rememberMe);
      await redirectToTodoPage(navigate);
    } catch (error) {
      setErrorMessage(error.response?.data?.message ||"Unable to sign in. Please check your details."
);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage("");
    if (!isFirebaseConfigured) {
      setErrorMessage("Google login is not configured yet.");
      return;
    }

    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken();
      const res = await api.post("/auth/google", {
        idToken,
      });
      saveToken(res.data.token, rememberMe);
      await redirectToTodoPage(navigate);
    } catch (error) {
      const firebaseMessages = {
        "auth/popup-closed-by-user": "Google sign-in was cancelled.",
        "auth/popup-blocked": "Your browser blocked the Google sign-in popup. Allow popups and try again.",
        "auth/unauthorized-domain": "This domain is not authorized in Firebase Authentication.",
        "auth/operation-not-allowed": "Enable Google as a sign-in provider in Firebase Authentication.",
      };
      setErrorMessage(firebaseMessages[error.code] || error.response?.data?.message || "Google login failed. Check the Firebase configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[1fr_0.95fr]">
        <section className="hidden bg-slate-950 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500 text-lg font-black">
                ✓
              </div>

              <div>
                <h1 className="text-lg font-bold tracking-tight">TaskFlow</h1>
                <p className="text-xs text-slate-400">
                  Project & task workspace
                </p>
              </div>
            </div>

            <div className="mt-20 max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-indigo-300">
                Work with clarity
              </p>

              <h2 className="text-5xl font-black leading-tight tracking-tight">
                Manage projects, tasks, and progress in one focused workspace.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-300">
                A clean productivity dashboard designed to help you organize
                work, track task status, and focus on what matters next.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div>
              <p className="text-2xl font-black">Todo</p>
              <p className="mt-1 text-xs text-slate-400">Plan work</p>
            </div>
            <div>
              <p className="text-2xl font-black">Doing</p>
              <p className="mt-1 text-xs text-slate-400">Track progress</p>
            </div>
            <div>
              <p className="text-2xl font-black">Done</p>
              <p className="mt-1 text-xs text-slate-400">Ship tasks</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Welcome back
              </p>

              <h2 className="text-4xl font-black tracking-tight text-slate-950">
                Sign in to your workspace
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Continue managing your projects, tasks, and daily priorities.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70"
            >
              {errorMessage && (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {errorMessage}
                </div>
              )}

              <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address <span className="text-red-500">*</span>
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                  <FiMail className="mr-3 text-lg text-slate-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                  <FiLock className="mr-3 text-lg text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => updateField("password", e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="ml-3 text-slate-400 transition hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="mb-6 flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign in"}
                {!loading && <FiArrowRight />}
              </button>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-medium text-slate-400">or</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FcGoogle className="text-2xl" />
                Continue with Google
              </button>

              <p className="mt-6 text-center text-sm text-slate-500">
                New to TaskFlow?{" "}
                <Link
                  to="/signup"
                  className="font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Create an account
                </Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
