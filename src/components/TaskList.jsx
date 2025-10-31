import React from "react";

export default function TaskList() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-brand-deep mb-4">My Tasks</h2>
      <ul className="space-y-2">
        <TaskItem title="Draft project brief" date="Oct 27" />
        <TaskItem title="Schedule kickoff meeting" date="Oct 28" />
      </ul>
    </div>
  );
}

const TaskItem = ({ title, date }) => (
  <li className="flex justify-between items-center bg-brand-pale/60 hover:bg-brand-light/20 p-3 rounded-md cursor-pointer transition-colors">
    <span className="text-brand-deep">{title}</span>
    <span className="text-sm text-brand-slate">{date}</span>
  </li>
);
