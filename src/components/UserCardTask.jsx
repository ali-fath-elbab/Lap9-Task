import { useState } from "react";

export default function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Task 5 — Multiple State + Conditional Rendering</h2>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div style={{ marginTop: "8px" }}>
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>
      <button onClick={() => setShow(!show)} style={{ marginTop: "8px" }}>
        Toggle Info
      </button>
      {show && (
        <p>
          {name} is {age} years old.
        </p>
      )}
    </div>
  );
}