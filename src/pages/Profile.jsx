import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    phone: "",
    address: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    // Load user data from localStorage
    const userName = localStorage.getItem("userName") || "";
    const userEmail = localStorage.getItem("userEmail") || "";
    const phone = localStorage.getItem("userPhone") || "";
    const address = localStorage.getItem("userAddress") || "";

    setUserData({
      userName,
      userEmail,
      phone,
      address,
    });
    setLoading(false);
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("userName", userData.userName);
    localStorage.setItem("userEmail", userData.userEmail);
    localStorage.setItem("userPhone", userData.phone);
    localStorage.setItem("userAddress", userData.address);
    alert("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("userAddress");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="profile-container">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-header">
          <Link to="/pets" className="btn-back">
            ← Back
          </Link>
          <h1>👤 User Profile</h1>
        </div>

        <div className="profile-card">
          <div className="profile-section">
            <h2>Account Information</h2>
            
            {isEditing ? (
              <form className="edit-form">
                <div className="form-group">
                  <label htmlFor="userName">Full Name</label>
                  <input
                    type="text"
                    id="userName"
                    name="userName"
                    value={userData.userName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="userEmail">Email Address</label>
                  <input
                    type="email"
                    id="userEmail"
                    name="userEmail"
                    value={userData.userEmail}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={userData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    name="address"
                    value={userData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                    rows="4"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button 
                    type="button"
                    onClick={handleSave}
                    className="btn-save"
                  >
                    ✓ Save Changes
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn-cancel"
                  >
                    ✕ Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-view">
                <div className="profile-item">
                  <label>Full Name:</label>
                  <p>{userData.userName || "Not set"}</p>
                </div>

                <div className="profile-item">
                  <label>Email Address:</label>
                  <p>{userData.userEmail || "Not set"}</p>
                </div>

                <div className="profile-item">
                  <label>Phone Number:</label>
                  <p>{userData.phone || "Not set"}</p>
                </div>

                <div className="profile-item">
                  <label>Address:</label>
                  <p>{userData.address || "Not set"}</p>
                </div>

                <div className="profile-actions">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="btn-edit"
                  >
                    ✏️ Edit Profile
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="btn-logout"
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="profile-section stats">
            <h2>Account Stats</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">🐾</span>
                <p>Pets Adopted</p>
                <h3>0</h3>
              </div>
              <div className="stat-card">
                <span className="stat-icon">❤️</span>
                <p>Favorites</p>
                <h3>0</h3>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📋</span>
                <p>Applications</p>
                <h3>0</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
