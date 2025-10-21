import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLocalStorage } from "@uidotdev/usehooks";

export default function Home({ users,setUsers }) {
  const images = {
    1: "https://images.unsplash.com/photo-1720203979339-d3e21cf7ee5d?q=80&w=735&auto=format&fit=crop",
    2: "https://images.unsplash.com/photo-1737660475237-f2c506fdf741?q=80&w=620&auto=format&fit=crop",
    3: "https://images.unsplash.com/photo-1736969026176-94bd5fadd995?q=80&w=627&auto=format&fit=crop",
    4: "https://images.unsplash.com/photo-1737138778667-3b4b6e7b238b?q=80&w=627&auto=format&fit=crop",
    5: "https://images.unsplash.com/photo-1653666866518-d01fabfa94c2?q=80&w=693&auto=format&fit=crop",
    6: "https://plus.unsplash.com/premium_photo-1661411232874-e2f6caec4420?q=80&w=1632&auto=format&fit=crop",
    7: "https://images.unsplash.com/photo-1699205016830-02f55e7b44d8?q=80&w=687&auto=format&fit=crop",
    8: "https://plus.unsplash.com/premium_photo-1731966052103-dbaf0590862c?q=80&w=688&auto=format&fit=crop",
    9: "https://plus.unsplash.com/premium_photo-1732127043914-68657f382a97?q=80&w=687&auto=format&fit=crop",
    10: "https://plus.unsplash.com/premium_photo-1670884441862-ddb29ed1f25e?q=80&w=687&auto=format&fit=crop",
  };

  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users || []);
 const [localUsers] = useLocalStorage("newUser", []);


  useEffect(() => {
    if (users) setFilteredUsers(users);
  }, [users]);

  const handleSearch = (event) => {
  if (event.keyCode === 13) {
    const query = event.target.value.toLowerCase();
    const results = users.filter(
      user =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
    setFilteredUsers(results);
  }
}

 const handleSort = (event) => {
  const value = event.target.value;
  let sorted = [...filteredUsers]; 
  switch(value) {
    case 'date_asc':
      sorted.sort((a,b) => a.id - b.id); 
      break;
    case 'date_desc':
      sorted.sort((a,b) => b.id - a.id);
      break;
    default:
      break;
  }
  setFilteredUsers(sorted);
}


  if (!users) return <p className="text-center mt-10">Loading users...</p>;

  return (
    <div className="p-4 sm:p-6 md:p-8 mt-10">
      <input
        type="text"
        placeholder="Shkruaj name ose email dhe shtyp Enter..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        onKeyDown={handleSearch}
        className="w-full p-2 mb-4 rounded-lg border border-gray-300"
      />

   <div className="flex flex-row justify-end gap-20">
     {users.length > 0 && (
  <div className="mb-4">
    <select
      onChange={handleSort}
      className="w-full sm:w-60 p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <option value="" className="text-black">Sort by</option>
      <option value="date_asc" className="text-black">Date ASC &uarr;</option>
      <option value="date_desc" className="text-black">Date DESC &darr;</option>
    </select>
  </div>
)}
<div>
    <Link to={`/adduser`}  className="w-full sm:w-60 p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400">Add User</Link>
</div>


   </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-[100px]">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <div className="overflow-hidden">
              <img
                src={images[user.id]}
                alt={user.name}
                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white truncate">{user.name}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Company:</span> {user.company['name']}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 italic truncate">
                "{user.company['catchPhrase']}"
              </p>
            </div>
            <div className="p-5 border-t">
              <Link
                to={`/user/${user.id}`}
                className="w-full py-2 text-sm font-semibold uppercase rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md transition-all duration-300 hover:from-indigo-500 hover:to-blue-500 hover:shadow-lg"
              >
                Shiko detajet
              </Link>
            </div>
          </div>
        ))}
      </div>

       {localUsers.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mt-12 mb-6">Your Added Users</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {localUsers.map((user, idx) => (
              <div
                key={`local-${idx}`}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className="overflow-hidden">
                  <img
                    src=""
                    alt={user.name}
                    className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white truncate">
                    {user.name}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
