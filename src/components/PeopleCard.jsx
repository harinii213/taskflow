import React from "react";

export default function PeopleCard({ onInviteClick }) {
  return (
    <div className="bg-[#E0E1DD] p-6 rounded-2xl shadow-md flex flex-col items-center justify-center text-center border border-[#778DA9]/30">
      <div className="w-12 h-12 bg-[#778DA9]/40 rounded-full flex items-center justify-center mb-3 text-[#1B263B] text-xl">
        👥
      </div>
      <h2 className="font-semibold text-[#1B263B] mb-2">
        Invite your teammates
      </h2>
      <p className="text-[#415A77] text-sm mb-3">
        Collaborate with your teammates in TaskFlow
      </p>

      {/* ✅ This button now triggers the modal in Dashboard */}
      <button
        onClick={onInviteClick}
        className="bg-[#415A77] text-[#E0E1DD] px-4 py-2 rounded-lg hover:bg-[#1B263B] transition"
      >
        Invite
      </button>
    </div>
  );
}
