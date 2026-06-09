import MobileContainer from "../components/MobileContainer";

function Account() {
  return (
    <MobileContainer>
      <h2>Account Settings</h2>

      <img
        src="https://i.pravatar.cc/100"
        alt="profile"
        style={{
          borderRadius: "50%",
          marginTop: "20px"
        }}
      />

      <h3>Marry Doe</h3>

      <p>marry@example.com</p>

      <p style={{ marginTop: "20px" }}>
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.
      </p>
    </MobileContainer>
  );
}

export default Account;