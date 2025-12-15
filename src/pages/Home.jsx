import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Adopt. Love. Care.</h1>
        <p>Give pets a loving home today</p>
        <Link to="/pets" className="btn">
          Browse Pets 🐶🐱
        </Link>
      </div>

      <div className="categories">
        <Link to="/categories/dogs" className="card">🐕 Dogs</Link>
        <Link to="/categories/cats" className="card">🐈 Cats</Link>
        <Link to="/categories/others" className="card">🐾 Others</Link>
      </div>
    </div>
  );
}

