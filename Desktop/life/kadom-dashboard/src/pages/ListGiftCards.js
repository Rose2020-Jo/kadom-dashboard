import { useEffect, useState } from "react";
import axios from "axios";

export default function ListGiftCards() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/giftcards")
      .then(res => setCards(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des cartes cadeaux</h2>

      {cards.map(card => (
        <div key={card.id} style={{ marginBottom: 10 }}>
          <p><strong>{card.code}</strong></p>
          <p>Montant : {card.amount} €</p>
          <p>Solde : {card.balance} €</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
