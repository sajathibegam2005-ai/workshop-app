import { useState, useEffect } from "react";

function App() {
  const [participants, setParticipants] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedData = localStorage.getItem("participants");
    if (savedData) {
      setParticipants(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "participants",
      JSON.stringify(participants)
    );
  }, [participants]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const exists = participants.find(
      (user) => user.email === email
    );

    if (exists) {
      alert("Email Already Exists");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      project,
      date: new Date().toLocaleDateString(),
    };

    setParticipants([...participants, newUser]);

    setName("");
    setEmail("");
    setProject("");
  };

  const deleteUser = (id) => {
    setParticipants(
      participants.filter((user) => user.id !== id)
    );
  };

  const filteredUsers = participants.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.project.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Workshop Registration System</h1>

      <div className="stats">
        <h3>Total Participants: {participants.length}</h3>
      </div>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Participant Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Participant Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Project Name"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          required
        />

        <button type="submit">
          Register Participant
        </button>

      </form>

      <input
        type="text"
        placeholder="Search Participant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="list">

        {filteredUsers.length === 0 ? (
          <h3>No Participants Found</h3>
        ) : (
          filteredUsers.map((user) => (
            <div className="card" key={user.id}>
              <h2>{user.name}</h2>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Project:</strong> {user.project}
              </p>

              <p>
                <strong>Date:</strong> {user.date}
              </p>

              <button
                className="deleteBtn"
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default App;