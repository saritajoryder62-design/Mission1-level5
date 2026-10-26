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
    setResult(null); // this will clear the old result when a new photo is chosen
    setError("");
  }

  async function handleCheck() {
    if (!file) {
      setError("Please choose a photo first.");
      return;
    }

    setError("");
    setResult(null);
    setIsLoading(true);

    // send the photo to the Netlify function, which passes it on to Azure
    try {
      const response = await fetch("/api/classify-car", {
        method: "POST",
        headers: { "Content-Type": file.type || "application/octet-stream" },
        body: file,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data);
    } catch {
      setError("Could not reach the car checker. Please try again.");
    } finally {
      setIsLoading(false);
    }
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
