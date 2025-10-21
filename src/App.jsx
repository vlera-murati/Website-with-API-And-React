import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Nav from "./components/Nav";
import Update from "./pages/Update";
import AddUser from "./pages/AddUser";

function App() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    if (!users) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data))
        .catch(err => console.log(err));
    }
  }, [users]);

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home users={users} setUsers={setUsers} />} />
        <Route path="/user/:id" element={<About users={users} setUsers={setUsers} />} />
        <Route path='/update/:id' element={<Update users={users} setUsers={setUsers}/>}/>
        <Route path="/adduser" element={<AddUser/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
