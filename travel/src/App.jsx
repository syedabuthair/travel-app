import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");

  const handleLogin = async () => {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    alert(data.message);
  };

  const calculateTravel = () => {
    if (pickup && drop) {
      setDistance("12 KM");
      setTime("25 Minutes");
    } else {
      alert("Enter Locations");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Full Stack Web Application</h1>

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <hr />

      <h2>Travel Details</h2>

      <input
        type="text"
        placeholder="Pickup Location"
        onChange={(e) => setPickup(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Drop Location"
        onChange={(e) => setDrop(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateTravel}>
        Calculate Distance
      </button>

      <p>Estimated Distance: {distance}</p>

      <p>Estimated Time: {time}</p>
    </div>
  );
}

export default App;