import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Categories.css";
import PetCard from "../components/PetCard";
import goldenRetrieverImg from "../image/Golden_Retriever.jpg";
import charlieImg from "../image/charlie.jpg";
import bellaImg from "../image/bella.jpg";
import lunaImg from "../image/luna.jpg";
import rockyImg from "../image/rocky.jpg";
import whiskersImg from "../image/whiskers.jpg";
import tweetyImg from "../image/tweety.jpg";
import hoppyImg from "../image/hoppy.jpg";

// Category details with description
const CATEGORY_INFO = {
  dogs: {
    name: "Dogs",
    emoji: "🐕",
    description: "Discover our wonderful collection of dogs available for adoption.",
    longDescription:
      "Dogs are known for their loyalty, companionship, and unconditional love. Whether you're looking for a playful puppy or a calm senior dog, we have various breeds and personalities to match your lifestyle. From energetic retrievers to gentle companions, find your perfect furry friend today!",
    icon: "🐶",
  },
  cats: {
    name: "Cats",
    emoji: "🐈",
    description: "Find your purrfect feline companion.",
    longDescription:
      "Cats make wonderful companions with their independent yet affectionate nature. From playful kittens to serene adult cats, each one has a unique personality. Whether you want an active explorer or a cozy lap cat, we have the perfect match for you.",
    icon: "😺",
  },
  others: {
    name: "Other Pets",
    emoji: "🐾",
    description: "Explore other amazing animals looking for homes.",
    longDescription:
      "Beyond dogs and cats, we also offer a variety of other pets including rabbits, birds, hamsters, and more. Each animal brings its own unique charm and companionship. Discover the joy of adopting a pet that matches your interests and lifestyle.",
    icon: "🦜",
  },
};

// Filter mock pets by category
const MOCK_PETS = [
  {
    id: 1,
    name: "Max",
    type: "Dog",
    breed: "Golden Retriever",
    age: 3,
    description: "Friendly and energetic dog who loves to play fetch and swimming.",
    image: goldenRetrieverImg,
  },
  {
    id: 2,
    name: "Bella",
    type: "Cat",
    breed: "Persian",
    age: 2,
    description: "Gentle and affectionate cat, perfect for a calm household.",
    image: bellaImg,
  },
  {
    id: 3,
    name: "Charlie",
    type: "Dog",
    breed: "Labrador",
    age: 4,
    description: "Loyal companion who gets along great with kids and other pets.",
    image: charlieImg,
  },
  {
    id: 4,
    name: "Luna",
    type: "Cat",
    breed: "Siamese",
    age: 1,
    description: "Playful kitten with lots of energy and curiosity.",
    image: lunaImg,
  },
  {
    id: 5,
    name: "Rocky",
    type: "Dog",
    breed: "German Shepherd",
    age: 5,
    description: "Intelligent and protective, trained and well-behaved.",
    image: rockyImg,
  },
  {
    id: 6,
    name: "Whiskers",
    type: "Cat",
    breed: "Maine Coon",
    age: 3,
    description: "Large, fluffy cat with a sweet temperament.",
    image: whiskersImg,
  },
  {
    id: 7,
    name: "Tweety",
    type: "Bird",
    breed: "Parrot",
    age: 2,
    description: "Colorful and talkative bird, great companion.",
    image: tweetyImg,
  },
  {
    id: 8,
    name: "Hoppy",
    type: "Rabbit",
    breed: "Holland Lop",
    age: 1,
    description: "Cute and gentle rabbit, loves fresh veggies.",
    image: hoppyImg,
  },
];

export default function Categories() {
  const { category } = useParams();
  const categoryKey = category?.toLowerCase() || "dogs";
  const categoryInfo = CATEGORY_INFO[categoryKey];
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load mock data + any pets added from localStorage
    const addedPets = JSON.parse(localStorage.getItem("addedPets") || "[]");
    setPets([...MOCK_PETS, ...addedPets]);
    setLoading(false);
  }, []);

  if (!categoryInfo) {
    return (
      <div className="category-container">
        <div className="category-error">
          <h2>Category Not Found</h2>
          <p>The category you're looking for doesn't exist.</p>
          <Link to="/" className="btn-back">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  if (loading) return <div className="category-container"><p>Loading pets...</p></div>;

  // Filter pets by type
  const categoryTypeMap = {
    dogs: "Dog",
    cats: "Cat",
    others: ["Bird", "Rabbit", "Other"],
  };

  const typesToShow = Array.isArray(categoryTypeMap[categoryKey])
    ? categoryTypeMap[categoryKey]
    : [categoryTypeMap[categoryKey]];

  const filteredPets = pets.filter((pet) =>
    typesToShow.includes(pet.type)
  );

  return (
    <div className="category-container">
      <div className="category-header">
        <Link to="/" className="btn-back">
          ← Back
        </Link>
        <h1>{categoryInfo.emoji} {categoryInfo.name}</h1>
      </div>

      <div className="category-info">
        <p className="short-desc">{categoryInfo.description}</p>
        <p className="long-desc">{categoryInfo.longDescription}</p>
      </div>

      <div className="category-content">
        <h2>Available {categoryInfo.name}</h2>
        {filteredPets.length === 0 ? (
          <p className="no-pets">
            No {categoryInfo.name.toLowerCase()} available at the moment.
          </p>
        ) : (
          <div className="pets-grid">
            {filteredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        )}
      </div>

      <div className="category-footer">
        <h3>Ready to adopt?</h3>
        <Link to="/pets" className="btn-all-pets">
          Browse All Pets
        </Link>
      </div>
    </div>
  );
}
