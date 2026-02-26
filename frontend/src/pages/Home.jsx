import { useEffect, useState } from "react";
import API from "../services/api";
import CakeCard from "../components/CakeCard";
import toast from "react-hot-toast";
import { FaSearch } from "react-icons/fa";

const Home = () => {
  const [cakes, setCakes] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt");
  const [weightFilter, setWeightFilter] = useState("");

  const [selectedCake, setSelectedCake] = useState(null);

  const fetchCakes = async () => {
    try {
      const { data } = await API.get(`?sort=${sort}&order=asc`);
      setCakes(data.data || []);
    } catch {
      toast.error("Failed to fetch cakes");
    }
  };

  useEffect(() => {
    fetchCakes();
  }, [sort]);

  const handleDeleteConfirm = async () => {
    try {
      await API.delete(`/${selectedCake._id}`);
      toast.success("Cake deleted successfully");
      setSelectedCake(null);
      fetchCakes();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filteredCakes = cakes
    .filter((cake) =>
      cake.cakeName.toLowerCase().includes(search.toLowerCase())
    )
    .filter((cake) =>
      weightFilter ? cake.weight === weightFilter : true
    );

  return (
    <div className="p-4 md:p-10">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-900 via-green-700 to-green-900 py-12 rounded-3xl mb-10 shadow-xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white">
          🎂 Welcome to Cake Paradise
        </h1>
        <p className="text-center text-green-200 mt-4">
          Freshly baked happiness in every bite
        </p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="input input-bordered flex items-center gap-2">
          <FaSearch />
          <input
            type="text"
            placeholder="Search cake..."
            className="grow bg-transparent outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="select select-bordered w-full"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="createdAt">Sort: Newest</option>
          <option value="price">Sort: Price</option>
          <option value="cakeName">Sort: Name</option>
        </select>

       <select
  className="select select-bordered w-full"
  value={weightFilter}
  onChange={(e) => setWeightFilter(e.target.value)}
>
  <option value="">All Weights</option>
  <option value="250 gm">250 gm</option>
  <option value="500 gm">500 gm</option>
  <option value="750 gm">750 gm</option>
  <option value="1 kg">1 kg</option>
  <option value="1.5 kg">1.5 kg</option>
  <option value="2 kg">2 kg</option>
  <option value="3 kg">3 kg</option>
  <option value="5 kg">5 kg</option>
</select>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCakes.map((cake) => (
          <CakeCard
            key={cake._id}
            cake={cake}
            onDelete={() => setSelectedCake(cake)}
          />
        ))}
      </div>

      {/* DELETE MODAL */}
      {selectedCake && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error">
              Confirm Delete
            </h3>
            <p className="py-4">
              Are you sure you want to delete{" "}
              <span className="font-semibold">
                {selectedCake.cakeName}
              </span>
              ?
            </p>
            <div className="modal-action">
              <button
                className="btn"
                onClick={() => setSelectedCake(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-error"
                onClick={handleDeleteConfirm}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;