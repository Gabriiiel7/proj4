import { useState } from "react";

export default function App() {
  const [cat, setCat] = useState(null);
  const [banList, setBanList] = useState([]);

  async function discover(currentBanList) {
    let result = null;
    let attempts = 0;

    while (!result && attempts < 20) {
      attempts++;
      const res = await fetch(
        "https://api.thecatapi.com/v1/images/search?has_breeds=1",
        { headers: { "x-api-key": "live_6v2pQ2VL4UQ32CPLGTHhHslx9zqPCArju0xrGAs25yghP5OFccRQ2sno5h8ammJb" } }
      );
      const data = await res.json();
      const item = data[0];
      const breed = item?.breeds?.[0];
      if (!breed) continue;

      const name = breed.name;
      const origin = breed.origin;
      const temperament = breed.temperament?.split(",")[0]?.trim();

      if (currentBanList.includes(origin) || currentBanList.includes(temperament)) continue;

      result = { url: item.url, name, origin, temperament, lifeSpan: breed.life_span };
    }

    if (result) setCat(result);
  }

  function toggleBan(attr) {
    setBanList(prev =>
      prev.includes(attr) ? prev.filter(b => b !== attr) : [...prev, attr]
    );
  }

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "2rem", fontFamily: "sans-serif" }}>
      {/* Left: main content */}
      <div style={{ flex: 1 }}>
        <h1>Veni Vici 🐱</h1>
        <button onClick={() => discover(banList)} style={{ marginBottom: "1rem", padding: "8px 20px", fontSize: 16 }}>
          Discover
        </button>

        {cat && (
          <div>
            <img src={cat.url} alt={cat.name} style={{ width: "100%", maxWidth: 400, display: "block", marginBottom: 12 }} />
            <p><strong>Breed:</strong> {cat.name}</p>
            <p>
              <strong>Origin:</strong>{" "}
              <span
                onClick={() => toggleBan(cat.origin)}
                style={{ cursor: "pointer", textDecoration: "underline", color: banList.includes(cat.origin) ? "red" : "inherit" }}
              >
                {cat.origin}
              </span>
            </p>
            <p>
              <strong>Temperament:</strong>{" "}
              <span
                onClick={() => toggleBan(cat.temperament)}
                style={{ cursor: "pointer", textDecoration: "underline", color: banList.includes(cat.temperament) ? "red" : "inherit" }}
              >
                {cat.temperament}
              </span>
            </p>
            <p><strong>Life Span:</strong> {cat.lifeSpan} years</p>
          </div>
        )}
      </div>

      {/* Right: ban list */}
      <div style={{ width: 200 }}>
        <h3>Ban List</h3>
        {banList.length === 0 && <p style={{ color: "gray" }}>Click an attribute to ban it.</p>}
        <ul style={{ paddingLeft: 16 }}>
          {banList.map(b => (
            <li key={b} style={{ cursor: "pointer", color: "red" }} onClick={() => toggleBan(b)}>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}