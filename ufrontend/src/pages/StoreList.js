import React from "react";
import axios from "axios";
import { getToken, logout } from "../utils/auth";

export default function StoreList() {
  const [stores, setStores] = React.useState([]);
  const [name, setName] = React.useState("");

  async function load() {
    try {
      const token = getToken();
      const res = await axios.get("http://localhost:4000/api/stores", {
        headers: { Authorization: "Bearer " + token },
        params: { name },
      });
      setStores(res.data.rows);
    } catch (err) {
      console.error(err);
      alert("Cannot fetch stores");
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement(
      "div",
      { className: "header" },
      React.createElement("h2", null, "Stores"),
      React.createElement(
        "div",
        null,
        React.createElement(
          "button",
          {
            onClick: () => {
              logout();
              window.location = "/login";
            },
          },
          "Logout"
        )
      )
    ),
    React.createElement(
      "div",
      { style: { marginBottom: 12 } },
      React.createElement("input", {
        placeholder: "Search name",
        value: name,
        onChange: (e) => setName(e.target.value),
      }),
      React.createElement("button", { onClick: load }, "Search")
    ),
    stores.map((s) =>
      React.createElement(
        "div",
        { key: s.id, className: "card" },
        React.createElement("strong", null, s.name),
        React.createElement("div", null, s.address),
        React.createElement(
          "div",
          null,
          "Average Rating: " +
            (s.average_rating?.toFixed
              ? s.average_rating.toFixed(2)
              : s.average_rating)
        ),
        React.createElement(
          "div",
          null,
          "Your Rating: " + (s.user_rating ?? "Not rated")
        )
      )
    )
  );
}
