import React from "react";

export default function LearnTaskFlow() {
  const cards = [
    { title: "Getting Started", desc: "Learn the basics of TaskFlow.", time: "3 min" },
    { title: "Manage Teams", desc: "Organize your team efficiently.", time: "5 min" },
    { title: "Plan Projects", desc: "Plan, organize, and track progress.", time: "15 min" },
    { title: "Improve Collaboration", desc: "Boost visibility and teamwork.", time: "5 min" },
  ];

  return (
    <div className="bg-brand-pale p-6 rounded-2xl shadow-md border border-brand-light/30">
      <h2 className="text-lg font-semibold text-brand-deep mb-4">Learn TaskFlow</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <div
            key={i}
            className="bg-brand-light/20 p-4 rounded-lg hover:bg-brand-light/40 transition-colors"
          >
            <p className="text-sm text-brand-slate mb-1">{c.time} read</p>
            <h3 className="font-medium text-brand-deep">{c.title}</h3>
            <p className="text-sm text-brand-slate">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
