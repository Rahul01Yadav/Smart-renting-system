
import { useNavigate } from "react-router-dom";

export default function Navbar({ type, total, paid, due, aptId }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center p-4 bg-black text-white">

      
      <h1
        className="text-lg font-bold cursor-pointer select-none"
        onClick={() => navigate("/")}
      >
        SmartRent 
      </h1>

      <div className="flex items-center gap-4">

        
        {type === "home" && (
          <button onClick={() => navigate("/add-apartment")}>
            Add Apartment
          </button>
        )}

        
        {type === "apartment" && (
          <>
            

            <button
              className="bg-blue-500 px-3 py-1 rounded"
              onClick={() => navigate(`/add-tenant/${aptId}`)}
            >
              Add Tenant 
            </button>

            <button
              className="bg-blue-500 px-3 py-1 rounded"
              onClick={() => navigate(`/apartment/${aptId}/tenants`)}
            >
              Tenants 
            </button>
          </>
        )}

        
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
}