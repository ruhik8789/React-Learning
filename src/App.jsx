import "./App.css";
import boy from "./images/boy.avif";
import { useState, useReducer } from "react";

function Header({ name, date }) {
  return (
    <header>
      <h1>{name}'s App</h1>
      <p>Copyright {date}</p>
    </header>
  );
}

function Main({ dishes }) {
  // console.log(dishes);
  return (
    <main>
      <img src={boy} alt="Boy" height={200}/>
      <ul>
        {dishes.map((dish) => (
          <li key={dish.id} style={{ listStyleType: "none" }}>
            {dish.title}
          </li>
        ))}
      </ul>
    </main>
  );
}

const items = [
  "Macaroni and Cheese",
  "Salmon with Potatoes",
  "Tofu with Vegetables",
];

let dishObjects = items.map((dish, i) => ({
  id: i,
  title: dish,
}));

// console.log(dishObjects);

function App() {
  const [status, setStatus] = useState("closed");
  return (
    <>
      <h1>Restaurant is {status}</h1>
      <button onClick={() => setStatus(status === "closed" ? "open" : "closed")}>click me!!!</button>
      <Header name="Bharadwaj" date={new Date().getFullYear()} />
      <Main dishes={dishObjects} />
    </>
  );
}

export default App;
