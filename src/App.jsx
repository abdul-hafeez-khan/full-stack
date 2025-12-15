import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PetList from "./pages/PetList";
import PetDetails from "./pages/PetDetails";
import AddPet from "./pages/AddPet";
import Categories from "./pages/Categories";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pets" element={<PetList />} />
        <Route path="/pets/:petId" element={<PetDetails />} />
        <Route path="/add-pet" element={<AddPet />} />
        <Route path="/categories/:category" element={<Categories />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
