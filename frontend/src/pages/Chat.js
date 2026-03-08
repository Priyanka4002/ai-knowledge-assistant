//import axios from "axios";
import { useState, useEffect } from "react";
import { askAI, getHistory } from "../services/api";


function Chat() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
  loadHistory();
}, []);

const loadHistory = async () => {
  try {
    const res = await getHistory();
    setHistory(res.data.chats);
  } catch (error) {
    console.log(error);
  }
};

  {/*const askAI = async () => {

    if (!question) return;

    const userMessage = { role: "user", text: question };

    setMessages([...messages, userMessage]);

    const res = await axios.post(
      "http://localhost:5000/api/ai/ask",
      { question }
    );

    const aiMessage = {
      role: "ai",
      text: res.data.answer
    };

    setMessages(prev => [...prev, aiMessage]);

    setQuestion("");
  };*/}

  const handleAskAI = async () => {

  if (!question) return;

  const userMessage = { role: "user", text: question };

  setMessages([...messages, userMessage]);

  const res = await askAI(question);

  const aiMessage = {
    role: "ai",
    text: res.data.answer
  };

  setMessages(prev => [...prev, aiMessage]);

  setQuestion("");

  loadHistory();
};

  

  return (
  <div style={styles.container}>

   {/*  Sidebar */}
    <div style={styles.sidebar}>

  <h3>AI Tools</h3>

  <button
    style={styles.navButton}
    onClick={() => window.location.href="/chat"}
  >
    Chat Assistant
  </button>

  <button
    style={styles.navButton}
    onClick={() => window.location.href="/summarize"}
  >
    Text Summarizer
  </button>

  <hr />

  <h3>Chats</h3>

      <button style={styles.newChat}>+ New Chat</button>

      <div style={styles.chatList}>
    {history.map((chat) => (
      <div key={chat._id} style={styles.chatItem}>
        {chat.question}
      </div>
    ))}
  </div>
    </div>

    

    {/* Main Chat Area */}
    <div style={styles.main}>

      <h2 style={styles.title}>AI Knowledge Assistant</h2>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.role === "user"
                ? styles.userMessage
                : styles.aiMessage
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={question}
          placeholder="Ask something..."
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button style={styles.button} onClick={handleAskAI}>
  Send
</button>
      </div>

    </div>

  </div>
);
}

const styles = {

  container: {
  height: "100vh",
  display: "flex",
  backgroundColor: "#343541",
  color: "white"
},

  title: {
    textAlign: "center",
    padding: "10px"
  },

  chatBox: {
    flex: 1,
    padding: "20px",
    overflowY: "auto"
  },

  userMessage: {
    background: "#0b93f6",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    maxWidth: "60%",
    alignSelf: "flex-end"
  },

  aiMessage: {
    background: "#444654",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    maxWidth: "60%"
  },

  inputArea: {
    display: "flex",
    padding: "10px",
    background: "#40414f"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "none"
  },

  button: {
    marginLeft: "10px",
    padding: "10px 20px",
    background: "#19c37d",
    border: "none",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer"
  },
  sidebar: {
  width: "250px",
  background: "#202123",
  padding: "15px",
  color: "white",
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  overflow: "hidden"
},

main: {
  flex: 1,
  display: "flex",
  flexDirection: "column"
},

chatItem: {
  padding: "10px",
  marginTop: "8px",
  background: "#343541",
  borderRadius: "5px",
  cursor: "pointer",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis"
},

newChat: {
  padding: "10px",
  background: "#19c37d",
  border: "none",
  borderRadius: "5px",
  color: "white",
  cursor: "pointer",
  marginBottom: "10px"
},
navButton: {
  padding: "10px",
  marginBottom: "10px",
  background: "#444654",
  border: "none",
  color: "white",
  cursor: "pointer",
  borderRadius: "5px",
  width: "100%"
},
chatList: {
  marginTop: "10px",
  overflowY: "auto",
  flex: 1
},

  

};

export default Chat;