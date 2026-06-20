import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function PlantCard({ plant }) {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        margin: "10px",
        width: "250px"
      }}
    >
      <img
        src={plant.image}
        alt={plant.name}
        width="200"
        height="150"
      />

      <h3>{plant.name}</h3>

      <p>{plant.description}</p>

      <h4>${plant.price}</h4>

      <button
        onClick={() => dispatch(addToCart(plant))}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default PlantCard;