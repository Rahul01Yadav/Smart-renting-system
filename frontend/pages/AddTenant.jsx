

import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddTenant() {
  const navigate = useNavigate();
  

  const [form, setForm] = useState({
    name: "",
    room: "",
    phone: "",
    email: "",
    seconds: 60,
    due_date: ""
  });
const { apartmentId } = useParams();

if (!apartmentId) {
  return <div>Invalid apartment </div>;
}
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getDueDate = () => {
    
    if (form.due_date) {
      return new Date(form.due_date);
    }

    
    return new Date(Date.now() + form.seconds * 1000);
  };

  
  const handleSubmit = async () => {
    try {
      const due_date = getDueDate();

      await axios.post(
  `http://localhost:5000/tenants/${apartmentId}`,
  {
    name: form.name,
    room: form.room,
    phone: form.phone,
    email: form.email,
    due_date
  }
);

      alert("Tenant Added ");
      navigate(`/apartment/${apartmentId}`);

    } catch (err) {
      console.log(err);
      alert("Error adding tenant ");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-500 to-purple-600">

        <div className="bg-white p-8 rounded-2xl shadow-xl w-96 flex flex-col gap-4">

          <h2 className="text-2xl font-bold text-center">
            Add Tenant 
          </h2>

          
          <input
            name="name"
            placeholder="Name"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          
          <input
            name="room"
            placeholder="Room No"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          
          <input
            name="phone"
            placeholder="Phone"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          
          <input
            name="email"
            placeholder="Email"
            className="p-2 border rounded"
            onChange={handleChange}
          />

         
          <label className="text-sm">Select Due Date & Time</label>
          <input
            type="datetime-local"
            name="due_date"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          
          <label className="text-sm">OR Set Seconds (Demo)</label>
          <input
            type="number"
            name="seconds"
            placeholder="Seconds (for demo)"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Add Tenant 
          </button>

        </div>
      </div>
    </>
  );
}