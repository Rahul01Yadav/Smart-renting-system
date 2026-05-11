import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", data);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      alert("Invalid credentials ");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-r from-blue-400 to-purple-500">

      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-80 flex flex-col gap-4">

        <h2 className="text-2xl font-bold text-white text-center">Login</h2>

        <input
          className="p-2 rounded"
          placeholder="Email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          className="p-2 rounded"
          placeholder="Password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          className="bg-blue-600 text-white select-none cursor-pointer p-2 rounded"
          onClick={login}
        >
          Login
        </button>

        <p className="text-white text-sm select-none text-center">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="underline select-none cursor-pointer"
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}