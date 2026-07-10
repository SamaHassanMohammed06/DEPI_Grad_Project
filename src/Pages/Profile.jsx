import { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);

  const id = localStorage.getItem("userId");

  useEffect(() => {
    async function getUser() {
      try {
        const res = await axios.get(
          `https://6a511de5c576c846dcba3018.mockapi.io/users/${id}`
        );

        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    if (id) {
      getUser();
    }
  }, [id]);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div id="profile">
      <div className="card">
        {/* Avatar & Name */}
        <div className="avatar">
          {user.firstName.charAt(0).toUpperCase()}
        </div>

        <h1>
          {user.firstName} {user.lastName}
        </h1>

        <p className="email">{user.email}</p>

        <hr />

        {/* Info */}
        <div className="info">
          <div className="info-row">
            <span className="label">Phone</span>
            <span className="value">{user.phone}</span>
          </div>

          <div className="info-row">
            <span className="label">Date of Birth</span>
            <span className="value">{user.dob}</span>
          </div>
        </div>

        <hr />
        <button
          className="logout btn"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            window.location.href = "/login";
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}