
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function StaffLoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<"admin" | "employee">("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter both your username and password.");
      return;
    }

    setError("");

    // Frontend demonstration only. Real authentication will be added later.
    if (role === "admin") {
      router.push("/management");
    } else {
      router.push("/employee");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F2E9] px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#777064] transition-colors hover:text-[#171717]"
        >
          <ArrowLeft size={16} />
          Back to Nagar website
        </Link>

        <div className="rounded-2xl border border-[#DED8C9] bg-[#FAF8F2] p-7 shadow-sm sm:p-9">
          <div className="mb-8 text-center">
            <h1 className="font-serif text-5xl text-[#171717]">Nagar</h1>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#777064]">
              Sarees &amp; Stitches
            </p>

            <div className="mx-auto my-6 h-px w-16 bg-[#E8B923]" />

            <div className="flex items-center justify-center gap-2">
              <LockKeyhole size={18} className="text-[#A18432]" />
              <h2 className="text-xl font-semibold text-[#171717]">
                Staff Login
              </h2>
            </div>

            <p className="mt-2 text-sm text-[#777064]">
              Sign in to access your Nagar workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Select your role
              </label>

              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F0EBDD] p-1">
                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    role === "admin"
                      ? "bg-[#E8B923] text-[#171717] shadow-sm"
                      : "text-[#777064] hover:text-[#171717]"
                  }`}
                >
                  Admin / Owner
                </button>

                <button
                  type="button"
                  onClick={() => setRole("employee")}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    role === "employee"
                      ? "bg-[#E8B923] text-[#171717] shadow-sm"
                      : "text-[#777064] hover:text-[#171717]"
                  }`}
                >
                  Employee
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium"
              >
                Username or email
              </label>

              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
                className="w-full rounded-lg border border-[#DED8C9] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#B18A12] focus:ring-2 focus:ring-[#E8B923]/20"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#DED8C9] bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#B18A12] focus:ring-2 focus:ring-[#E8B923]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777064] hover:text-[#171717]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#E8B923] px-5 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#D9AA17]"
            >
              Sign in to workspace
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-relaxed text-[#8A8376]">
            Staff access only. If you need access, please contact the Nagar
            administrator.
          </p>
        </div>

        <p className="mt-5 text-center text-xs text-[#8A8376]">
          &copy; Nagar · Sarees &amp; Stitches
        </p>
      </div>
    </main>
  );
}
