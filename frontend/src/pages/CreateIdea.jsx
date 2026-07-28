import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function CreateIdea() {
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) {
      setError("Укажите название идеи");
      return;
    }
    try {
      const idea = await api.createIdea({ title, place, description });
      navigate(`/ideas/${idea.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="form-page">
      <form className="event-form" onSubmit={handleSubmit}>
        <input
          className="field-title"
          placeholder="Название:"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="field"
          placeholder="Место:"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
        />
        <textarea
          className="field field-description"
          placeholder="Описание:"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="submit-btn">
          создать идею
        </button>
      </form>
    </div>
  );
}
