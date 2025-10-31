import React from "react";

export default function PeopleCard() {
  return (
    <div className="bg-brand-pale p-6 rounded-2xl shadow-md flex flex-col items-center justify-center text-center border border-brand-light/30">
      <div className="w-12 h-12 bg-brand-light/40 rounded-full flex items-center justify-center mb-3 text-brand-dark text-xl">
        👥
      </div>
      <h2 className="font-semibold text-brand-deep mb-2">Invite your teammates</h2>
      <p className="text-brand-slate text-sm mb-3">
        Collaborate with your teammates in TaskFlow
      </p>
      <button className="bg-brand-slate text-brand-pale px-4 py-2 rounded-lg hover:bg-brand-deep transition-colors">
        Invite
      </button>
    </div>
  );
}
