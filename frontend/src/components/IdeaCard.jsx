import React from "react";
import { useNavigate } from "react-router-dom";

export default function IdeaCard({ idea }) {
  const navigate = useNavigate();

  return (
    <div className="idea-card" onClick={() => navigate(`/ideas/${idea.id}`)}>
      <h2>{idea.title}</h2>
      {idea.place && <p className="idea-card-place">{idea.place}</p>}
      {idea.description && <p className="idea-card-description">{idea.description}</p>}
    </div>
  );
}
