import { useState } from "react";
import axios from "axios";

export default function UseGiftCard() {
  const [code, setCode] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  const useCard = async () => {
    try {
      const res = await axios.post("http://localhost:4000/giftcards/use", {
        code,
        amount: Number(amount),
      });
      setResult(res.data);
    } catch (err) {
      alert("Impossible d'utiliser la carte");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Utiliser une carte</h2>

      <input
        type="text"
        placeholder="Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <input
        type="number"
        placeholder="Montant à débiter"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={useCard}>Débiter</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <p>Solde restant : {result.balance} €</p>
        </div>
      )}
    </div>
  );
}
