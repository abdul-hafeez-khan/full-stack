import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PetList.css";
import PetCard from "../components/PetCard";
import goldenRetrieverImg from "../image/Golden_Retriever.jpg";
import charlieImg from "../image/charlie.jpg";
import bellaImg from "../image/bella.jpg";
import lunaImg from "../image/luna.jpg";
import rockyImg from "../image/rocky.jpg";
import whiskersImg from "../image/whiskers.jpg";
import tweetyImg from "../image/tweety.jpg";
import hoppyImg from "../image/hoppy.jpg";


// Mock data for demonstration
const MOCK_PETS = [
  {
    id: 1,
    name: "Max",
    type: "Dog",
    breed: "Golden Retriever",
    age: 3,
    description: "Friendly and energetic dog who loves to play fetch and swimming.",
    image: goldenRetrieverImg
  },
  {
    id: 2,
    name: "Bella",
    type: "Cat",
    breed: "Persian",
    age: 2,
    description: "Gentle and affectionate cat, perfect for a calm household.",
    image: bellaImg
  },
  {
    id: 3,
    name: "Charlie",
    type: "Dog",
    breed: "Labrador",
    age: 4,
    description: "Loyal companion who gets along great with kids and other pets.",
    image: charlieImg
  },
  {
    id: 4,
    name: "Luna",
    type: "Cat",
    breed: "Siamese",
    age: 1,
    description: "Playful kitten with lots of energy and curiosity.",
    image: lunaImg
  },
  {
    id: 5,
    name: "Rocky",
    type: "Dog",
    breed: "German Shepherd",
    age: 5,
    description: "Intelligent and protective, trained and well-behaved.",
    image: rockyImg
  },
  {
    id: 6,
    name: "Whiskers",
    type: "Cat",
    breed: "Maine Coon",
    age: 3,
    description: "Large, fluffy cat with a sweet temperament.",
    image: whiskersImg
  },
  {
    id: 7,
    name: "Tweety",
    type: "Bird",
    breed: "Parrot",
    age: 2,
    description: "Colorful and talkative parrot, can learn to speak!",
    image: tweetyImg
  },
  {
    id: 8,
    name: "Hoppy",
    type: "Rabbit",
    breed: "Holland Lop",
    age: 1,
    description: "Cute and gentle rabbit, perfect for families.",
    image: hoppyImg
  }
];

export default function PetList() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isApiAvailable, setIsApiAvailable] = useState(false);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/pets");
      if (!response.ok) throw new Error("Failed to fetch pets from API");
      const data = await response.json();
      setPets(data);
      setError(null);
      setIsApiAvailable(true);
    } catch (err) {
      console.log("API not available, using mock data:", err.message);
      // Load mock data + any pets added from localStorage
      const addedPets = JSON.parse(localStorage.getItem("addedPets") || "[]");
      setPets([...MOCK_PETS, ...addedPets]);
      setError(null);
      setIsApiAvailable(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="pets"><p>Loading pets...</p></div>;

  return (
    <div className="pets-container">
      <div className="pets-header">
        <h2>Available Pets for Adoption</h2>
        <Link to="/add-pet" className="btn-add">
          + Add Pet
        </Link>
      </div>
      
      {!isApiAvailable && (
        <div className="info-message">
          ℹ️ Using demo data. Connect your backend API at <code>http://localhost:5000/api/pets</code> to add real pets.
        </div>
      )}
      
      {error && (
        <div className="error-message">
          ⚠️ Error: {error}
        </div>
      )}
      
      {pets.length === 0 ? (
        <p className="no-pets">No pets available yet. Be the first to add one!</p>
      ) : (
        <div className="pets-grid">
          {pets.map((pet) => (
            <PetCard key={pet._id || pet.id} pet={pet} />
          ))}
        </div>
      )}
    </div>
  );
}
