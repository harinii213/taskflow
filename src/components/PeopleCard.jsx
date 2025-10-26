import React from "react";

export default function PeopleCard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center">
      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-3">
        <span className="text-gray-600 text-xl">👥</span>
      </div>
      <h2 className="font-semibold text-gray-800 mb-2">Invite your teammates</h2>
      <p className="text-gray-500 text-sm mb-3">
        Collaborate with your teammates in TaskFlow
      </p>
      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
        Invite
      </button>
    </div>
  );
}
