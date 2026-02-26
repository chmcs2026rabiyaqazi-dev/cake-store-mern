import { useState } from "react";

const CakeForm = ({ onSubmit, initialData = {} }) => {
  const [form, setForm] = useState({
    cakeName: initialData.cakeName || "",
    cakeFlavour: initialData.cakeFlavour || "",
    price: initialData.price || "",
    weight: initialData.weight || "",
    availability: initialData.availability ?? true,
    category: initialData.category || "",
    imageUrl: initialData.imageUrl || "",
    rating: initialData.rating || 0,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <form onSubmit={(e) => onSubmit(e, form)} className="space-y-4">
      <input name="cakeName" placeholder="Cake Name" className="input input-bordered w-full" value={form.cakeName} onChange={handleChange} required />
      <input name="cakeFlavour" placeholder="Flavour" className="input input-bordered w-full" value={form.cakeFlavour} onChange={handleChange} required />
      <input type="number" name="price" placeholder="Price" className="input input-bordered w-full" value={form.price} onChange={handleChange} required />
      <input name="weight" placeholder="Weight" className="input input-bordered w-full" value={form.weight} onChange={handleChange} required />
      <input name="category" placeholder="Category" className="input input-bordered w-full" value={form.category} onChange={handleChange} required />
      <input name="imageUrl" placeholder="Image URL" className="input input-bordered w-full" value={form.imageUrl} onChange={handleChange} />
      <input type="number" name="rating" min="0" max="5" placeholder="Rating" className="input input-bordered w-full" value={form.rating} onChange={handleChange} />

      <label className="flex items-center gap-2">
        <input type="checkbox" name="availability" checked={form.availability} onChange={handleChange} />
        Available
      </label>

      <button type="submit" className="btn btn-success w-full">
        Submit
      </button>
    </form>
  );
};

export default CakeForm;