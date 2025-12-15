import { Link } from "react-router-dom";
import "./PetCard.css";
import { useState } from "react";

export default function PetCard({ pet }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const placeholderText = `No image for ${pet.name}`;

  return (
    <div className="pet-card-container">
      {pet.image ? (
        <div className="pet-image-wrapper">
          {!imageError ? (
            <img
              src={pet.image}
              alt={pet.name}
              className="pet-image"
              onError={handleImageError}
            />
          ) : (
            <div className="pet-image-placeholder">
              <p>📷</p>
              <span>Image Not Available</span>
            </div>
          )}
        </div>
      ) : (
        <div className="pet-image-wrapper">
          <div className="pet-image-placeholder">
            <p>🐾</p>
            <span>No Image</span>
          </div>
        </div>
      )}
      <div className="pet-info">
        <h3 className="pet-name">{pet.name}</h3>
        <p className="pet-type">{pet.type}</p>
        {pet.breed && <p className="pet-breed">{pet.breed}</p>}
        {pet.age && <p className="pet-age">Age: {pet.age} year{pet.age > 1 ? "s" : ""}</p>}
        {pet.description && (
          <p className="pet-description">{pet.description}</p>
        )}
        <Link to={`/pets/${pet._id || pet.id}`} className="btn-details">
          View Details
        </Link>
      </div>
    </div>
  );
}
