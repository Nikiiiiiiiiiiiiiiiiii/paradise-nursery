import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  deleteItem
} from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "20px"
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        width="120"
      />

      <h3>{item.name}</h3>

      <p>Unit Price: ${item.price}</p>

      <p>Total: ${item.price * item.quantity}</p>

      <p>Quantity: {item.quantity}</p>

      <button
        onClick={() =>
          dispatch(increaseQuantity(item.id))
        }
      >
        +
      </button>

      <button
        onClick={() =>
          dispatch(decreaseQuantity(item.id))
        }
      >
        -
      </button>

      <button
        onClick={() =>
          dispatch(deleteItem(item.id))
        }
      >
        Delete
      </button>
    </div>
  );
}

export default CartItem;