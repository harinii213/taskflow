import React from "react";

export default function LearnTaskFlow() {
  const cards = [
    { title: "Getting Started", desc: "Learn the basics of TaskFlow.", time: "3 min" },
    { title: "Manage Teams", desc: "Organize your team efficiently.", time: "5 min" },
    { title: "Plan Projects", desc: "Plan, organize, and track progress.", time: "15 min" },
    { title: "Improve Collaboration", desc: "Boost visibility and teamwork.", time: "5 min" },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Learn TaskFlow</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="bg-indigo-50 p-4 rounded-lg hover:bg-indigo-100">
            <p className="text-sm text-indigo-500 mb-1">{c.time} read</p>
            <h3 className="font-medium text-gray-800">{c.title}</h3>
            <p className="text-sm text-gray-500">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
