import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    u => u.username === username && u.password === password
  );

  if (validUser) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);
    localStorage.setItem("role", validUser.role); // SAVE ROLE

    if (validUser.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/product1");
    }

  } else {
    alert("Invalid username or password");
  }
};
//  useEffect(() => {
//   const role = localStorage.getItem("role");
//   if (role !== "admin") {
//     alert("Access denied");
//     window.location.href = "/login";
//   }
// }, []);
  return (
    <>
      <Header />
      <div style={{ textAlign: "center",padding:"120px"}}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>
    
      <p align="center">
        New User? <Link style={{color:"blue"}}to="/Signup">Register Here</Link>
      </p>
        </div>
      <Footer />
    </>
  );
}

export default Login;