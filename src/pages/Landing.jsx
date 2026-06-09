import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Landing() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div style={{ marginTop: "500px" }}>
        <h1>Welcome to PopX</h1>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <button
          style={{ background: "#6c4cf1", color: "white" }}
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          style={{ background: "#d8c9ff" }}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </MobileContainer>
  );
}

export default Landing;