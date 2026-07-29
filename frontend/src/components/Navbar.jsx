import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../App.jsx";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleRandom = async () => {
    try {
      const idea = await api.getRandomIdea();
      navigate(`/ideas/${idea.id}`);
    } catch {
      // если идей ещё нет — просто ничего не делаем
    }
  };

  return (
    <div className="navbar">
      <button className="icon-btn add-btn" onClick={() => navigate("/ideas/new")}>
        +
      </button>

      <button className="random-btn" onClick={handleRandom}>
        случайная идея
      </button>

      <button className="random-btn logout-btn" onClick={logout}>
        выход
      </button>
    </div>
  );
}
