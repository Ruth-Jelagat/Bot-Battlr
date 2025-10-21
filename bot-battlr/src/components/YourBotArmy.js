import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, removeBot }) {
  return (
    <div>
      <h2>Your Bot Army</h2>
      {army.length === 0 ? (
        <p>No bots enlisted yet.</p>
      ) : (
        <div className="bot-grid">
          {army.map((bot) => (
            <BotCard key={bot.id} bot={bot} action={() => removeBot(bot.id)} actionLabel="Remove" />
          ))}
        </div>
      )}
    </div>
  );
}

export default YourBotArmy;
