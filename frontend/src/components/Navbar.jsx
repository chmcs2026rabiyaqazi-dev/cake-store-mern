import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBirthdayCake, FaPlus, FaArrowLeft } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const showBack = location.pathname !== "/";

  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-10">

      {/* LEFT SIDE */}
      <div className="navbar-start gap-3 items-center">

        {showBack && (
          <div className="tooltip tooltip-bottom" data-tip="Go Back">
            <button
              onClick={() => navigate(-1)}
              className="btn btn-ghost btn-sm"
            >
              <FaArrowLeft className="text-lg" />
            </button>
          </div>
        )}

        <Link
          to="/"
          className="flex items-center gap-2 text-xl md:text-2xl font-bold text-success"
        >
          <FaBirthdayCake className="text-2xl" />
          Cake Store
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-end">
        <div className="tooltip tooltip-bottom" data-tip="Add New Cake">
          <Link
            to="/add"
            className="btn btn-success btn-sm md:btn-md gap-2"
          >
            <FaPlus />
            <span className="hidden md:inline">Add Cake</span>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Navbar;