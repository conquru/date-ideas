import React, { useEffect, useRef, useState } from "react";
import { api } from "../api.js";
import Navbar from "../components/Navbar.jsx";
import IdeaCard from "../components/IdeaCard.jsx";
import Dots from "../components/Dots.jsx";

export default function Home() {
  const [ideas, setIdeas] = useState([]);
  const [active, setActive] = useState(0);
  const [bgMode, setBgMode] = useState(
    () => localStorage.getItem("bgMode") || "gradient"
  );
  const trackRef = useRef(null);

  useEffect(() => {
    api.getIdeas().then(setIdeas).catch(() => {});
  }, []);

  const toggleBg = () => {
    const next = bgMode === "gradient" ? "plain" : "gradient";
    setBgMode(next);
    localStorage.setItem("bgMode", next);
  };

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(ideas.length - 1, index));
    const child = track.children[clamped];
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;

    let closest = 0;
    let closestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setActive(closest);
  };

  return (
    <div className={`feed-page bg-${bgMode}`}>
      <Navbar />

      {ideas.length > 0 && (
        <>
          <button className="nav-arrow nav-arrow-left" onClick={() => scrollToIndex(active - 1)}>
            ←
          </button>
          <button className="nav-arrow nav-arrow-right" onClick={() => scrollToIndex(active + 1)}>
            →
          </button>
        </>
      )}

      <div className="feed-track" ref={trackRef} onScroll={handleScroll}>
        {ideas.map((idea) => (
          <div className="feed-slide" key={idea.id}>
            <IdeaCard idea={idea} />
          </div>
        ))}
        {ideas.length === 0 && (
          <div className="empty-state">
            <p>Пока нет идей. Нажмите «+», чтобы добавить первую.</p>
          </div>
        )}
      </div>

      <Dots count={ideas.length} active={active} />

      <button className="icon-btn bg-toggle-btn" onClick={toggleBg} title="Сменить фон">
        {bgMode === "gradient" ? "◐" : "◑"}
      </button>
    </div>
  );
}
