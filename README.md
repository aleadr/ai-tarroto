# Tarroto 🔮

**A mystical journey into self-discovery, powered by modern AI.**

[**✨ Experience the Magic (Live Demo)**](https://tarroto-8k2.pages.dev/)

---

## 🧠 Powered by Mistral-Nemo AI
**Running on Blackbox AI**

<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <a href="https://mistral.ai" target="_blank">
          <img src="https://avatars.githubusercontent.com/u/132372032?s=200&v=4" alt="Mistral AI" width="100"/>
        </a>
        <br/>
        <sub><b>Mistral AI</b></sub>
      </td>
      <td align="center" width="50%">
        <a href="https://blackbox.ai" target="_blank">
          <img src="https://www.blackbox.ai/logo-white.svg" alt="Blackbox AI" width="140" style="filter: brightness(0);"/>
        </a>
        <br/>
        <sub><b>Blackbox AI</b></sub>
      </td>
    </tr>
  </table>
</div>


Tarroto goes beyond simple card definitions. We harness the advanced capabilities of **Mistral-Nemo**, a cutting-edge AI model, to act as your personal Tarot Evangelist.

It doesn't just read the cards; it *feels* the connection between them and your unique situation. The AI weaves a narrative that is:
- **Empathetic & Reflective**: Understanding the emotional core of your query.
- **Context-Aware**: Synthesizing the Past, Present, and Future into a cohesive story.
- **Empowering**: Leaving you with actionable wisdom and a guiding question.

> [!TIP]
> **Unlock the Magic**  
> [Get your Blackbox AI API Key here](https://blackboxai.partnerlinks.io/8v2wgdjoi494) to power your own applications with Mistral-Nemo.

## 🚀 How to Start Your Journey

To run Tarroto locally, you will need to ignite both the spiritual core (Backend) and the visual vessel (Frontend). You will also need to set up a Blackbox AI API key.

### Prerequisites
- Node.js (v18+)
- npm

### 1. Awaken the Oracle (Backend)
The backend connects to the AI ether.
> *For detailed setup instructions (secrets, deployment), consult the [Oracle's Manual](server/README.md).*

```bash
cd server
npm install
npm run dev
```
*The oracle listens on `http://localhost:8787`*

### 2. Open the Portal (Frontend)
In a new terminal, launch the user interface.
```bash
# Ensure you are in the project root
npm install
npm run dev
```
*Step into the portal at `http://localhost:5173`*

## 📂 The Architecture of Fate (Project Structure)

```
tarroto/
├── 📂 public/             # The Artifacts (Tarot Card Images)
├── 📂 server/             # The Oracle's Mind (Backend API)
│   ├── src/
│   │   └── index.ts    # The Channeling Logic (Hono + AI)
│   └── package.json
├── 📂 src/                # The Visual Realm (Frontend)
│   ├── components/     # The Elements (React Components)
│   │   ├── TarotCard.jsx
│   │   └── TarotReading.jsx
│   ├── App.jsx         # The Canvas
│   └── main.jsx        # The Spark
├── index.html
├── package.json
└── vite.config.js
```

## ✍️ About the Creator

Crafted with intention by **aleadr**.

*A technical showcase of applied AI engineering, demonstrating the integration of Large Language Models (Mistral-Nemo) for complex narrative generation. This project highlights the potential of AI to deliver context-aware, empathetic interactions within modern web architectures.*

[![Tip with CWallet](https://img.shields.io/badge/Support%20the%20Magic-CWallet-101010?style=for-the-badge&logo=wallet&logoColor=white)](https://cwallet.com/t/2V1QBVUU)

---
*"The cards tell a story, but you hold the pen."* ✨

<p align="center">Made with ☕ from 'Hemera Coffee' (Instagram: @hemeracoffee) in Cikarang, Jawa Barat, Indonesia 2025.</p>