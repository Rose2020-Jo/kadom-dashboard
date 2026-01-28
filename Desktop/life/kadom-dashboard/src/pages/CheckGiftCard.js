import { useState } from "react";
import axios from "axios";

export default function CheckGiftCard() {
  const [code, setCode] = useState("");
  const [card, setCard] = useState(null);

  const checkCard = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/giftcards/${code}`);
      setCard(res.data);
    } catch (err) {
      alert("Code invalide");
      setCard(null);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Vérifier une carte</h2>

      <input
        type="text"
        placeholder="Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={checkCard}>Vérifier</button>

      {card && (
        <div style={{ marginTop: 20 }}>
          <p>Montant : {card.amount} €</p>
          <p>Solde : {card.balance} €</p>
        </div>
      )}
    </div>
  );
}
