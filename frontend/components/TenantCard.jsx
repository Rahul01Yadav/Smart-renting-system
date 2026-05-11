import { useState, useEffect } from "react";
import Modal from "./Modal";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  cutSupply,
  restoreSupply,
  toggleDemo,
  extendDays as extendAPI
} from "../api/controlAPI";

export default function TenantCard({ data, refresh }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");

  const navigate = useNavigate();

  const now = new Date();
  const due = data?.due_date ? new Date(data.due_date) : null;

let status = "";

if (!due) {
  status = "NO DATE";

} else if (data.rent_paid) {
  status = "PAID";

} else {
  const now = new Date();

  const graceEnd = new Date(
    due.getTime() + 3 * 24 * 60 * 60 * 1000
  );

  if (now <= due) {
    status = "PAID";  
  } 
  else if (now > due && now <= graceEnd) {
    status = "GRACE";  
  } 
  else {
    status = "DUE";    
  }
}


  useEffect(() => {
    if (!due) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = due - now;

      if (diff <= 0) {
        setTimeLeft("Time Over");
        return;
      }

      const sec = Math.floor(diff / 1000);
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;

      setTimeLeft(`${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [due]);

  const deleteTenant = async () => {
    try {
      if (!window.confirm("Delete this tenant?")) return;

      await axios.delete(`http://localhost:5000/tenants/${data._id}`);

      alert("Deleted ");
      refresh();
    } catch (err) {
      alert("Failed to delete ");
    }
  };


  const handleExtend = async (time, mode = "increase") => {
    let totalSeconds =
      time.days * 86400 +
      time.hours * 3600 +
      time.minutes * 60 +
      time.seconds;

    if (mode === "decrease") {
      totalSeconds = -Math.abs(totalSeconds);
    } else {
      totalSeconds = Math.abs(totalSeconds);
    }

    await extendAPI(data._id, { seconds: totalSeconds });
    refresh();
  };

 
  const handleCut = async () => {
    try {
      setLoading(true);
      await cutSupply(data._id);
      await refresh();
    } finally {
      setLoading(false);
    }
  };


  const handleRestore = async () => {
    try {
      setLoading(true);
      await restoreSupply(data._id);
      await refresh();
    } finally {
      setLoading(false);
    }
  };



const handleStartDemo = async () => {
  try {
    setLoading(true);
    await toggleDemo(data._id);
    await refresh();
  } finally {
    setLoading(false);
  }
};


const handleStopDemo = async () => {
  try {
    setLoading(true);

    await restoreSupply(data._id);

    await refresh();
  } finally {
    setLoading(false);
  }
};
  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="relative rounded-xl border border-neutral-800 bg-neutral-900 shadow-lg overflow-hidden"
      >
        <div
          className={`h-1 w-full ${
            status === "PAID"
              ? "bg-green-500"
              : status === "DUE"
              ? "bg-red-500"
              : "bg-yellow-500"
          }`}
        ></div>

        <div className="p-5">

          <div className="flex justify-between items-center">
            <h2 className="text-white font-semibold">
              {data.name}
            </h2>

            <span
              className={`text-xs px-2 py-1 rounded ${
                status === "PAID"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {status}
            </span>
          </div>

          <div className="text-sm text-gray-400 mt-2">
            Room: {data.room}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-5">

            <button
              onClick={() => navigate(`/tenant/${data._id}`)}
              className="py-1.5 bg-neutral-800 rounded text-white"
            >
              View
            </button>

            <button
              onClick={() => setOpen(true)}
              className="py-1.5 bg-yellow-500 rounded text-black"
            >
              Extend
            </button>

            {data.electricity === "ON" ? (
              <button
                onClick={handleCut}
                disabled={loading}
                className="py-1.5 bg-red-600 rounded text-white"
              >
                Cut
              </button>
            ) : (
              <button
                onClick={handleRestore}
                disabled={loading}
                className="py-1.5 bg-green-600 rounded text-white"
              >
                Restart
              </button>
            )}
{data.control_mode === "DEMO" ? (
    <button
      onClick={handleStopDemo}
      disabled={loading}
      className="py-1.5 bg-blue-600 rounded text-white"
    >
      Stop Demo
    </button>
  ) : (
    <button
      onClick={handleStartDemo}
      disabled={loading}
      className="py-1.5 bg-purple-600 rounded text-white"
    >
      Start Demo
    </button>
  )}
            <button
              onClick={deleteTenant}
              className="py-1.5 border border-red-500 text-red-400 rounded"
            >
              Delete
            </button>
          </div>

          <div className="mt-3 text-orange-500 font-bold">
            ⏳ {timeLeft || "Loading..."}
          </div>

        </div>
      </motion.div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleExtend}
      />
    </>
  );
}





