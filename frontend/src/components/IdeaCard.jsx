import React from "react";
import { useNavigate } from "react-router-dom";
import CardHearts from "./CardHearts.jsx";
import waveA from "../assets/wave-1.svg";
import waveB from "../assets/wave-2.svg";

export default function IdeaCard({ idea }) {
  const navigate = useNavigate();
  const wave = idea.id % 2 === 0 ? waveA : waveB;

  return (
    <div className="idea-card-wrapper">
      <CardHearts />
      <div
        className="idea-card"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.55), rgba(255,255,255,0.55)), url(${wave})`,
        }}
        onClick={() => navigate(`/ideas/${idea.id}`)}
      >
        <h2>{idea.title}</h2>
        {idea.place && <p className="idea-card-place">{idea.place}</p>}
        {idea.description && <p className="idea-card-description">{idea.description}</p>}
        <p className="idea-card-author">добавил: {idea.username}</p>
      </div>
    </div>
  );
}
