import React from "react";

function BotCard({ bot, action, actionLabel }) {
  return (
    <div className="bot-card">
      <img src={bot.avatar_url} alt={bot.name} className="bot-avatar" />
      <h3>{bot.name}</h3>
      <p><strong>Health:</strong> {bot.health}</p>
      <p><strong>Damage:</strong> {bot.damage}</p>
      <p><strong>Armor:</strong> {bot.armor}</p>
      <p><em>{bot.catchphrase}</em></p>
      <button onClick={() => action(bot)}>{actionLabel}</button>
    </div>
  );
}

export default BotCard;
