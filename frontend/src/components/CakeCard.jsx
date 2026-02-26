import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaStar, FaEye } from "react-icons/fa";

const CakeCard = ({ cake, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/view/${cake._id}`)}
      className="card bg-base-100 rounded-2xl shadow-md 
      overflow-hidden cursor-pointer
      transition-all duration-300 
      hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/20"
    >
      {/* Image */}
      <figure className="overflow-hidden">
        <img
          src={
            cake.imageUrl && cake.imageUrl.startsWith("http")
              ? cake.imageUrl
              : "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
          }
          alt={cake.cakeName}
          className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </figure>

      <div className="card-body p-5 space-y-2">
        <h2 className="card-title text-success text-lg">
          {cake.cakeName}
        </h2>

        <p className="text-sm">🍰 {cake.cakeFlavour}</p>
        <p className="font-semibold text-primary text-lg">
          ₹ {cake.price}
        </p>

        <p className="flex items-center gap-1 text-yellow-400">
          <FaStar className="text-sm" />
          <span className="text-sm">{cake.rating}/5</span>
        </p>

        {/* Buttons */}
        <div
          className="flex justify-end gap-3 pt-3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tooltip tooltip-top" data-tip="View Details">
            <Link
              to={`/view/${cake._id}`}
              className="btn btn-sm btn-info rounded-full px-3"
            >
              <FaEye className="text-sm" />
            </Link>
          </div>

          <div className="tooltip tooltip-top" data-tip="Edit Cake">
            <Link
              to={`/edit/${cake._id}`}
              className="btn btn-sm btn-warning rounded-full px-3"
            >
              <FaEdit className="text-sm" />
            </Link>
          </div>

          <div className="tooltip tooltip-top" data-tip="Delete Cake">
            <button
              onClick={onDelete}
              className="btn btn-sm btn-error rounded-full px-3"
            >
              <FaTrash className="text-sm" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CakeCard;