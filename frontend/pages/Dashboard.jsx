
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.09,
      type: "spring",
      stiffness: 120,
      damping: 16,
    },
  }),
};


export default function Dashboard() {
  const [apts, setApts] = useState([]);
  const navigate = useNavigate();


  const fetchApts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/apartment"); 
      setApts(res.data);
    } catch (err) {
      console.log("Fetch apartments error ", err);
    }
  };

  
  const deleteApartment = async (e, id, name) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      `Delete apartment "${name}"?`
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/apartment/${id}`);

      
      setApts((prev) => prev.filter((a) => a._id !== id));
      

    } catch (err) {
      console.error("Delete failed ", err);
      alert("Failed to delete apartment");
    }
  };

  useEffect(() => {
    fetchApts();
  }, []);

  

return (
  <>
    <Navbar type="home" />

    <div className="p-6 bg-gray-50 min-h-screen">

      {apts.length === 0 ? (
        <div className="text-center text-gray-500 mt-16">
          <div className="text-lg font-medium">No apartments yet</div>
          <div className="text-sm mt-1">
            Add your first apartment from the navbar
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 ">

          {apts.map((a, i) => (
            
            <motion.div
              key={a._id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{
                scale: 1.03,
                y: -4,
              }}
              onClick={() => navigate(`/apartment/${a._id}`)}
              className="
                relative cursor-pointer rounded-2xl p-5
                bg-gray-100 border border-gray-200
                shadow-sm hover:shadow-md transition
              "
            >

             
              <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-linear-to-r from-blue-300 via-blue-400 to-blue-500" />

             
              <h2 className="text-lg font-semibold text-gray-800">
                {a.name}
              </h2>

            
              <div className="mt-4  space-y-2 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Total Tenants</span>
                  <span className="text-gray-800 font-medium">
                    {a.total || 0}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Paid</span>
                  <span className="text-green-600 font-medium">
                    {a.paid || 0}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Due</span>
                  <span className="text-red-500 font-medium">
                    {a.due || 0}
                  </span>
                </div>
              </div>

             
              <div className="mt-4 flex gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-300"></span>
                <span className="w-2 h-2 rounded-full bg-green-300"></span>
                <span className="w-2 h-2 rounded-full bg-red-300"></span>
              </div>

            
              <button
                onClick={(e) => deleteApartment(e, a._id, a.name)}
                className="
                  absolute top-3 right-3 text-xs px-2 py-1 rounded-md
                  bg-gray-100 text-gray-500
                  hover:bg-red-50 hover:text-red-600
                  transition
                "
              >
                Delete
              </button>

            </motion.div>
          ))}

        </div>
      )}

    </div>
  </>
);
}