import { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);

      window.location.href = "/chat";

    } catch (error) {
      alert("Login failed");
    }

  };

  return (
    <div style={styles.container}>

      <h2>Login</h2>

      <input
        style={styles.input}
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        style={styles.input}
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button style={styles.button} onClick={handleLogin}>
        Login
      </button>

      <p onClick={()=>window.location.href="/signup"}>
        Create Account
      </p>

    </div>
  );
}

const styles = {
  container:{padding:"40px"},
  input:{display:"block",margin:"10px 0",padding:"10px"},
  button:{padding:"10px 20px",background:"#19c37d",border:"none",color:"white"}
};

export default Login;