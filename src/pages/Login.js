import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <h2>Login</h2>
      <form>
        <input placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>

      <p style={{ textAlign: "center" }}>
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </>
  );
}

export default Login;
