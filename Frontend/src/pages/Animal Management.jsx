import React, { useState } from "react";

const AnimalManagement = () => {
  const [animalType, setAnimalType] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [production, setProduction] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");

  // Dynamic age limits based on animal
  const getAgeLimit = () => {
    switch (animalType) {
      case "Cow":
        return { min: 0, max: 20 };
      case "Sheep":
        return { min: 0, max: 12 };
      case "Chicken":
        return { min: 0, max: 10 };
      default:
        return { min: 0, max: 100 };
    }
  };

  // Dynamic weight limits based on animal
  const getWeightLimit = () => {
    switch (animalType) {
      case "Cow":
        return { min: 0, max: 1700 };
      case "Sheep":
        return { min: 0, max: 350 };
      case "Chicken":
        return { min: 0, max: 8 };
      default:
        return { min: 0, max: 9999 };
    }
  };

  const getFoodRecommendation = () => {
    let foodAmount = 0;
    let foodType = "";

    switch (animalType) {
      case "Cow":
        foodAmount = (weight * 0.03).toFixed(1);
        foodType =
          production === "High"
            ? "Green fodder + Concentrate Mix + Mineral Supplements"
            : "Dry Fodder + Silage + Little Concentrate";
        break;

      case "Sheep":
        foodAmount = (weight * 0.035).toFixed(1);
        foodType =
          production === "High"
            ? "Green Grass + Pellets + Mineral Supplements"
            : "Dry Grass + Basic Pellets";
        break;

      case "Chicken":
        foodAmount = (weight * 0.12).toFixed(2);
        foodType =
          production === "High"
            ? "Layer Feed + Calcium Supplements + Grains"
            : "Starter Feed / Grower Feed + Small Grains";
        break;

      default:
        foodType = "Please choose a valid animal type.";
    }

    setAnalysisResult(`
      Recommended Food Amount: ${foodAmount} kg/day
      Suggested Food Type: ${foodType}
    `);
  };

  const handleAnalyze = () => {
    if (!animalType || !age || !weight || !production) {
      setAnalysisResult("⚠ Please fill all fields before analyzing.");
      return;
    }
    getFoodRecommendation();
  };

  // Get dynamic ranges
  const ageLimit = getAgeLimit();
  const weightLimit = getWeightLimit();

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800 text-center">
        🐾 Animal Management Analysis
      </h1>

      {/* Animal Type */}
      <div>
        <label className="block font-medium">Animal Type</label>
        <select
          className="w-full border p-2 rounded"
          value={animalType}
          onChange={(e) => {
            setAnimalType(e.target.value);
            setWeight("");
            setAge("");
          }}
        >
          <option value="">Select Animal</option>
          <option value="Cow">Cow</option>
          <option value="Sheep">Sheep</option>
          <option value="Chicken">Chicken</option>
        </select>
      </div>

      {/* Age */}
      <div>
        <label className="block font-medium">
          Age (years) — {ageLimit.min} to {ageLimit.max}
        </label>
        <input
          type="number"
          min={ageLimit.min}
          max={ageLimit.max}
          className="w-full border p-2 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter age"
        />
      </div>

      {/* Weight */}
      <div>
        <label className="block font-medium">
          Weight (kg) — {weightLimit.min} to {weightLimit.max}
        </label>
        <input
          type="number"
          min={weightLimit.min}
          max={weightLimit.max}
          className="w-full border p-2 rounded"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight"
        />
      </div>

      {/* Production Level */}
      <div>
        <label className="block font-medium">Production Level</label>
        <select
          className="w-full border p-2 rounded"
          value={production}
          onChange={(e) => setProduction(e.target.value)}
        >
          <option value="">Select Level</option>
          <option value="Low">Low Production</option>
          <option value="Medium">Medium Production</option>
          <option value="High">High Production</option>
        </select>
      </div>

      {/* Analyze Button */}
      <button
        onClick={handleAnalyze}
        className="w-full bg-emerald-600 text-white p-3 rounded hover:bg-emerald-700"
      >
        Analyze
      </button>

      {/* Result Box */}
      {analysisResult && (
        <div className="mt-4 p-4 bg-emerald-50 border rounded">
          <h2 className="font-semibold mb-2">Analysis Result</h2>
          <pre className="whitespace-pre-wrap">{analysisResult}</pre>
        </div>
      )}
    </div>
  );
};

export default AnimalManagement;
