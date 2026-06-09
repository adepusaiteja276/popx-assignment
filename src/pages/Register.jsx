import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Register() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <h1>Create your PopX account</h1>

      <input placeholder="Full Name" />
      <input placeholder="Phone Number" />
      <input placeholder="Email Address" />
      <input placeholder="Password" />
      <input placeholder="Company Name" />

      <div style={{ marginTop: "20px" }}>
        <p>Are you an Agency?</p>

        <input type="radio" name="agency" /> Yes

        <input type="radio" name="agency" /> No
      </div>

      <button
        style={{ background: "#6c4cf1", color: "white" }}
        onClick={() => navigate("/account")}
      >
        Create Account
      </button>
    </MobileContainer>
  );
}

export default Register;