import { Link } from "react-router-dom";
import Input from "../components/Input";

export default function Register() {
  return (
    <main className="w-full max-w-md px-6 pt-16 pb-8 flex flex-col flex-grow">
      <div className="flex flex-col items-center mb-12">
        <div className="mb-4">
          <img
            src="/logo.png"
            alt="FoodTarsi Logo"
            className="w-20 h-20 object-contain"
          />
        </div>
        <h1 className="headline-lg text-primary tracking-tight text-center">
          Join FoodTarsi
        </h1>
        <p className="body-md text-on-surface-variant text-center mt-2">
          Create your account to start ordering
        </p>
      </div>
      <form className="space-y-4">
        <Input
          id="name"
          label="Full Name"
          placeholder="Juan dela Cruz"
          type="text"
          autoComplete="name"
        />
        <Input
          id="email"
          label="Email"
          placeholder="hello@example.com"
          type="email"
          autoComplete="email"
        />
        <Input
          id="phone"
          label="Phone Number"
          placeholder="09xx xxx xxxx"
          type="tel"
          autoComplete="tel"
        />
        <Input
          id="password"
          label="Password"
          placeholder="Create a password"
          type="password"
          showPasswordToggle
          autoComplete="new-password"
        />
        <div className="flex items-start gap-2 pt-2">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 w-4 h-4 accent-primary cursor-pointer"
          />
          <label htmlFor="terms" className="body-md text-on-surface-variant">
            I agree to the{" "}
            <span className="text-primary hover:underline cursor-pointer">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-primary hover:underline cursor-pointer">
              Privacy Policy
            </span>
          </label>
        </div>
        <Link to="/home" className="btn-primary mt-4">
          Create Account
        </Link>
      </form>
      <div className="flex items-center gap-4 my-8">
        <div className="flex-grow h-px bg-outline-variant/50"></div>
        <span className="label-lg text-on-surface-variant">
          or sign up with
        </span>
        <div className="flex-grow h-px bg-outline-variant/50"></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 h-14 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors active:scale-95 duration-150">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg
              height="20"
              viewBox="0 0 24 24"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              ></path>
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              ></path>
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              ></path>
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              ></path>
            </svg>
          </div>
          <span className="label-lg text-on-surface">Google</span>
        </button>
        <button className="flex items-center justify-center gap-2 h-14 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors active:scale-95 duration-150">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg
              height="20"
              viewBox="0 0 24 24"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.05 20.28c-.96.95-2.22 2.23-3.69 2.23-1.4 0-1.84-.86-3.58-.86-1.74 0-2.22.84-3.58.84-1.41 0-2.6-.96-3.72-2.14-2.58-2.64-3.3-7.2-1.2-10.08 1.02-1.38 2.52-2.28 4.14-2.28 1.26 0 2.2.86 3.04.86.78 0 1.98-.86 3.48-.86 1.44 0 2.64.66 3.48 1.74-2.88 1.62-2.4 5.34.66 6.78-.66 1.74-1.68 3.12-3.03 4.14l.41-.35zM12.03 5.48c-.06-1.92 1.56-3.54 3.42-3.48.18 2.04-1.92 3.72-3.42 3.48z"
                fill="#000000"
              ></path>
            </svg>
          </div>
          <span className="label-lg text-on-surface">Apple</span>
        </button>
      </div>
      <div className="mt-auto text-center pb-4">
        <p className="body-md text-on-surface-variant">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary font-bold ml-1 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
