import React, { useState, useEffect } from "react";

function App() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("birthdays");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  // Save to storage
  useEffect(() => {
    localStorage.setItem("birthdays", JSON.stringify(list));
  }, [list]);

  // Ask permission for browser notification
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Check birthday daily (runs whenever component loads)
  useEffect(() => {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");

    list.forEach((p) => {
      const [year, m, d] = p.date.split("-");
      if (m === mm && d === dd) {
        remind(p.name);
      }
    });
  }, [list]);

  const remind = (name) => {
    const msg = `🎉 Today is ${name}'s Birthday!`;

    alert(msg);

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Birthday Reminder", { body: msg });
    }
  };

  const addBirthday = (e) => {
    e.preventDefault();
    if (!name || !date) return alert("Enter name & date");

    setList([{ id: Date.now(), name, date }, ...list]);
    setName("");
    setDate("");
  };

  const deleteBirthday = (id) => {
    setList(list.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: 20, maxWidth: 450, margin: "auto" }}>
      <h1>🎂 Birthday Reminder</h1>

      <form onSubmit={addBirthday}>
        <input
          placeholder="Name"
          style={{ padding: 8, width: "100%", marginBottom: 10 }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          style={{ padding: 8, width: "100%", marginBottom: 10 }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button style={{ padding: 10, width: "100%" }}>Add Birthday</button>
      </form>

      <h2 style={{ marginTop: 20 }}>Saved Birthdays</h2>

      {list.length === 0 && <p>No birthdays added</p>}

      {list.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginTop: 10,
            borderRadius: 5,
          }}
        >
          <strong>{p.name}</strong> — {p.date}
          <button
            onClick={() => deleteBirthday(p.id)}
            style={{
              float: "right",
              padding: "2px 10px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: 4,
            }}
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
