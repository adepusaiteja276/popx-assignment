import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Login() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <h1>Signin to your PopX account</h1>

      <input type="email" placeholder="Email Address" />

      <input type="password" placeholder="Password" />

      <button
        style={{ background: "gray", color: "white" }}
        onClick={() => navigate("/account")}
      >
        Login
      </button>
    </MobileContainer>
  );
}

export default Login;