import React from "react";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UserLogout = () => {
const token = localStorage.getItem("token");
const navigate=useNavigate();
axios.get(`${import.meta.env.VITE_BASE_URL}/users/logout`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
})
  .then((response) => {
   
    localStorage.removeItem("token");
    const { setUser } = useContext(userDataContext);
    setUser(null);
    navigate("/login");
  })
  .catch((error) => {
    // Handle logout error
    console.error("Error occurred while logging out:", error);
  });

return (
    <div>userlogout</div>
)
}

export default UserLogout;