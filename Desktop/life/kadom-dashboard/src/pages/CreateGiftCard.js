import { useState } from "react";
import axios from "axios";

export default function CreateGiftCard() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  const createCard = async () => {
    try {
      const res = await axios.post("http://localhost:4000/giftcards/create", {
        amount: Number(amount),
      });
      setResult(res.data.giftCard);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la création");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Créer une carte cadeau</h2>

      <input
        type="number"
        placeholder="Montant"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={createCard}>Créer</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Carte créée :</h3>
          <p>Code : {result.code}</p>
          <p>Montant : {result.amount} €</p>
          <p>Solde : {result.balance} €</p>
        </div>
      )}
    </div>
  );
}
