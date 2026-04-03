import React from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>svelte-notes</h1>
        <p>Svelte Notes: Local-first note taking app with offline support and sync</p>
      </header>
      <main>
        <p>This project uses React for the frontend and connects to a backend API.</p>
      </main>
    </div>
  );
}
