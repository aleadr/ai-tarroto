import React, { useState } from 'react';
import TarotCard from './TarotCard';
import './TarotReading.css';

// Tarot card dataset
const TAROT_CARDS = [
  // 22 Major Arcana
  { name: "The Fool", meaning: "New beginnings", image: "/cards/00-TheFool.png" },
  { name: "The Magician", meaning: "Manifestation", image: "/cards/01-TheMagician.png" },
  { name: "High Priestess", meaning: "Intuition", image: "/cards/02-TheHighPriestess.png" },
  { name: "The Empress", meaning: "Femininity", image: "/cards/03-TheEmpress.png" },
  { name: "The Emperor", meaning: "Authority", image: "/cards/04-TheEmperor.png" },
  { name: "The Hierophant", meaning: "Wisdom", image: "/cards/05-TheHierophant.png" },
  { name: "The Lovers", meaning: "Love", image: "/cards/06-TheLovers.png" },
  { name: "The Chariot", meaning: "Control", image: "/cards/07-TheChariot.png" },
  { name: "Strength", meaning: "Courage", image: "/cards/08-Strength.png" },
  { name: "The Hermit", meaning: "Guidance", image: "/cards/09-TheHermit.png" },
  { name: "Wheel Fortune", meaning: "Destiny", image: "/cards/10-WheelOfFortune.png" },
  { name: "Justice", meaning: "Fairness", image: "/cards/11-Justice.png" },
  { name: "Hanged Man", meaning: "Surrender", image: "/cards/12-TheHangedMan.png" },
  { name: "Death", meaning: "Change", image: "/cards/13-Death.png" },
  { name: "Temperance", meaning: "Balance", image: "/cards/14-Temperance.png" },
  { name: "The Devil", meaning: "Restriction", image: "/cards/15-TheDevil.png" },
  { name: "The Tower", meaning: "Chaos", image: "/cards/16-TheTower.png" },
  { name: "The Star", meaning: "Hope", image: "/cards/17-TheStar.png" },
  { name: "The Moon", meaning: "Illusion", image: "/cards/18-TheMoon.png" },
  { name: "The Sun", meaning: "Success", image: "/cards/19-TheSun.png" },
  { name: "Judgement", meaning: "Rebirth", image: "/cards/20-Judgement.png" },
  { name: "The World", meaning: "Completion", image: "/cards/21-TheWorld.png" },

  // Minor Arcana - Cups
  { name: "Ace of Cups", meaning: "Emotional beginnings", image: "/cards/Cups01.png" },
  { name: "Two of Cups", meaning: "Partnership", image: "/cards/Cups02.png" },
  { name: "Three of Cups", meaning: "Celebration", image: "/cards/Cups03.png" },
  { name: "Four of Cups", meaning: "Apathy", image: "/cards/Cups04.png" },
  { name: "Five of Cups", meaning: "Loss", image: "/cards/Cups05.png" },
  { name: "Six of Cups", meaning: "Nostalgia", image: "/cards/Cups06.png" },
  { name: "Seven of Cups", meaning: "Choices", image: "/cards/Cups07.png" },
  { name: "Eight of Cups", meaning: "Walking away", image: "/cards/Cups08.png" },
  { name: "Nine of Cups", meaning: "Contentment", image: "/cards/Cups09.png" },
  { name: "Ten of Cups", meaning: "Harmony", image: "/cards/Cups10.png" },
  { name: "Page of Cups", meaning: "Curiosity", image: "/cards/Cups11.png" },
  { name: "Knight of Cups", meaning: "Romance", image: "/cards/Cups12.png" },
  { name: "Queen of Cups", meaning: "Compassion", image: "/cards/Cups13.png" },
  { name: "King of Cups", meaning: "Emotional balance", image: "/cards/Cups14.png" },

  // Minor Arcana - Pentacles
  { name: "Ace of Pentacles", meaning: "Opportunity", image: "/cards/Pentacles01.png" },
  { name: "Two of Pentacles", meaning: "Adaptability", image: "/cards/Pentacles02.png" },
  { name: "Three of Pentacles", meaning: "Collaboration", image: "/cards/Pentacles03.png" },
  { name: "Four of Pentacles", meaning: "Control", image: "/cards/Pentacles04.png" },
  { name: "Five of Pentacles", meaning: "Hardship", image: "/cards/Pentacles05.png" },
  { name: "Six of Pentacles", meaning: "Generosity", image: "/cards/Pentacles06.png" },
  { name: "Seven of Pentacles", meaning: "Patience", image: "/cards/Pentacles07.png" },
  { name: "Eight of Pentacles", meaning: "Skill development", image: "/cards/Pentacles08.png" },
  { name: "Nine of Pentacles", meaning: "Independence", image: "/cards/Pentacles09.png" },
  { name: "Ten of Pentacles", meaning: "Legacy", image: "/cards/Pentacles10.png" },
  { name: "Page of Pentacles", meaning: "Ambition", image: "/cards/Pentacles11.png" },
  { name: "Knight of Pentacles", meaning: "Practicality", image: "/cards/Pentacles12.png" },
  { name: "Queen of Pentacles", meaning: "Nurturing", image: "/cards/Pentacles13.png" },
  { name: "King of Pentacles", meaning: "Abundance", image: "/cards/Pentacles14.png" },

  // Minor Arcana - Swords
  { name: "Ace of Swords", meaning: "Clarity", image: "/cards/Swords01.png" },
  { name: "Two of Swords", meaning: "Difficult decisions", image: "/cards/Swords02.png" },
  { name: "Three of Swords", meaning: "Heartbreak", image: "/cards/Swords03.png" },
  { name: "Four of Swords", meaning: "Rest", image: "/cards/Swords04.png" },
  { name: "Five of Swords", meaning: "Conflict", image: "/cards/Swords05.png" },
  { name: "Six of Swords", meaning: "Transition", image: "/cards/Swords06.png" },
  { name: "Seven of Swords", meaning: "Deception", image: "/cards/Swords07.png" },
  { name: "Eight of Swords", meaning: "Restriction", image: "/cards/Swords08.png" },
  { name: "Nine of Swords", meaning: "Anxiety", image: "/cards/Swords09.png" },
  { name: "Ten of Swords", meaning: "Defeat", image: "/cards/Swords10.png" },
  { name: "Page of Swords", meaning: "Curiosity", image: "/cards/Swords11.png" },
  { name: "Knight of Swords", meaning: "Ambition", image: "/cards/Swords12.png" },
  { name: "Queen of Swords", meaning: "Independence", image: "/cards/Swords13.png" },
  { name: "King of Swords", meaning: "Intellect", image: "/cards/Swords14.png" },

  // Minor Arcana - Wands
  { name: "Ace of Wands", meaning: "Inspiration", image: "/cards/Wands01.png" },
  { name: "Two of Wands", meaning: "Planning", image: "/cards/Wands02.png" },
  { name: "Three of Wands", meaning: "Expansion", image: "/cards/Wands03.png" },
  { name: "Four of Wands", meaning: "Community", image: "/cards/Wands04.png" },
  { name: "Five of Wands", meaning: "Competition", image: "/cards/Wands05.png" },
  { name: "Six of Wands", meaning: "Victory", image: "/cards/Wands06.png" },
  { name: "Seven of Wands", meaning: "Challenge", image: "/cards/Wands07.png" },
  { name: "Eight of Wands", meaning: "Speed", image: "/cards/Wands08.png" },
  { name: "Nine of Wands", meaning: "Resilience", image: "/cards/Wands09.png" },
  { name: "Ten of Wands", meaning: "Burden", image: "/cards/Wands10.png" },
  { name: "Page of Wands", meaning: "Exploration", image: "/cards/Wands11.png" },
  { name: "Knight of Wands", meaning: "Passion", image: "/cards/Wands12.png" },
  { name: "Queen of Wands", meaning: "Confidence", image: "/cards/Wands13.png" },
  { name: "King of Wands", meaning: "Leadership", image: "/cards/Wands14.png" },
];

