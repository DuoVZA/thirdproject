import { useState } from "react";
import PricingCard from "./components/PricingCard/PricingCard";
import "./App.css";

export default function App() {
  const [darkTheme, setDarkTheme] = useState(false);

  const plans = [
    {
      title: "Basic",
      price: "$2.99",
      color: "#1b8f5a",
      features: [true, false, false, false]
    },
    {
      title: "Standard",
      price: "$5.99",
      color: "#2d7df6",
      features: [true, true, true, false],
    },
    {
      title: "Premium",
      price: "$9.99",
      color: "#1c3f74",
      features: [true, true, true, true]
    }
  ];

  return (
    <div className={darkTheme ? "app dark" : "app"}>
      <button
        className="themeBtn"
        onClick={() => setDarkTheme(!darkTheme)}
      >
        Switch Theme
      </button>

      <div className="cards">
        {plans.map((plan, index) => (
          <PricingCard
            key={index}
            title={plan.title}
            price={plan.price}
            color={plan.color}
            features={plan.features}
            highlighted={plan.highlighted}
          />
        ))}
      </div>
    </div>
  );
}