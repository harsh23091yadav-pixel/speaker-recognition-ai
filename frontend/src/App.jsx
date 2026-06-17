import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [speaker, setSpeaker] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!file) {
      alert("Please select an audio file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "https://speaker-recognition-ai.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      console.log(response);
      console.log(response.status);

      const data = await response.json();
      console.log(data);

      setSpeaker(data.predicted_speaker);
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Speaker Recognition AI</h1>

      <input
        type="file"
        accept=".wav"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handlePredict}>
        {loading ? "Predicting..." : "Predict Speaker"}
      </button>

      {speaker && (
        <div className="result">
          <h2>Predicted Speaker</h2>
          <p>{speaker}</p>
        </div>
      )}
    </div>
  );
}

export default App;