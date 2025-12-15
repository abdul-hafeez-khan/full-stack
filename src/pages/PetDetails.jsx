import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./PetDetails.css";
import goldenRetrieverImg from "../image/Golden_Retriever.jpg";
import charlieImg from "../image/charlie.jpg";
import bellaImg from "../image/bella.jpg";
import lunaImg from "../image/luna.jpg";
import rockyImg from "../image/rocky.jpg";
import whiskersImg from "../image/whiskers.jpg";
import tweetyImg from "../image/tweety.jpg";
import hoppyImg from "../image/hoppy.jpg";

// All available pets
const ALL_PETS = [
  {
    id: 1,
    name: "Max",
    type: "Dog",
    breed: "Golden Retriever",
    age: 3,
    description: "Friendly and energetic dog who loves to play fetch and swimming.",
    image: goldenRetrieverImg,
    fullDescription: "Max is a wonderful Golden Retriever who brings joy to everyone he meets. He loves outdoor activities, playing fetch, and swimming in the lake. Max is great with kids and other dogs, making him perfect for a family environment.",
    vaccinated: true,
    neutered: true,
    adoptionFee: 250,
  },
  {
    id: 2,
    name: "Bella",
    type: "Cat",
    breed: "Persian",
    age: 2,
    description: "Gentle and affectionate cat, perfect for a calm household.",
    image: bellaImg,
    fullDescription: "Bella is a beautiful Persian cat with a calm and gentle temperament. She enjoys cozy spots for napping and gentle petting. Bella would do best in a quiet home where she can relax and be pampered.",
    vaccinated: true,
    neutered: true,
    adoptionFee: 150,
  },
  {
    id: 3,
    name: "Charlie",
    type: "Dog",
    breed: "Labrador",
    age: 4,
    description: "Loyal companion who gets along great with kids and other pets.",
    image: charlieImg,
    fullDescription: "Charlie is a loyal and friendly Labrador who makes an excellent family pet. He loves playing with kids, going for walks, and is very social with other pets. Charlie is well-trained and obedient.",
    vaccinated: true,
    neutered: true,
    adoptionFee: 200,
  },
  {
    id: 4,
    name: "Luna",
    type: "Cat",
    breed: "Siamese",
    age: 1,
    description: "Playful kitten with lots of energy and curiosity.",
    image: lunaImg,
    fullDescription: "Luna is a young, energetic Siamese kitten full of curiosity and playfulness. She loves interactive toys, climbing cat trees, and exploring. Luna would thrive in an active household that can keep up with her energy.",
    vaccinated: true,
    neutered: false,
    adoptionFee: 100,
  },
  {
    id: 5,
    name: "Rocky",
    type: "Dog",
    breed: "German Shepherd",
    age: 5,
    description: "Intelligent and protective, trained and well-behaved.",
    image: rockyImg,
    fullDescription: "Rocky is a smart and well-trained German Shepherd who excels in obedience. He is protective, loyal, and makes an excellent security and family companion. Rocky is great with experienced dog owners.",
    vaccinated: true,
    neutered: true,
    adoptionFee: 300,
  },
  {
    id: 6,
    name: "Whiskers",
    type: "Cat",
    breed: "Maine Coon",
    age: 3,
    description: "Large, fluffy cat with a sweet temperament.",
    image: whiskersImg,
    fullDescription: "Whiskers is a majestic Maine Coon with a beautiful fluffy coat and sweet personality. Despite her size, she is gentle and affectionate. Whiskers enjoys both indoor play and window watching.",
    vaccinated: true,
    neutered: true,
    adoptionFee: 180,
  },
  {
    id: 7,
    name: "Tweety",
    type: "Bird",
    breed: "Parrot",
    age: 2,
    description: "Colorful and talkative bird, great companion.",
    image: tweetyImg,
    fullDescription: "Tweety is a vibrant and vocal parrot who loves to interact with people. She can learn words, enjoy music, and loves fruits and seeds. Tweety needs a spacious cage and daily interaction.",
    vaccinated: true,
    neutered: false,
    adoptionFee: 200,
  },
  {
    id: 8,
    name: "Hoppy",
    type: "Rabbit",
    breed: "Holland Lop",
    age: 1,
    description: "Cute and gentle rabbit, loves fresh veggies.",
    image: hoppyImg,
    fullDescription: "Hoppy is an adorable Holland Lop rabbit with a sweet and gentle nature. He loves munching on fresh vegetables and hay, and enjoys hopping around in a safe space. Hoppy needs a proper rabbit habitat.",
    vaccinated: true,
    neutered: false,
    adoptionFee: 75,
  },
];

