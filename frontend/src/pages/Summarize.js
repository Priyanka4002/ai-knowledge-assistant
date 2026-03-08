import { useState } from "react";
import axios from "axios";

function Summarize() {

  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {

    if (!text) return;

    try {

      const res = await axios.post(
        "http://localhost:5000/api/ai/summarize",
        { text }
      );

      setSummary(res.data.summary);

    } catch (error) {
      alert("Summarization failed");
    }

  };

  return (
    <div style={styles.container}>
      <button
  style={{marginBottom: "20px"}}
  onClick={() => window.location.href="/chat"}
>
Back to Chat
</button>
      <h2>Text Summarizer</h2>

      <textarea
        style={styles.textarea}
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button style={styles.button} onClick={handleSummarize}>
        Summarize
      </button>

      {summary && (
        <div style={styles.result}>
          <h3>Summary</h3>
          <p>{summary}</p>
        </div>
      )}

    </div>
  );
}

const styles = {

  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "auto"
  },

  textarea: {
    width: "100%",
    height: "200px",
    padding: "10px",
    marginBottom: "20px"
  },

  button: {
    padding: "10px 20px",
    background: "#19c37d",
    border: "none",
    color: "white",
    cursor: "pointer"
  },

  result: {
    marginTop: "20px",
    padding: "15px",
    background: "#f4f4f4"
  }

};

export default Summarize;