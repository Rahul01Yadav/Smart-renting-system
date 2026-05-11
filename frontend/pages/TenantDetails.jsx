import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import { getTenant } from "../api/tenantAPI";
import {
  payRent,
  cutSupply,
  restoreSupply
} from "../api/controlAPI";

export default function TenantDetails() {
  const { id } = useParams();
  const [t, setT] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTenant = async () => {
    try {
      const res = await getTenant(id);
      setT(res.data);
    } catch (err) {
      console.log("Error ", err);
    }
  };

  useEffect(() => {
    fetchTenant();
  }, [id]);

  if (!t) return <p className="p-6">Loading...</p>;

 
  const now = new Date();
  const dueDate = t?.due_date ? new Date(t.due_date) : null;

  const isPaid = t.rent_paid;
  const isOverdue = dueDate && dueDate < now;
  const isPending = !isPaid && dueDate && dueDate >= now;

  const getStatus = () => {
    if (!dueDate) return "No Date";

    const diff = Math.ceil((dueDate - now) / 86400000);

    if (isPaid) return "Paid ";
    if (diff === 0) return "Due Today ";
    if (diff > 0) return `Pending (${diff} days left) `;
    return `Overdue by ${Math.abs(diff)} days `;
  };

  
  const handlePay = async () => {
    setLoading(true);
    await payRent(id);
    await fetchTenant();
    setLoading(false);
  };

 const handleRestore = async () => {
  setLoading(true);
  const res = await restoreSupply(id);

  
  setT(res.data.tenant);

  setLoading(false);
};

const handleCut = async () => {
  setLoading(true);
  const res = await cutSupply(id);

  setT(res.data.tenant);

  setLoading(false);
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 p-6 flex justify-center items-center">

        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">

          
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">{t.name}</h2>

         
            <span
              className={`px-3 py-1 text-sm rounded-full ${
                isPaid
                  ? "bg-green-100 text-green-700"
                  : isOverdue
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {isPaid ? "PAID" : isOverdue ? "DUE" : "PAID"}
            </span>
          </div>

          
          <div className="space-y-3 text-sm">

            <p><b>Room:</b> {t.room}</p>
            <p><b>Phone:</b> {t.phone}</p>
            <p><b>Email:</b> {t.email || "—"}</p>

            <p>
              <b>Due Date:</b>{" "}
              {dueDate ? dueDate.toDateString() : "N/A"}
            </p>

            <p>
              <b>Status:</b>{" "}
              <span className="font-medium">{getStatus()}</span>
            </p>

            <p>
              <b>Electricity:</b>{" "}
              <span className={t.electricity === "ON" ? "text-green-600" : "text-red-600"}>
                {t.electricity}
              </span>
            </p>

            <p>
              <b>Water:</b>{" "}
              <span className={t.water === "ON" ? "text-green-600" : "text-red-600"}>
                {t.water}
              </span>
            </p>

          </div>

         
          <div className="flex flex-wrap gap-3 mt-6">

            
            {t.electricity === "ON" ? (
  <button
    className="bg-red-500 text-white px-4 py-2 rounded"
    onClick={handleCut}
    disabled={loading}
  >
    Cut 
  </button>
) : (
  <button
    className="bg-green-500 text-white px-4 py-2 rounded"
    onClick={handleRestore}
    disabled={loading}
  >
    Restart  
  </button>
)}

          </div>

        </div>

      </div>
    </>
  );
}