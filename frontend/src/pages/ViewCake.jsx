import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { FaArrowLeft, FaStar } from "react-icons/fa";

const ViewCake = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cake, setCake] = useState(null);

  useEffect(() => {
    const fetchCake = async () => {
      try {
        const { data } = await API.get(`/${id}`);
        setCake(data.data);
      } catch {
        toast.error("Cake not found");
        navigate("/");
      }
    };
    fetchCake();
  }, [id, navigate]);

  if (!cake) {
    return <div className="text-center p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex justify-center items-center p-6">
      <div className="card bg-base-100 shadow-2xl rounded-3xl max-w-4xl w-full overflow-hidden">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 btn btn-ghost btn-circle tooltip"
          data-tip="Go Back"
        >
          <FaArrowLeft />
        </button>

        <div className="grid md:grid-cols-2">

          {/* Image Section */}
          <div className="overflow-hidden">
            <img
              src={
                cake.imageUrl && cake.imageUrl.startsWith("http")
                  ? cake.imageUrl
                  : "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
              }
              alt={cake.cakeName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="p-10 space-y-4">
            <h1 className="text-3xl font-bold text-success">
              {cake.cakeName}
            </h1>

            <p className="text-lg">🍰 Flavour: {cake.cakeFlavour}</p>
            <p className="text-lg">📦 Weight: {cake.weight}</p>
            <p className="text-lg">📂 Category: {cake.category}</p>

            <p className="text-2xl font-semibold text-primary">
              ₹ {cake.price}
            </p>

            <p className="flex items-center gap-2 text-yellow-400 text-lg">
              <FaStar /> {cake.rating}/5
            </p>

            <div>
              {cake.availability ? (
                <span className="badge badge-success badge-lg">
                  Available
                </span>
              ) : (
                <span className="badge badge-error badge-lg">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewCake;