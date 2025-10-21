import React, { useState, useEffect } from "react";
import BotCollection from "./components/BotCollection";
import YourBotArmy from "./components/YourBotArmy";
import "./App.css";

function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);

  // Fetch bots from backend
  useEffect(() => {
    fetch("/bots")
      .then((res) => res.json())
      .then((data) => setBots(data))
      .catch((err) => console.error("Failed to fetch bots:", err));
  }, []);

  // Add a bot to your army
  const enlistBot = (bot) => {
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  };

  // Remove a bot from your army
  const removeBot = (botId) => {
    setArmy(army.filter((b) => b.id !== botId));
  };

  return (
    <div className="App">
      <h1>Bot-Battlr</h1>
      <YourBotArmy army={army} removeBot={removeBot} />
      <BotCollection bots={bots} enlistBot={enlistBot} />
    </div>
  );
}

export default App;
