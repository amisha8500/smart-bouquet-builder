import { useState } from "react";
import "./App.css";
import { flowers } from "./data/flowers";

const bouquetDesigns = {
  "Soft pink": {
    name: "Blushing Romance",
    description: "Pink roses, tulips and delicate blossoms",
    flowers: ["🌹", "🌷", "🌸", "🌹", "🌸", "🌷"],
    price: 58,
  },
  "Romantic red": {
    name: "Crimson Devotion",
    description: "Rich red roses with romantic greenery",
    flowers: ["🌹", "🌹", "🌹", "🌺", "🌹", "🌺"],
    price: 64,
  },
  "Sunny yellow": {
    name: "Golden Joy",
    description: "Cheerful sunflowers and golden blossoms",
    flowers: ["🌻", "🌼", "🌻", "🌼", "🌻", "🌼"],
    price: 52,
  },
  "Elegant white": {
    name: "Ivory Grace",
    description: "Elegant white flowers with soft greenery",
    flowers: ["🤍", "🌼", "🤍", "🌼", "🤍", "🌼"],
    price: 61,
  },
  "Surprise me": {
    name: "Garden Party",
    description: "A colourful mixture of seasonal flowers",
    flowers: ["🌹", "🌻", "🌸", "🌷", "🌺", "🌼"],
    price: 59,
  },
};

function App() {
  const [preferences, setPreferences] = useState({
    occasion: "Anniversary",
    colour: "Soft pink",
    budget: "$40–$60",
  });

  const [bouquet, setBouquet] = useState({
    ...bouquetDesigns["Soft pink"],
    occasion: "Anniversary",
    budget: "$40–$60",
  });

  function updatePreference(event) {
    const { name, value } = event.target;

    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      [name]: value,
    }));
  }

  function createBouquet() {
    const selectedDesign = bouquetDesigns[preferences.colour];

    setBouquet({
      ...selectedDesign,
      occasion: preferences.occasion,
      budget: preferences.budget,
    });
  }

  return (
    <main className="app">
      <header className="header">
        <p className="brand">Petal & Stem</p>

        <nav>
          <a href="#builder">Bouquet Builder</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero">
        <div className="intro">
          <p className="eyebrow">PERSONALIZED FOR EVERY MOMENT</p>
          <h1>Design a bouquet that says exactly what you mean.</h1>
          <p className="description">
            Tell us about the occasion, your style and your budget. We’ll
            create a meaningful bouquet just for you.
          </p>
        </div>

        <div className="builder" id="builder">
          <section className="preferences">
            <p className="step">STEP 1 OF 3</p>
            <h2>Tell us what you’re celebrating</h2>

            <label htmlFor="occasion">Occasion</label>
            <select
              id="occasion"
              name="occasion"
              value={preferences.occasion}
              onChange={updatePreference}
            >
              <option>Anniversary</option>
              <option>Birthday</option>
              <option>Graduation</option>
              <option>Thank you</option>
              <option>Just because</option>
              <option>Wedding</option>
            </select>

            <label htmlFor="colour">Preferred colour</label>
            <select
              id="colour"
              name="colour"
              value={preferences.colour}
              onChange={updatePreference}
            >
              <option>Soft pink</option>
              <option>Romantic red</option>
              <option>Sunny yellow</option>
              <option>Elegant white</option>
              <option>Surprise me</option>
            </select>

            <label htmlFor="budget">Budget</label>
            <select
              id="budget"
              name="budget"
              value={preferences.budget}
              onChange={updatePreference}
            >
              <option>$40–$60</option>
              <option>$60–$80</option>
              <option>$80–$100</option>
              <option>$100+</option>
            </select>

            <button type="button" onClick={createBouquet}>
              Create my bouquet
            </button>
          </section>

          <section className="preview">
            <p className="preview-label">
              {bouquet.occasion.toUpperCase()} BOUQUET
            </p>

            <div className="bouquet">
              <span className="flower flower-one">{bouquet.flowers[0]}</span>
              <span className="flower flower-two">{bouquet.flowers[1]}</span>
              <span className="flower flower-three">{bouquet.flowers[2]}</span>
              <span className="flower flower-four">{bouquet.flowers[3]}</span>
              <span className="flower flower-five">{bouquet.flowers[4]}</span>
              <span className="flower flower-six">{bouquet.flowers[5]}</span>

              <span className="greenery greenery-one">🌿</span>
              <span className="greenery greenery-two">🌿</span>

              <div className="wrap"></div>
              <div className="ribbon">♡</div>
            </div>

            <h3>{bouquet.name}</h3>
            <p>{bouquet.description}</p>
            <strong>${bouquet.price}</strong>
            <p>Selected budget: {bouquet.budget}</p>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;