
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AddApartment() {
  const [data, setData] = useState({
    name: "",
    location: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      if (!data.name) {
        return alert("Apartment name required ");
      }

      await axios.post("http://localhost:5000/apartment", data);

      alert("Apartment Added ");
      navigate("/"); 

    } catch (err) {
      console.log(err);
      alert("Error adding apartment ");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 flex justify-center">
        <div className="backdrop-blur-lg bg-white/30 shadow-xl rounded-2xl p-6 w-full max-w-md flex flex-col gap-4">

          <h2 className="text-xl font-bold text-center">
            Add Apartment 
          </h2>

          <input
            placeholder="Apartment Name"
            className="p-2 border rounded"
            onChange={e => setData({ ...data, name: e.target.value })}
          />

          <input
            placeholder="Location (optional)"
            className="p-2 border rounded"
            onChange={e => setData({ ...data, location: e.target.value })}
          />

          <button
            className="bg-blue-500 text-white p-2 rounded mt-2 hover:bg-blue-600"
            onClick={handleSubmit}
          >
            Add Apartment 
          </button>

        </div>
      </div>
    </>
  );
}
