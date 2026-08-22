import { useState } from "react";
import "./App.css";
import { recommendBouquet } from "./utils/recommendBouquet";
import eucalyptus from "./assets/flowers/eucalyptus-green-stem_one.png";

const initialPreferences = {
  occasion: "Anniversary",
  colour: "Soft pink",
  budget: "$40–$60",
};

function App() {
const [preferences, setPreferences] = useState(initialPreferences);

const [bouquet, setBouquet] = useState(() =>
  recommendBouquet(initialPreferences),
);

  function updatePreference(event) {
    const { name, value } = event.target;

    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      [name]: value,
    }));
  }

  function createBouquet() {
  const recommendedBouquet = recommendBouquet(preferences);
  setBouquet(recommendedBouquet);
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
              <option>Dreamy blue</option>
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
              {bouquet.flowers.map((flowerImage, index) => {
              const middleIndex = (bouquet.flowers.length - 1) / 2;
              const distanceFromMiddle = index - middleIndex;
              const horizontalOffset = distanceFromMiddle * 5;
              const verticalOffset = Math.abs(distanceFromMiddle) * 7 - 40;
              const rotation = distanceFromMiddle * 10;

              return (
                <img
                  key={`${flowerImage}-${index}`}
                  className="flower"
                  src={flowerImage}
                  alt=""
                  style={{
                    left: `calc(50% + ${horizontalOffset}px)`,
                    top: `${verticalOffset}px`,
                    transform: `translateX(-50%) rotate(${rotation}deg)`,
                    zIndex: Math.round(10 - Math.abs(distanceFromMiddle)),
                  }}
                />
              );
            })}

              <div className="wrap"></div>
              <div className="ribbon">♡</div>
            </div>

            <h3>{bouquet.name}</h3>
            <p>{bouquet.description}</p>
            <strong>${bouquet.price}</strong>
            <p>
              {bouquet.stemCount} stems · Selected budget: {bouquet.budget}
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;