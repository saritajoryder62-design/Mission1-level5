import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ImageUpload from "./components/ImageUpload";
import ResultCard from "./components/ResultCard";
import InsuranceInfo from "./components/InsuranceInfo";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleImageSelect(selectedFile) {
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setResult(null); // clear the old result when a new photo is chosen
    setError("");
  }

  function handleCheck() {
    if (!file) {
      setError("Please choose a photo first.");
      return;
    }

    setError("");
    setIsLoading(true);

    // FAKE result for now — we'll replace this with the real Azure call later
    setTimeout(() => {
      setResult({ tagName: "SUV", probability: 0.94 });
      setIsLoading(false);
    }, 1000);
  }

  return (
    <div className="app">
      <Header />

      <main className="content">
        <h1>Turners Car Type Checker</h1>

        <section id="upload">
          <ImageUpload
            onImageSelect={handleImageSelect}
            previewUrl={previewUrl}
          />

          <button onClick={handleCheck} disabled={isLoading}>
            {isLoading ? "Checking..." : "Check car type"}
          </button>
        </section>

        <section id="result">
          <ResultCard result={result} isLoading={isLoading} error={error} />
        </section>

        <section id="about">
          <h2>Instructions</h2>
          <p>
            Upload a photo of a car and the app identifies its type (sedan, SUV
            or truck). Later, this could feed into a premium calculation.
          </p>
        </section>

        <InsuranceInfo />
      </main>

      <Footer />
    </div>
  );
}

export default App;
