import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import FormField from "./FormField";
import { loginUser } from "../../Services/authService";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const user = await loginUser(email, password);

      console.log("Logged in user:", user);

      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "decision-maker") {
        navigate("/dashboard/overview");
      } else {
        setError("You are not authorized to access this dashboard.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-1 flex-col items-center justify-center gap-4 px-4 py-8 sm:px-6 md:gap-[clamp(16px,3vh,32px)] md:px-8 md:py-[clamp(16px,4vh,48px)] xl:px-[100px]">
      <Link
        to="/"
        className="flex w-full max-w-[440px] items-center gap-2 text-[13px] text-slate-500 transition-colors hover:text-secondary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to CityLens
      </Link>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-[440px] flex-col gap-[clamp(14px,2.4vh,22px)]"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] font-bold text-secondary">Welcome.</h1>
          <p className="text-[15px] text-slate-500">
            Log in to access your city management dashboard.
          </p>
        </div>

        <FormField
          label="Authority email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="mail@gmail.com"
          icon={Mail}
          autoComplete="username"
          required
        />

        <FormField
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-[13px] text-slate-800">
            <input type="checkbox" className="size-4 accent-primary" />
            Remember me
          </label>

          <button
            type="button"
            className="text-[13px] font-medium text-primary hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-[18px] py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ArrowRight size={18} aria-hidden="true" />
          {loading ? "Logging in..." : "Log in"}
        </button>

        <p className="text-center text-[13px] font-semibold text-primary">
          Authorized city personnel only.
        </p>
      </form>

      <p className="text-center text-xs text-slate-500">
        Your information stays private and secure.
      </p>
    </main>
  );
}
