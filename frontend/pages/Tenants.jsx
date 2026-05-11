import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import TenantCard from "../components/TenantCard";
import { getTenantsByApartment } from "../api/tenantAPI";

export default function ApartmentView() {
  const { id } = useParams();
  const [tenants, setTenants] = useState([]);

const fetchTenants = async () => {
  try {
    const res = await getTenantsByApartment(id);
    setTenants(res.data);
  } catch (err) {
    console.log(err);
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

      <div className="p-6">

        
        {tenants.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            No tenants yet <br />
            Add your first tenant using navbar 
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {tenants.map((t) => (
              <TenantCard
                key={t._id}
                data={t}
                refresh={fetchTenants}
              />
            ))}
          </div>
        )}

      </div>
    </>
  );
}