export default function PetDetails() {
  const { petId } = useParams();
  const navigate = useNavigate();
  const [adopted, setAdopted] = useState(false);

  const pet = ALL_PETS.find((p) => p.id === parseInt(petId));

  if (!pet) {
    return (
      <div className="pet-details-container">
        <div className="pet-error">
          <h2>Pet Not Found</h2>
          <p>The pet you're looking for doesn't exist.</p>
          <Link to="/pets" className="btn-back">
            Browse All Pets
          </Link>
        </div>
      </div>
    );
  }

  const handleAdopt = () => {
    setAdopted(true);
    alert(`Congratulations! You've started the adoption process for ${pet.name}. Our team will contact you soon!`);
    setTimeout(() => navigate("/pets"), 2000);
  };

  return (
    <div className="pet-details-container">
      <Link to="/pets" className="btn-back">
        ← Back to Pets
      </Link>

      <div className="pet-details-wrapper">
        <div className="pet-image-section">
          <img
            src={pet.image}
            alt={pet.name}
            className="pet-image-large"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/600x400?text=" + pet.name;
            }}
          />
          <div className="pet-type-badge">{pet.type}</div>
        </div>

        <div className="pet-info-section">
          <div className="pet-header">
            <h1>{pet.name}</h1>
            <div className="pet-meta">
              <span className="pet-breed">
                {pet.breed} • {pet.age} year{pet.age > 1 ? "s" : ""} old
              </span>
            </div>
          </div>

          <p className="pet-description">{pet.description}</p>

          <div className="pet-highlights">
            <div className="highlight">
              {pet.vaccinated ? "✅ Vaccinated" : "❌ Not Vaccinated"}
            </div>
            <div className="highlight">
              {pet.neutered ? "✅ Neutered/Spayed" : "❌ Not Neutered/Spayed"}
            </div>
            <div className="highlight">
              💰 Adoption Fee: ${pet.adoptionFee}
            </div>
          </div>

          <div className="pet-full-description">
            <h2>About {pet.name}</h2>
            <p>{pet.fullDescription}</p>
          </div>

          <div className="pet-health-info">
            <h3>Health & Wellness</h3>
            <ul>
              <li>✓ Fully vaccinated and up-to-date on shots</li>
              <li>✓ {pet.neutered ? "Neutered/Spayed" : "Needs neutering/spaying"}</li>
              <li>✓ Microchipped for identification</li>
              <li>✓ Health checked by veterinarian</li>
            </ul>
          </div>

          <div className="pet-actions">
            <button
              onClick={handleAdopt}
              disabled={adopted}
              className="btn-adopt"
            >
              {adopted ? "Adoption in Progress..." : "🐾 Adopt " + pet.name}
            </button>
            <button className="btn-contact">
              💬 Contact Shelter
            </button>
          </div>
        </div>
      </div>

      <div className="related-pets">
        <h2>More Pets Like {pet.name}</h2>
        <div className="related-pets-grid">
          {ALL_PETS.filter((p) => p.type === pet.type && p.id !== pet.id)
            .slice(0, 3)
            .map((relatedPet) => (
              <Link
                key={relatedPet.id}
                to={`/pets/${relatedPet.id}`}
                className="related-pet-card"
              >
                <img
                  src={relatedPet.image}
                  alt={relatedPet.name}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/300x200?text=" + relatedPet.name;
                  }}
                />
                <h3>{relatedPet.name}</h3>
                <p>{relatedPet.breed}</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
