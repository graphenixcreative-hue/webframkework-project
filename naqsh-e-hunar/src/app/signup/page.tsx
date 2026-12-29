
"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const password = data.get("password");
    const confirmPassword = data.get("confirmPassword");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage("Form submitted! Account registration is not connected yet.");
  }

  return (
    <main className="min-h-screen bg-[#F2EEE9] px-5 py-14">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-sm bg-[#FAF9F6] shadow-lg md:grid-cols-2">

        {/* Brand Section */}
        <div className="flex flex-col justify-center bg-[#4A0711] px-8 py-14 text-[#F7EBD5] md:px-12">
          <p className="text-xs tracking-[0.3em] text-[#B69A65]">
            NAQSH-E-HUNAR
          </p>

          <h1 className="serif mt-8 text-4xl leading-tight md:text-5xl">
            Jewellery That
            <br />
            Tells Your Story.
          </h1>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[#E8DCCB]">
            Discover beautiful jewellery and create personalized
            pieces that reflect your unique style.
          </p>

          <div className="mt-12 h-px w-20 bg-[#B69A65]" />

          <p className="mt-5 text-xs tracking-widest text-[#B69A65]">
            THE BEAUTY OF BEING UNIQUE
          </p>
        </div>

        {/* Signup Form */}
        <div className="px-7 py-12 md:px-12">
          <div className="mb-8">
            <p className="text-xs tracking-[0.25em] text-[#A18455]">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="serif mt-3 text-3xl text-[#4A0711]">
              Sign Up
            </h2>

            <p className="mt-2 text-sm text-[#77736E]">
              Join Naqsh-e-Hunar and explore your style.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm text-[#211719]">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                required
                className="w-full border border-[#E9E5DF] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A18455]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#211719]">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full border border-[#E9E5DF] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A18455]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#211719]">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
                className="w-full border border-[#E9E5DF] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A18455]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#211719]">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                minLength={8}
                required
                className="w-full border border-[#E9E5DF] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A18455]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#211719]">
                Confirm Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                minLength={8}
                required
                className="w-full border border-[#E9E5DF] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A18455]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#77736E]">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="accent-[#4A0711]"
              />
              Show password
            </label>

            <button
              type="submit"
              className="w-full bg-[#4A0711] py-3.5 text-xs tracking-[0.2em] text-[#F7EBD5] transition hover:bg-[#651421]"
            >
              CREATE ACCOUNT
            </button>

            {message && (
              <p role="status" className="text-sm text-[#4A0711]">
                {message}
              </p>
            )}
          </form>

          <p className="mt-7 text-center text-sm text-[#77736E]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#4A0711] underline underline-offset-4"
            >
              Log In
            </Link>
          </p>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-xs tracking-widest text-[#A18455] hover:text-[#4A0711]"
            >
              ← BACK TO HOME
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
