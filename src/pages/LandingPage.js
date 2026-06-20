import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px"
      }}
    >
      <h1>Welcome to Paradise Nursery 🌿</h1>

      <p>
        Discover beautiful house plants for your home.
      </p>

      <Link to="/products">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default LandingPage;