import React from "react";
import axios from "axios";
import { getToken } from "../utils/auth";

export default function AdminDashboard() {
  const [stats, setStats] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/admin/dashboard",
          {
            headers: { Authorization: "Bearer " + getToken() },
          }
        );
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h2", null, "Admin Dashboard"),
    stats
      ? React.createElement(
          "div",
          { className: "card" },
          React.createElement("div", null, "Total Users: " + stats.totalUsers),
          React.createElement(
            "div",
            null,
            "Total Stores: " + stats.totalStores
          ),
          React.createElement(
            "div",
            null,
            "Total Ratings: " + stats.totalRatings
          )
        )
      : React.createElement("div", null, "Loading...")
  );
}
