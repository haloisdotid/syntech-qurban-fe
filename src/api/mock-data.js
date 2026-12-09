// Seed data. Everything lives in memory: restart (or POST /admin/reset) returns to this state.
// Table names from the ERD are in the comments so the artifact chain stays traceable.

export const animalTypes = [ // md_jenis_hewan
  { id: "cattle", name: "Sapi", isActive: true },
  { id: "goat", name: "Kambing", isActive: true },
  { id: "sheep", name: "Domba", isActive: true },
];

export const breeds = [ // md_jenis_ternak
  { id: "cattle-limousin", animalTypeId: "cattle", name: "Limousin", standardPrice: 24500000, minWeightKg: 300, maxWeightKg: 350 },
  { id: "cattle-brahman", animalTypeId: "cattle", name: "Brahman", standardPrice: 21000000, minWeightKg: 280, maxWeightKg: 320 },
  { id: "cattle-ongole", animalTypeId: "cattle", name: "Peranakan Ongole", standardPrice: 18500000, minWeightKg: 250, maxWeightKg: 300 },
  { id: "goat-etawa", animalTypeId: "goat", name: "Etawa", standardPrice: 3800000, minWeightKg: 40, maxWeightKg: 55 },
  { id: "goat-kacang", animalTypeId: "goat", name: "Kacang", standardPrice: 2500000, minWeightKg: 25, maxWeightKg: 35 },
  { id: "sheep-garut", animalTypeId: "sheep", name: "Domba Garut", standardPrice: 3200000, minWeightKg: 35, maxWeightKg: 50 },
  { id: "sheep-texel", animalTypeId: "sheep", name: "Texel", standardPrice: 4500000, minWeightKg: 40, maxWeightKg: 60 },
];

// Deterministic pseudo-random so every deploy serves the same livestock.
function rng(seed) {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
}

const CODE_PREFIX = {
  "cattle-limousin": "SAPI-LIM", "cattle-brahman": "SAPI-BRA", "cattle-ongole": "SAPI-PO",
  "goat-etawa": "KMB-ETW", "goat-kacang": "KMB-KCG", "sheep-garut": "DMB-GRT", "sheep-texel": "DMB-TXL",
};

function buildLivestock() { // md_kode_ternak
  const list = [];
  breeds.forEach((b, bi) => {
    const rand = rng(1000 + bi);
    const count = b.animalTypeId === "cattle" ? 12 : 8;
    for (let i = 1; i <= count; i++) {
      const weightKg = Math.round(b.minWeightKg + rand() * (b.maxWeightKg - b.minWeightKg));
      const ageMonths = 18 + Math.floor(rand() * 18);
      // Individual price differs from the breed's standardPrice: this is why the "locked price" rule matters.
      const step = b.animalTypeId === "cattle" ? 250000 : 50000;
      const price = b.standardPrice + Math.round((weightKg - (b.minWeightKg + b.maxWeightKg) / 2) / 5) * step;
      list.push({
        id: `${b.id}-${String(i).padStart(4, "0")}`,
        breedId: b.id,
        code: `${CODE_PREFIX[b.id]}-${String(i).padStart(4, "0")}`,
        weightKg,
        ageMonths,
        price,
        status: i % 5 === 0 ? "reserved" : "available",
        photoUrl: null,
      });
    }
  });
  return list;
}

export const livestock = buildLivestock();
export const livestockSeed = () => structuredClone(livestock);
