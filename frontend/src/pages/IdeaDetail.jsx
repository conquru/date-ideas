import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import CardHearts from "../components/CardHearts.jsx";

const WAVE_A = "/images/wave-1.jpg";
const WAVE_B = "/images/wave-2.jpg";

export default function IdeaDetail() {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.getIdea(id).then(setIdea).catch(() => {});
  }, [id]);

  if (!idea) return null;

  const wave = idea.id % 2 === 0 ? WAVE_A : WAVE_B;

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
            backgroundImage: `url('${wave}')`,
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
