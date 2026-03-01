import React, { useState } from "react";
import "./Colorizer.css";

function Colorizer() {
  const [file, setFile] = useState(null);
  const [before, setBefore] = useState(null);
  const [after, setAfter] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setBefore(URL.createObjectURL(selected));
  };

  const uploadImage = async () => {
    if (!file) return alert("Upload image first");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://127.0.0.1:8000/colorize", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setAfter("data:image/png;base64," + data.image);
    setLoading(false);
  };

  return (
    <div className="colorizer-container">
      <div className="upload-section">
        <input
          type="file"
          id="fileInput"
          onChange={handleFileChange}
          hidden
        />

        <button
          className="upload-btn"
          onClick={() => document.getElementById("fileInput").click()}
        >
          Upload Photo
        </button>

        <button className="colorize-btn" onClick={uploadImage}>
          Colorize
        </button>
      </div>

      {loading && <div className="loader"></div>}

      <div className="images">
        {before && (
          <div className="image-card">
            <h3>Original</h3>
            <img src={before} alt="Before" />
          </div>
        )}

        {after && (
          <div className="image-card">
            <h3>Colorized</h3>
            <img src={after} alt="After" />
          </div>
        )}
      </div>
    </div>
  );
}

export default Colorizer;