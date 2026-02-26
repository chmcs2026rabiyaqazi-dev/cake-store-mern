import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddCake from "./pages/AddCake";
import EditCake from "./pages/EditCake";
import ViewCake from "./pages/ViewCake";
function App() {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddCake />} />
        <Route path="/edit/:id" element={<EditCake />} />
        <Route path="/view/:id" element={<ViewCake />} />
      </Routes>
    </div>
  );
}

export default App;