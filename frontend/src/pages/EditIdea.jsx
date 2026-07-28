import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";

export default function EditIdea() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [place, setPlace] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.getIdea(id).then((idea) => {
      setTitle(idea.title || "");
      setPlace(idea.place || "");
      setDescription(idea.description || "");
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) {
      setError("Укажите название идеи");
      return;
    }
    try {
      await api.updateIdea(id, { title, place, description });
      navigate(`/ideas/${id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Удалить эту идею безвозвратно?")) return;
    await api.deleteIdea(id);
    navigate("/");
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
          сохранить изменения
        </button>
        <button type="button" className="delete-btn" onClick={handleDelete}>
          удалить идею
        </button>
      </form>
    </div>
  );
}
