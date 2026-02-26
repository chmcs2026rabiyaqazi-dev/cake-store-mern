import { useNavigate } from "react-router-dom";
import CakeForm from "../components/CakeForm";
import API from "../services/api";
import toast from "react-hot-toast";

const AddCake = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e, form) => {
    e.preventDefault();
    try {
      await API.post("/", form);
      toast.success("Cake added successfully");
      navigate("/");
    } catch {
      toast.error("Failed to add cake");
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Add New Cake</h2>
      <CakeForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddCake;