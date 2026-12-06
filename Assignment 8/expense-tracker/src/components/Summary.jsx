
import {
  Wallet,
  TrendingUp,
  TrendingDown
} from "lucide-react";

function Summary({ income, expense, balance }) {
  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      icon: <Wallet />,
      color: "purple"
    },
    {
      title: "Total Income",
      amount: income,
      icon: <TrendingUp />,
      color: "green"
    },
    {
      title: "Total Expenses",
      amount: expense,
      icon: <TrendingDown />,
      color: "red"
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, index) => (
        <div className="summary-card" key={index}>
          <div className={`summary-icon ${card.color}`}>
            {card.icon}
          </div>

          <div>
            <p>{card.title}</p>
            <h2>₹{card.amount.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Summary;
