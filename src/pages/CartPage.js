import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

function CartPage() {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalCost = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      <h3>Total Cost: ${totalCost}</h3>

      {cartItems.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>

      <button
        onClick={() => alert("Checkout Coming Soon!")}
      >
        Checkout
      </button>
    </div>
  );
}

export default CartPage;