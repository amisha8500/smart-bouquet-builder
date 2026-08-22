import { flowers } from "../data/flowers";

const budgetLimits = {
  "$40–$60": 60,
  "$60–$80": 80,
  "$80–$100": 100,
  "$100+": 120,
};

const colourValues = {
  "Soft pink": "pink",
  "Romantic red": "red",
  "Sunny yellow": "yellow",
  "Elegant white": "white",
  "Surprise me": null,
};

const bouquetNames = {
  "Soft pink": "Blushing Harmony",
  "Romantic red": "Crimson Devotion",
  "Sunny yellow": "Golden Joy",
  "Elegant white": "Ivory Grace",
  "Surprise me": "Garden Party",
};

function calculateFlowerScore(flower, preferences) {
  const preferredColour = colourValues[preferences.colour];
  const occasion = preferences.occasion.toLowerCase();

  let score = 0;

  if (preferredColour && flower.colors.includes(preferredColour)) {
    score += 5;
  }

  if (!preferredColour) {
    score += 1;
  }

  if (flower.occasions.includes(occasion)) {
    score += 4;
  }

  if (flower.price <= 6) {
    score += 1;
  }

  return score;
}

export function recommendBouquet(preferences) {
  const maximumBudget = budgetLimits[preferences.budget];
  const wrappingCost = 10;

  const rankedFlowers = flowers
    .map((flower) => ({
      ...flower,
      score: calculateFlowerScore(flower, preferences),
    }))
    .sort((firstFlower, secondFlower) => {
      if (secondFlower.score !== firstFlower.score) {
        return secondFlower.score - firstFlower.score;
      }

      return firstFlower.price - secondFlower.price;
    });

  const candidates = rankedFlowers.slice(0, 5);
  const selectedFlowers = [];

  let totalPrice = wrappingCost;
  let candidateIndex = 0;

  const maximumStems =
    maximumBudget <= 60
      ? 7
      : maximumBudget <= 80
        ? 9
        : maximumBudget <= 100
          ? 11
          : 13;

  while (selectedFlowers.length < maximumStems) {
    const affordableFlowers = candidates.filter(
      (flower) => totalPrice + flower.price <= maximumBudget,
    );

    if (affordableFlowers.length === 0) {
      break;
    }

    const selectedFlower =
      affordableFlowers[candidateIndex % affordableFlowers.length];

    selectedFlowers.push(selectedFlower);
    totalPrice += selectedFlower.price;
    candidateIndex += 1;
  }

  const uniqueFlowerNames = [
    ...new Set(selectedFlowers.map((flower) => flower.name)),
  ];

  return {
    name: bouquetNames[preferences.colour],
    description: uniqueFlowerNames.join(", "),
    flowers: selectedFlowers.map((flower) => flower.emoji),
    flowerDetails: selectedFlowers,
    price: totalPrice,
    stemCount: selectedFlowers.length,
    occasion: preferences.occasion,
    budget: preferences.budget,
  };
}