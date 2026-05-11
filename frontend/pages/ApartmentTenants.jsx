import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import TenantCard from "../components/TenantCard";

export default function ApartmentTenants() {
  const { id } = useParams();
  const [tenants, setTenants] = useState([]);

  const fetchTenants = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/${id}`);
      setTenants(res.data.tenants || []);
    } catch (err) {
      console.log("Fetch error ", err);
    }
  };

  useEffect(() => {
    if (!id) return;
    fetchTenants();
  }, [id]);

  const paid = tenants.filter(t => t.rent_paid).length;
  const due = tenants.length - paid;

  return (
    <>
      <Navbar type="apartment" total={tenants.length} paid={paid} due={due} />

      <div className="p-6">

        <h2 className="text-xl font-bold mb-4">
          Apartment Tenants 👥
        </h2>

        {tenants.length === 0 ? (
          <p className="text-gray-500">No tenants yet 🏚️</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {tenants.map(t => (
              <TenantCard key={t._id} data={t} />
            ))}
          </div>
        )}

      </div>
    </>
  );
}