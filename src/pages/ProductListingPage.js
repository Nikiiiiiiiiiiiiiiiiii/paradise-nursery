import plants from "../data/plants";
import PlantCard from "../components/PlantCard";

function ProductListingPage() {
  const aromaticPlants = plants.filter(
    plant => plant.category === "Aromatic Plants"
  );

  const medicinalPlants = plants.filter(
    plant => plant.category === "Medicinal Plants"
  );

  return (
    <div style={{ padding: "20px" }}>

      <h2>Aromatic Plants</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {aromaticPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>

      <h2>Medicinal Plants</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {medicinalPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>

    </div>
  );
}

export default ProductListingPage;