const TarotReading = () => {
  const [advice, setAdvice] = useState('');
  const [cards, setCards] = useState([]);
  const [reading, setReading] = useState('');
  const [isDisabled, setIsDisabled] = useState(false);
  const [showNewReading, setShowNewReading] = useState(false);
  const [showMysticalLoading, setShowMysticalLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showDonateInfo, setShowDonateInfo] = useState(false);

  const handleAdviceChange = (e) => {
    // Only allow changes if not disabled
    if (!isDisabled) {
      setAdvice(e.target.value);
    }
  };

  const drawCards = () => {
    const userAdvice = advice.trim();
    if (!userAdvice || isDisabled) return;

    setIsDisabled(true);
    setReading('');
    setShowNewReading(false);
    setShowMysticalLoading(false);
    setShowMessage(true);

    // Shuffle and select 3 cards
    const shuffled = [...TAROT_CARDS].sort(() => 0.5 - Math.random());
    const selectedCards = shuffled.slice(0, 3);

    // Display cards immediately
    setCards(selectedCards);

    // Show mystical loading animation while generating AI reading
    setTimeout(() => {
      setShowMysticalLoading(true);
    }, 1000);

    // Generate AI reading with user advice
    generateReadingWithDelay(selectedCards, userAdvice);
  };

  const generateReadingWithDelay = async (selectedCards, userAdvice) => {
    setShowDonateInfo(true);

    try {
      const response = await fetch('https://tarroto-worker.tarroto.workers.dev/api/reading', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ cards: selectedCards, userAdvice })
      });

      if (!response.ok) throw new Error('API error');
      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setReading(data.reading || data.fallback);
      setShowMysticalLoading(false);
      setShowNewReading(true);
    } catch (error) {
      console.error('Error generating reading:', error);
      setReading(`Cards: ${selectedCards.map(c => c.name).join(', ')}. Based on your situation: ${userAdvice}. Reflect on this guidance.`);
      setShowNewReading(true);
      setShowMysticalLoading(false);
      setShowDonateInfo(true);
    } finally {
      setShowMessage(false);
    }
  };

  const resetReading = () => {
    setShowDonateInfo(true);
    setAdvice('');
    setCards([]);
    setReading('');
    setIsDisabled(false);
    setShowNewReading(false);
    setShowMysticalLoading(false);
    setShowMessage(false);
  };

  return (
    <div className={`app ${showNewReading ? 'expanded' : ''}`} id="app">
      <h1>Tarot Card Reader 🔮</h1>
      <p>Calm and take a breath. Write the advice you need. Before you draw a card, think about your question or situation. Let universal energies guide you.</p>

      <div className="advice-section">
        <label htmlFor="adviceInput">Tell me how could I be advice:</label>
        <textarea
          id="adviceInput"
          value={advice}
          onChange={handleAdviceChange}
          placeholder="Share your situation or question (max 200 characters)"
          maxLength="200"
          rows="3"
          disabled={isDisabled}
        />
        <div className="char-count">{advice.length}/200 characters</div>
      </div>

      <button
        id="drawButton"
        onClick={drawCards}
        disabled={!advice.trim() || isDisabled}
        className={isDisabled ? 'loading' : ''}
      >
        {isDisabled ? 'Drawing cards...' : 'Draw Tarot Cards'}
      </button>

      {showMessage && (
        showMysticalLoading ? (
          <div id="message" className="wave-loading">
            <div className="wave-text">Reading your universe.</div>
            <div className="wave-container">
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
            </div>
          </div>
        ) : (
          <div id="message"></div>
        )
      )}

      <div id="tarotCards" className={`tarot-cards-container ${cards.length === 0 ? 'hidden' : ''}`}>
        {cards.map((card, index) => (
          <TarotCard key={index} card={card} index={index} />
        ))}
      </div>

      <div id="readingResult" className={`reading-result ${!reading ? 'hidden' : ''}`}>
        {reading && <p dangerouslySetInnerHTML={{ __html: reading }} />}
      </div>

      {showNewReading && (
        <button id="newReadingButton" onClick={resetReading}>
          New Reading
        </button>
      )}

      {showDonateInfo && (
        <div className="donate-info-overlay">
          <div className="donate-info-modal">
            <h3>✨ Support the Magic ✨</h3>
            <p>Consider making a donation - it can help eliminate misfortune and bring positive energy into your life. Your support helps maintain this free service!</p>
            <div className="donate-buttons">
              <button
                className="tip-btn donate-btn"
                onClick={() => {
                  window.open('https://cwallet.com/t/T8FCFOQD', '_blank', 'width=600,height=700,scrollbars=yes,resizable=yes');
                  setShowDonateInfo(false);
                }}
              >
                Tip Me (Crypto)
              </button>
              <button
                className="next-time-btn"
                onClick={() => setShowDonateInfo(false)}
              >
                Next Time
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TarotReading;
