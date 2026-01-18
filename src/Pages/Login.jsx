import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router";

export default function Login() {
  const [show, setShow] = useState(false);
  const [hover, setHover] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4">
      <form
        onSubmit={handleSubmit}
        className="
          border-2 border-blue-400 flex flex-col rounded-3xl p-5 bg-black
          relative gap-8 w-full max-w-sm sm:w-80
          shadow-2xl shadow-blue-600
        "
      >
        <h1 className="text-3xl font-dancing text-center">
          Login
        </h1>

        {/* Email */}
        <h3 className="absolute top-15 left-7 font-dancing">Email</h3>
        <input
          type="email"
          placeholder="your@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            border border-blue-400 outline-none rounded-2xl p-5 w-full
            focus:border-blue-300 transition-all duration-700 focus:scale-97
          "
        />

        {/* Password */}
        <h3 className="absolute top-40 left-7 font-dancing">Password</h3>
        <input
          type={show ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="
            border border-blue-400 outline-none rounded-2xl p-5 w-full
            focus:border-blue-300 transition-all duration-700 focus:scale-97
          "
        />

        {/* Eye Toggle */}
        <span
          className="
            flex w-10 h-10 absolute top-50 right-5 sm:left-60
            justify-center items-center cursor-pointer
            active:scale-90 transition-all
          "
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? <Eye /> : <EyeOff />}
        </span>

        {/* Login Button */}
        <div
          className="border rounded-2xl h-15 border-blue-400 overflow-hidden relative cursor-pointer w-full max-w-xs mx-auto"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <button
            type="submit"
            className={`rounded-2xl h-15 z-10 relative transition-all duration-700 w-full sm:w-70 font-dancing ${
              hover ? "text-red-700 scale-125 font-bold" : ""
            }`}
          >
            Login
          </button>

          <div
            className={`rounded-2xl h-15 bg-blue-400 relative -top-15 transition-all duration-700 ${
              hover ? "left-40 scale-125 opacity-100" : "left-90 opacity-0"
            }`}
          />

          <div
            className={`rounded-2xl h-15 bg-blue-400 relative -top-30 transition-all duration-700 ${
              hover ? "-left-37 scale-125 opacity-100" : "-left-90 opacity-0"
            }`}
          />
        </div>

        {/* Get Admission */}
        <p className="text-center text-sm font-dancing text-gray-400">
          New here?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-blue-400 cursor-pointer hover:underline hover:text-blue-300 transition-all"
          >
            Get Admission
          </span>
        </p>
      </form>
    </div>
  );
}
