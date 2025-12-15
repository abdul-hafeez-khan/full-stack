import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddPet.css";

export default function AddPet() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    type: "Dog",
    breed: "",
    age: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/api/pets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to add pet to API");
      
      alert("Pet added successfully!");
      navigate("/pets");
    } catch (err) {
      console.log("API not available, using demo mode:", err.message);
      // In demo mode, save to localStorage
      const existingPets = JSON.parse(localStorage.getItem("addedPets") || "[]");
      const newPet = {
        id: Date.now(),
        ...formData,
        age: formData.age ? parseInt(formData.age) : 0,
      };
      existingPets.push(newPet);
      localStorage.setItem("addedPets", JSON.stringify(existingPets));
      
      alert("Pet added successfully! (Demo Mode)");
      navigate("/pets");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-pet-container">
      <div className="add-pet-form-wrapper">
        <h2>Add a Pet for Adoption</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="add-pet-form">
          <div className="form-group">
            <label htmlFor="name">Pet Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter pet name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Pet Type *</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="breed">Breed</label>
            <input
              type="text"
              id="breed"
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              placeholder="Enter pet breed"
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age (in years)</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter pet age"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the pet..."
              rows="4"
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Adding..." : "Add Pet"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/pets")}
              className="btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
