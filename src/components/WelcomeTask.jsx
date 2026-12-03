import { useState } from "react";

export default function WelcomeTask() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <h2>Task 1 — Conditional Rendering</h2>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"}
      </button>
      <p>
        {isVisible
          ? "Hello! This text is conditionally rendered."
          : "Hidden – click the button to show."}
      </p>
    </div>
  );
}