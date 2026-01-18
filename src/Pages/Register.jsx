import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const [show, setShow] = useState(false);
  const [hover1, setHover1] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  return (
    <div className="flex justify-center items-center w-full">
      <form
        onSubmit={handleSubmit}
        className="
          border-2 border-blue-400 flex flex-col rounded-3xl p-5 bg-black
          relative gap-8 w-full max-w-sm sm:w-80
          shadow-2xl shadow-blue-600
          lg:left-0
        "
      >
        <h1 className="text-3xl font-dancing text-center">
          Admission Form
        </h1>

        {/* Name */}
        <h3 className="absolute top-15 left-7 font-dancing">Name</h3>
        <input
          type="text"
          placeholder="Alex"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-blue-400 outline-none rounded-2xl p-5 w-full focus:border-blue-300 transition-all duration-700 focus:scale-97"
        />

        {/* Email */}
        <h3 className="absolute top-40 left-7 font-dancing">Email</h3>
        <input
          type="email"
          placeholder="your@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-blue-400 outline-none rounded-2xl p-5 w-full focus:border-blue-300 transition-all duration-700 focus:scale-97"
        />

        {/* Password */}
        <h3 className="absolute top-65 left-7 font-dancing">Password</h3>
        <input
          type={show ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-blue-400 outline-none rounded-2xl p-5 w-full focus:border-blue-300 transition-all duration-700 focus:scale-97"
        />

        {/* Eye */}
        <span
          className="
            flex w-10 h-10 absolute top-74 right-5
            sm:left-60
            justify-center items-center cursor-pointer
            active:scale-90 transition-all
          "
          onClick={() => setShow(!show)}
        >
          {show ? <Eye /> : <EyeOff />}
        </span>

        {/* Button */}
        <div
          className="border rounded-2xl h-15 border-blue-400 overflow-hidden relative cursor-pointer w-full max-w-xs mx-auto"
          onMouseEnter={() => setHover1(true)}
          onMouseLeave={() => setHover1(false)}
        >
          <button
            type="submit"
            className={`rounded-2xl h-15 z-10 relative transition-all duration-700 w-full sm:w-70 font-dancing ${
              hover1 ? "text-red-700 scale-125 font-bold" : ""
            }`}
          >
            Admit
          </button>

          <div
            className={`rounded-2xl h-15 bg-blue-400 relative -top-15 transition-all duration-700 ${
              hover1 ? "left-40 scale-125 opacity-100" : "left-90 opacity-0"
            }`}
          />

          <div
            className={`rounded-2xl h-15 bg-blue-400 relative -top-30 transition-all duration-700 ${
              hover1 ? "-left-37 scale-125 opacity-100" : "-left-90 opacity-0"
            }`}
          />
        </div>
      </form>
    </div>
  );
}
