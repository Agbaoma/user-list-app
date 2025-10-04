import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Error fetching data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "20px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>User List</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              backgroundColor: "#f0f0f0",
              marginBottom: 10,
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ margin: 0 }}>{user.name}</h3>
            <p style={{ margin: "5px 0" }}>
              <strong>Email:</strong> {user.email}
            </p>
            <p style={{ margin: "5px 0" }}>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p style={{ margin: "5px 0" }}>
              <strong>Website:</strong> {user.website}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
