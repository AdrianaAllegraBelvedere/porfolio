import "./BackButton.css";

function BackButton() {
  return (
    <button className="backButton" onClick={() => window.history.back()}>
      ← Volver
    </button>
  );
}

export default BackButton;