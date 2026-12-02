import React from "react";

const AnimalInfoPage = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold text-emerald-700 text-center">
        🐾 Animal Health, Feeding & Info
      </h1>


      <div className="bg-white p-6 rounded-xl shadow-md space-y-5">
        <h2 className="text-2xl font-bold text-emerald-600">🐄 Cow</h2>

        {/* Info */}
        <div>
          <h3 className="text-xl font-semibold">General Information</h3>
          <p className="text-gray-700">
            Cows are raised for milk  production. They need high-quality fodder,
            clean water, and proper shelter.
          </p>
        </div>

        {/* Feeding */}
        <div>
          <h3 className="text-xl font-semibold">Feeding Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Green Fodder: 15–20 kg/day</li>
            <li>Dry Fodder: 6–8 kg/day</li>
            <li>Concentrate: 3–5 kg/day</li>
            <li>Fresh Water: 40–60 liters/day</li>
          </ul>
        </div>

        {/* Health */}
        <div>
          <h3 className="text-xl font-semibold">Health Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Vaccinate against FMD, HS, BQ</li>
            <li>Deworm every 3 months</li>
            <li>Check for mastitis and parasites</li>
          </ul>
        </div>
      </div>

      
      <div className="bg-white p-6 rounded-xl shadow-md space-y-5">
        <h2 className="text-2xl font-bold text-emerald-600">🐑 Sheep</h2>

        {/* Info */}
        <div>
          <h3 className="text-xl font-semibold">General Information</h3>
          <p className="text-gray-700">
            Sheep are raised for wool, meat, and milk. They thrive in grazing environments.
          </p>
        </div>

        {/* Feeding */}
        <div>
          <h3 className="text-xl font-semibold">Feeding Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Green Grass: 3–5 kg/day</li>
            <li>Dry Fodder: 1–2 kg/day</li>
            <li>Grain Mix: 300–500 g/day</li>
            <li>Mineral blocks for better immunity</li>
          </ul>
        </div>

        {/* Health */}
        <div>
          <h3 className="text-xl font-semibold">Health Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Vaccinate against PPR, Enterotoxemia</li>
            <li>Deworm every 2–3 months</li>
            <li>Hoof trimming regularly</li>
          </ul>
        </div>
      </div>

      
      <div className="bg-white p-6 rounded-xl shadow-md space-y-5">
        <h2 className="text-2xl font-bold text-emerald-600">🐔 Chicken</h2>

        {/* Info */}
        <div>
          <h3 className="text-xl font-semibold">General Information</h3>
          <p className="text-gray-700">
            Chickens are raised for eggs (layers) and meat (broilers). They require clean
            housing and balanced feed.
          </p>
        </div>

        {/* Feeding */}
        <div>
          <h3 className="text-xl font-semibold">Feeding Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Starter Feed: 40–60 g/day</li>
            <li>Grower Feed: 60–80 g/day</li>
            <li>Layer Feed: 100–120 g/day</li>
            <li>Calcium supplements for laying hens</li>
          </ul>
        </div>

        {/* Health */}
        <div>
          <h3 className="text-xl font-semibold">Health Guidelines</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Vaccinate against ND, IB, IBD</li>
            <li>Clean coop regularly to avoid infections</li>
            <li>Check for mites, lice, and parasites</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnimalInfoPage;
