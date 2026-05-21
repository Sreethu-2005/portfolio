import React from "react";


function Showdata({users}){



    return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 via-blue-400 to-indigo-500 p-10 flex flex-col items-center">
      <h1 className="text-5xl font-extrabold text-white mb-12 drop-shadow-lg">
         Unique User List
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white/25 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-lg hover:scale-105 transform transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 via-red-400 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-semibold text-white">{user.name}</h2>
            </div>
            <p className="text-white/80 mb-2">{user.email}</p>
            <p className="text-white/60 text-sm">ID: {user.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Showdata;