import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { email, logout, getProfile } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    getProfile();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="container mt-5 text-center">
      <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h2>Mi Perfil 🔓</h2>
        <p className="lead fw-bold mt-3">{email}</p> {/* Mostramos el email */}
        <button className="btn btn-danger mt-3" onClick={handleLogout}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Profile;