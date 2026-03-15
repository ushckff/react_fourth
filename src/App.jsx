import "./App.css";
import countries from "../data.json";
import CountryCard from "./CountryCard";

function App() {
  return (
    <>
      <header className="header">Where in the world?</header>
      <main className="counties">
        {countries.map((country) => (
          <CountryCard country={country} />
        ))}
      </main>
    </>
  );
}

export default App;
