import { useEffect, useState } from "react";

function UserData() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      {loading ? (
        <h2 style={{ color: "white" }}>Loading...</h2>
      ) : (
        <div style={styles.card}>
          <h2 style={styles.heading}>User Details</h2>
          <p style={styles.text}><strong>Name:</strong> {user.name}</p>
          <p style={styles.text}><strong>Email:</strong> {user.email}</p>
          <p style={styles.text}><strong>Phone:</strong> {user.phone}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1d2671, #c33764)",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "25px 30px",
    borderRadius: "15px",
    width: "320px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
  },
  heading: {
    color: "#1d2671",
    marginBottom: "15px",
  },
  text: {
    color: "#333",   // ⭐ IMPORTANT FIX
    fontSize: "16px",
    marginBottom: "8px",
  },
};

export default UserData;
