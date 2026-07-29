import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import CardHearts from "../components/CardHearts.jsx";
import waveA from "../assets/wave-1.svg";
import waveB from "../assets/wave-2.svg";

export default function IdeaDetail() {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.getIdea(id).then(setIdea).catch(() => {});
  }, [id]);

  if (!idea) return null;

  const wave = idea.id % 2 === 0 ? waveA : waveB;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад
      </button>

      <div className="detail-card-wrapper">
        <CardHearts />
        <div
          className="detail-card"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.55), rgba(255,255,255,0.55)), url(${wave})`,
          }}
        >
          <h1>{idea.title}</h1>
          {idea.place && <p className="detail-meta">{idea.place}</p>}
          {idea.description && <p className="detail-description">{idea.description}</p>}
          <p className="detail-author">добавил: {idea.username}</p>
        </div>
      </div>

      <button className="icon-btn edit-btn" onClick={() => navigate(`/ideas/${id}/edit`)}>
        ✎
      </button>
    </div>
  );
}
