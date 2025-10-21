import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function About({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();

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

  if (!users) return <p className="text-center mt-10 text-gray-600 dark:text-gray-400">Loading users...</p>;

  const user = users.find((u) => u.id === parseInt(id));
  if (!user) return <p className="text-center mt-10 text-gray-600 dark:text-gray-400">User-i nuk u gjet</p>;

  const handleDelete = () => {
    if (window.confirm("A deshironi ta fshini kete user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      navigate("/");
    }
  };

  return (
   <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
  <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden transform transition-all hover:scale-105">
    <div className="overflow-hidden">
      <img
        src={images[user.id]}
        alt={user.name}
        className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
      />
    </div>
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{user.name}</h1>
      <p className="text-gray-600 dark:text-gray-400">Phone: {user.phone}</p>
      <p className="text-gray-600 dark:text-gray-400">Website: {user.website}</p>
      <p className="text-gray-600 dark:text-gray-400 mt-1">
        <span className="font-semibold">Company:</span> {user.company?.name}
      </p>
      <p className="text-gray-500 dark:text-gray-400 italic mt-1">"{user.company?.catchPhrase}"</p>
      <p className="text-gray-600 dark:text-gray-400 mt-1">
        <span className="font-semibold">Rruga:</span> {user.address?.street}
      </p>
      <div className="mt-6 flex gap-4 justify-center">
        <button
          onClick={() => navigate("/")}
          className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-2xl shadow-md hover:from-indigo-500 hover:to-blue-500 transition-all"
        >
          Back to Home
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 py-2 bg-red-500 text-white font-semibold rounded-2xl shadow-md hover:bg-red-600 transition-colors"
        >
          Fshi User
        </button>
          <Link to={`/update/${user.id}`}
          className="flex-1 py-2 bg-red-500 text-white font-semibold rounded-2xl shadow-md hover:bg-red-600 transition-colors"
        >
          Update User
        </Link>
      </div>
    </div>
  </div>
</div>

  );
}
