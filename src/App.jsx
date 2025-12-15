import React from "react";
import MarkdownEditor from "./components/MarkdownEditor";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 React Markdown Parser</h1>
        <p>Built from scratch without any external libraries</p>
      </header>

      <main>
        <MarkdownEditor />
      </main>

      <footer
        style={{
          textAlign: "center",
          marginTop: "30px",
          color: "white",
          opacity: 0.8,
          fontSize: "0.9em",
        }}
      >
        <p>Built with React • No external dependencies • Real-time parsing</p>
      </footer>
    </div>
  );
}

export default App;
