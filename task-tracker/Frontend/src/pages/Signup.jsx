import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiCamera,
  FiEye,
  FiEyeOff,
  FiGlobe,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";

import api from "../helpers/api.js";
import { saveToken } from "../utils/auth.js";
import { redirectToTodoPage } from "../utils/redirectToTodoPage.js";
import { auth, isFirebaseConfigured, provider } from "../helpers/firebase.js";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    country: "",
    avatar: "",
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Full name is required.";
    if (!form.email.trim()) return "Email address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return "Enter a valid email address.";
    if (!form.password.trim()) return "Password is required.";
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      return "Password must be at least 8 characters and include a letter and number.";
    }
    if (!form.country.trim()) return "Country is required.";

    return "";
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage("Please upload a JPG, PNG, or WEBP image.");
      return;
    }

    const maxSize = 300 * 1024;

    if (file.size > maxSize) {
      setErrorMessage("Profile photo must be less than 300 KB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const imageDataUrl = reader.result;

      setAvatarPreview(imageDataUrl);

      // Important:
      // Do not send Base64 image to backend right now.
      // This avoids 413 Payload Too Large.
      // Later we can add Cloudinary/Multer and send only an image URL.
      updateField("avatar", "");

      setErrorMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/signup", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        country: form.country.trim(),
        avatar: form.avatar,
      });

      saveToken(res.data.token, rememberMe);
      await redirectToTodoPage(navigate);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setErrorMessage("");

    if (!isFirebaseConfigured) {
      setErrorMessage("Google signup is not configured yet.");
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
        "auth/popup-closed-by-user": "Google sign-up was cancelled.",
        "auth/popup-blocked": "Your browser blocked the Google sign-in popup. Allow popups and try again.",
        "auth/unauthorized-domain": "This domain is not authorized in Firebase Authentication.",
        "auth/operation-not-allowed": "Enable Google as a sign-in provider in Firebase Authentication.",
      };
      setErrorMessage(firebaseMessages[error.code] || error.response?.data?.message || "Google signup failed. Check the Firebase configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex items-center justify-center px-5 py-10">
          <div className="w-full max-w-lg">
            <div className="mb-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Start organizing
              </p>

              <h2 className="text-4xl font-black tracking-tight text-slate-950">
                Create your workspace
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Set up your account and begin managing your projects with a
                focused task workflow.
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

              <div className="mb-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white text-slate-400 ring-1 ring-slate-200">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FiCamera className="text-2xl" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-800">
                    Profile photo{" "}
                    <span className="font-medium text-slate-400">
                      (optional)
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Upload JPG, PNG, or WEBP. Max 300 KB.
                  </p>

                  <label className="mt-3 inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100">
                    Upload photo
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full name <span className="text-red-500">*</span>
                  </label>

                  <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                    <FiUser className="mr-3 text-lg text-slate-400" />

                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Country <span className="text-red-500">*</span>
                  </label>

                  <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                    <FiGlobe className="mr-3 text-lg text-slate-400" />

                    <input
                      type="text"
                      placeholder="India"
                      value={form.country}
                      onChange={(e) => updateField("country", e.target.value)}
                      className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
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

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>

                <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                  <FiLock className="mr-3 text-lg text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    onChange={(e) => updateField("password", e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400"
                    required
                    minLength={6}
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

              <div className="my-5 flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creating account..." : "Create account"}
                {!loading && <FiArrowRight />}
              </button>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-medium text-slate-400">or</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FcGoogle className="text-2xl" />
                Continue with Google
              </button>

              <p className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/"
                  className="font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </section>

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
                Build your workflow
              </p>

              <h2 className="text-5xl font-black leading-tight tracking-tight">
                Create a calmer way to manage every task.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-300">
                Organize projects, create tasks, move work through progress
                stages, and keep your priorities visible.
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
      </div>
    </main>
  );
};

export default Signup;
