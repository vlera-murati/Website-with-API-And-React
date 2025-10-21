import { useLocalStorage } from '@uidotdev/usehooks';
import React from 'react';
import { Link } from 'react-router-dom';

export default function AddUser() {
  const [newUser, setUser] = useLocalStorage("newUser", []);

  const handelRegister = event => {
    event.preventDefault();
    const data = event.target.elements;

    const user = {
      name: data.name.value,
      email: data.email.value
    };

    // Kontroll për fushat bosh
    if (!user.name || !user.email) {
      alert("Name dhe Email nuk mund të jenë bosh");
      return;
    }

    setUser([...newUser, user]); // Shto userin në localStorage
    event.target.reset(); // Pastron fushat pas shtimit
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <form
        onSubmit={handelRegister}
        className="w-full max-w-lg bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl"
      >
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          Shto User të Ri
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="text-gray-700 dark:text-gray-200" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-200" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6 gap-3">
          <button
            type="submit"
            className="px-6 py-2.5 text-white bg-blue-600 rounded-md hover:bg-blue-500 transition-colors font-semibold"
          >
            Register
          </button>

          <Link
            to="/"
            className="px-6 py-2.5 text-gray-800 bg-white border border-gray-300 rounded-md hover:bg-gray-700 hover:text-white transition-colors font-semibold"
          >
            Home
          </Link>
        </div>
      </form>
    </div>
  );
}
