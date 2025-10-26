import React from "react";

export default function TaskList() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-4">My Tasks</h2>
      <ul className="space-y-2">
        <TaskItem title="Draft project brief" date="Oct 27" />
        <TaskItem title="Schedule kickoff meeting" date="Oct 28" />
      </ul>
    </div>
  );
}

const TaskItem = ({ title, date }) => (
  <li className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 p-3 rounded-md cursor-pointer">
    <span>{title}</span>
    <span className="text-sm text-gray-500">{date}</span>
  </li>
);
