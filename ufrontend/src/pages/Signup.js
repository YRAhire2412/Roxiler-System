import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/auth/signup", {
        name,
        email,
        address,
        password,
      });
      alert("Registered. Please login.");
      nav("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  }

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h2", null, "Signup"),
    React.createElement(
      "form",
      { onSubmit: submit },
      React.createElement(
        "div",
        null,
        React.createElement("label", null, "Name (20-60 chars)"),
        React.createElement("br"),
        React.createElement("input", {
          value: name,
          onChange: (e) => setName(e.target.value),
          required: true,
        })
      ),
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
        React.createElement("label", null, "Address"),
        React.createElement("br"),
        React.createElement("input", {
          value: address,
          onChange: (e) => setAddress(e.target.value),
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
      React.createElement("button", { type: "submit" }, "Signup")
    )
  );
}
