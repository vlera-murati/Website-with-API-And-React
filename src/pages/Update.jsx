import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


export default function Update({users,setUsers}) {
    const{id}=useParams();
    const navigate=useNavigate();

      const user = users.find(u => u.id === parseInt(id));


   const [form, setForm] = useState({
    name: user?.name ,
    email: user?.email ,
    phone: user?.phone,
    website: user?.website ,
  });


  const handleChange=(e)=>{
    const{name,value}=e.target;
    setForm(prev=>({...prev,[name]:value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, ...form } : u));
    navigate(`/user/${user.id}`);
  };

   if (!user) return <p className="text-center mt-10">User-i nuk u gjet</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-2xl flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-4">
          Update User
        </h1>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          name="website"
          value={form.website}
          onChange={handleChange}
          placeholder="Website"
          className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold rounded-2xl shadow-md hover:from-teal-500 hover:to-green-500 transition-all"
        >
          Update User
        </button>
      </form>
    </div>
  );
}

