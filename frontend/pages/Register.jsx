import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/register", form);
      alert("Registered Successfully ");
      navigate("/login");
    } catch (err) {
      alert("Error ");
      console.log(err);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-r from-blue-400 to-purple-500">

      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-80"
      >
        <h2 className="text-2xl font-bold mb-4 select-none text-white text-center">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full p-2 mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-2 mb-3 rounded"
          onChange={handleChange}
          required
        />

        <button
          className="w-full bg-blue-600 text-white select-none p-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}