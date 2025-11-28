import React from 'react';
import './TarotCard.css';

const TarotCard = ({ card, index }) => {
  return (
    <div className="tarot-card" style={{ animationDelay: `${index * 0.2}s` }}>
      <div className="tarot-card-content">
        <img src={card.image} alt={card.name} className="tarot-card-image" />
        <div className="tarot-card-name">{card.name}</div>
        <div className="tarot-card-meaning">{card.meaning}</div>
      </div>
    </div>
  );
};

export default TarotCard;