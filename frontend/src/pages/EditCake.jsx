import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import CakeForm from "../components/CakeForm";
import toast from "react-hot-toast";

const EditCake = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cake, setCake] = useState(null);

  useEffect(() => {
    const fetchCake = async () => {
      const { data } = await API.get(`/${id}`);
      setCake(data.data);
    };
    fetchCake();
  }, [id]);

  const handleSubmit = async (e, form) => {
    e.preventDefault();
    try {
      await API.put(`/${id}`, form);
      toast.success("Cake updated successfully");
      navigate("/");
    } catch {
      toast.error("Update failed");
    }
  };

  if (!cake) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Edit Cake</h2>
      <CakeForm onSubmit={handleSubmit} initialData={cake} />
    </div>
  );
};

export default EditCake;