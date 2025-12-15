import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-violet-600">
        🐾 PetAdopt
      </Link>

      <div className="space-x-4">
        <Link to="/pets" className="hover:text-violet-600">Pets</Link>
        <Link to="/login" className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700">
          Login
        </Link>
      </div>
    </nav>
  );
}
