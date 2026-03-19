import { useState, useEffect } from "react";
import axios from "axios";

export default function HTTPMethodsDemo() {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editUser, setEditUser] = useState({
    name: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  // DELETE
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete?")) {
      setData(data.filter(user => user.id !== id));
    }
  };

  // EDIT
  const handleEdit = (user) => {
    setEditId(user.id);
    setEditUser(user);
  };

  // SAVE
  const handleSave = () => {
    setData(data.map(user =>
      user.id === editId ? editUser : user
    ));
    setEditId(null);
  };

  // Styles
  const headerStyle = {
    backgroundColor: "#4CAF50", // green
    color: "white"
  };

  const editButtonStyle = {
    backgroundColor: "#2196F3", // blue
    color: "white",
    border: "none",
    padding: "5px 10px",
    marginRight: "5px",
    cursor: "pointer"
  };

  const deleteButtonStyle = {
    backgroundColor: "#f44336", // red
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  };

  return (
    <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th style={headerStyle}>ID</th>
          <th style={headerStyle}>NAME</th>
          <th style={headerStyle}>EMAIL</th>
          <th style={headerStyle}>PHONE</th>
          <th style={headerStyle}>ACTIONS</th>
        </tr>
      </thead>

      <tbody>
        {data.map(user => (
          <tr key={user.id}>
            <td>{user.id}</td>

            <td>
              {editId === user.id ? (
                <input
                  value={editUser.name}
                  onChange={(e) =>
                    setEditUser({ ...editUser, name: e.target.value })
                  }
                />
              ) : user.name}
            </td>

            <td>
              {editId === user.id ? (
                <input
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                />
              ) : user.email}
            </td>

            <td>
              {editId === user.id ? (
                <input
                  value={editUser.phone}
                  onChange={(e) =>
                    setEditUser({ ...editUser, phone: e.target.value })
                  }
                />
              ) : user.phone}
            </td>

            <td>
              {editId === user.id ? (
                <>
                  <button style={editButtonStyle} onClick={handleSave}>Save</button>
                  <button style={deleteButtonStyle} onClick={() => setEditId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button style={editButtonStyle} onClick={() => handleEdit(user)}>Edit</button>
                  <button style={deleteButtonStyle} onClick={() => handleDelete(user.id)}>Delete</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}