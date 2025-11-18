import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });
      setToken(res.data.token);
      nav("/stores");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  }

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h2", null, "Login"),
    React.createElement(
      "form",
      { onSubmit: submit },
      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Email"),
        React.createElement("br"),
        React.createElement("input", {
          value: email,
          onChange: (e) => setEmail(e.target.value),
          required: true,
        })
      ),
      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Password"),
        React.createElement("br"),
        React.createElement("input", {
          type: "password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
          required: true,
        })
      ),
      React.createElement("button", { type: "submit" }, "Login")
    ),
    React.createElement(
      "p",
      null,
      "Or ",
      React.createElement("a", { href: "/signup" }, "Signup")
    )
  );
}
