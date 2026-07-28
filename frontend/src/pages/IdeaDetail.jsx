import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";

export default function IdeaDetail() {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.getIdea(id).then(setIdea).catch(() => {});
  }, [id]);

  if (!idea) return null;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад
      </button>

      <div className="detail-card">
        <h1>{idea.title}</h1>
        {idea.place && <p className="detail-meta">{idea.place}</p>}
        {idea.description && <p className="detail-description">{idea.description}</p>}
      </div>

      <button className="icon-btn edit-btn" onClick={() => navigate(`/ideas/${id}/edit`)}>
        ✎
      </button>
    </div>
  );
}
