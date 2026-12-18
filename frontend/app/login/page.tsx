"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";
import { motion } from "motion/react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const ADMIN_EMAILS = new Set(["admin@nagarboutique.example"]);

export default function StaffLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedUser = username.trim().toLowerCase();
    if (!trimmedUser || !password.trim()) {
      setError("Please enter both your email and password.");
      return;
    }

    setError("");

    // Frontend demonstration only: specific admin email opens Admin view; any other email opens Employee view.
    if (ADMIN_EMAILS.has(trimmedUser)) {
      router.push("/management?role=admin");
    } else {
      router.push("/management?role=employee");
    }
  }

  return (
    <main className="grid min-h-screen w-full bg-paper text-ink lg:grid-cols-12">
      {/* Left Editorial Brand Panel */}
      <aside className="hidden flex-col justify-between bg-ink p-12 text-paper lg:col-span-5 lg:flex xl:p-16">
        <Link
          href="/"
          className="flex w-fit flex-col items-start text-paper transition-opacity hover:opacity-85"
        >
          <span className="font-serif text-[46px] font-normal leading-none tracking-[1px]">
            Nagar
          </span>
          <span className="mt-1.5 font-sans text-[10px] font-normal uppercase leading-none tracking-[2.5px] text-paper/75">
            SAREES &amp; STITCHES
          </span>
        </Link>

        <div className="my-auto flex flex-col gap-6 py-10">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-paper/15">
            <Image
              src="/images/brand-story-craft.png"
              alt="Nagar tailoring studio"
              fill
              priority
              sizes="40vw"
              className="object-cover opacity-90"
            />
          </div>

          <blockquote className="font-serif text-3xl font-normal leading-[1.2] text-paper">
            &ldquo;Thoughtful tailoring begins with calm preparation.&rdquo;
          </blockquote>
        </div>

        <p className="font-sans text-xs tracking-[1.5px] uppercase text-paper/60">
          Internal boutique &amp; tailoring workspace
        </p>
      </aside>

      {/* Right Login Form Panel */}
      <section className="flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-7 lg:px-20 lg:py-14">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-muted-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Nagar website
          </Link>

          <span className="font-serif text-2xl text-ink lg:hidden">Nagar</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="mx-auto my-auto w-full max-w-md py-10"
        >
          <div className="mb-8 flex flex-col items-start gap-3">
            <div className="inline-flex items-center gap-2 rounded-[4px] bg-mustard-tint px-3 py-1.5">
              <LockKeyhole
                className="size-3.5 text-mustard-deep"
                aria-hidden="true"
              />
              <span className="font-sans text-xs font-semibold uppercase tracking-[1.8px] text-ink">
                Staff Portal
              </span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.1] text-ink sm:text-5xl">
              Welcome back.
            </h1>

            <p className="font-sans text-[15px] leading-[1.6] text-muted-ink">
              Sign in with your Nagar credentials to open your workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6" noValidate>
            <div>
              <label
                htmlFor="username"
                className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
              >
                Username or email
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="e.g. farah@nagarboutique.example"
                className="w-full rounded-[4px] border border-ink/25 bg-white px-4 py-3.5 font-sans text-[15px] text-ink placeholder:text-muted-ink/65 transition focus:border-ink focus:ring-2 focus:ring-mustard/30 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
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
                  className="w-full rounded-[4px] border border-ink/25 bg-white px-4 py-3.5 pr-12 font-sans text-[15px] text-ink placeholder:text-muted-ink/65 transition focus:border-ink focus:ring-2 focus:ring-mustard/30 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 p-1 text-muted-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="size-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[4px] border border-destructive/30 bg-destructive/10 px-3.5 py-3 font-sans text-sm text-destructive"
              >
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-mustard px-6 py-3.5 font-sans text-sm font-semibold text-ink transition-colors hover:bg-mustard/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>Sign in to workspace</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </form>

          <p className="mt-7 border-t border-ink/15 pt-5 font-sans text-xs leading-relaxed text-muted-ink">
            Staff access only. Need help signing in? Contact your store
            coordinator.
          </p>
        </motion.div>

        <p className="font-sans text-xs text-muted-ink">
          &copy; Nagar &middot; Sarees &amp; Stitches
        </p>
      </section>
    </main>
  );
}
