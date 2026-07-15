import React from "react";
import Simulador from "./Simulador.tsx"; // Note: we can use .js or .tsx depending on Vite setup, let's use .tsx
// Wait, we need to check if Simulador exists. Yes, Simulador.tsx.

export default function App() {
  return (
    <div className="react-app-container">
      <Simulador />
    </div>
  );
}
