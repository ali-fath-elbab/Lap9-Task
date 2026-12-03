import { useState } from "react";

export default function RegisterTask() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMessage("Invalid email format");
    } else if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
    } else {
      setMessage("Registration successful!");
    }
  };

  return (
    <div>
      <h2>Task 3 — Form Handling & Validation</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "8px" }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" style={{ marginTop: "8px" }}>
          Register
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}