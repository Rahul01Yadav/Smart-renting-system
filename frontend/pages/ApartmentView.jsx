
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getTenantsByApartment } from "../api/tenantAPI";

export default function ApartmentView() {
  const { id } = useParams();
  const [tenants, setTenants] = useState([]);

  const fetchTenants = async () => {
    try {
      const res = await getTenantsByApartment(id);
      setTenants(res.data);
    } catch (err) {
      console.log("Fetch error ❌", err);
    }
  };

  useEffect(() => {
    if (!id) return;
    fetchTenants();
  }, [id]);

 
const now = new Date();

const paid = tenants.filter(t => t.rent_paid).length;

const pending = tenants.filter(
  t => !t.rent_paid && new Date(t.due_date) > now
).length;

const due = tenants.filter(
  t => !t.rent_paid && new Date(t.due_date) <= now
).length;

  return (
  <>
    <Navbar
      type="apartment"
      aptId={id}
      total={tenants.length}
      paid={paid}
      pending={pending}
      due={due}
    />

    <div className="p-6 bg-gray-50 min-h-screen">

      
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <div className="bg-white shadow-lg rounded-2xl p-3 border-l-4 border-blue-500">
          <p className="text-gray-500">Total Tenants</p>
          <h2 className="text-2xl font-bold">{tenants.length}</h2>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-3 border-l-4 border-green-500">
          <p className="text-gray-500">Paid</p>
          <h2 className="text-2xl font-bold text-green-600">{pending} </h2>
        </div>
       

        <div className="bg-white shadow-lg rounded-2xl p-3 border-l-4 border-red-500">
          <p className="text-gray-500">Due</p>
          <h2 className="text-2xl font-bold text-red-600">{due} </h2>
        </div>

      </div>

      
      {tenants.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          No tenants yet <br />
          Add your first tenant using navbar 
        </div>
      ) : (
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">

          <table className="w-full">

            
            <thead className="bg-gray-900 text-white">
              <tr>
                <th className="p-4 text-left">Tenant</th>
                <th className="p-4 text-left">Room</th>
                <th className="p-4 text-left">Days Left</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            
            <tbody>
              {tenants.map((t) => {
                const now = new Date();
                const dueDate = t?.due_date ? new Date(t.due_date) : null;

                let daysLeft = null;

                if (dueDate) {
                  daysLeft = Math.ceil(
                    (dueDate - now) / (1000 * 60 * 60 * 24)
                  );
                }

                return (
                  <tr
                    key={t._id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                   
                    <td className="p-4 font-medium">{t.name}</td>

                    
                    <td className="p-4">{t.room}</td>

                    
                    <td className="p-4">
                      {daysLeft === null ? (
                        "N/A"
                      ) : daysLeft > 3 ? (
                        <span className="text-green-600 font-semibold">
                          {daysLeft} days left
                        </span>
                      ) : daysLeft > 0 ? (
                        <span className="text-orange-500 font-semibold">
                          {daysLeft} days left ⚠️
                        </span>
                      ) : (
                        <span className="text-red-600 font-semibold">
                          Overdue {Math.abs(daysLeft)} days 🔴
                        </span>
                      )}
                    </td>

                    
                    <td className="p-4">
                      {t.rent_paid ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          Paid
                        </span>
                      ) : daysLeft <= 0 ? (
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                          Due
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          Paid
                        </span>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>
      )}

    </div>
  </>
);
}