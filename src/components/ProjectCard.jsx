import React from "react";

export default function ProjectCard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Projects</h2>
      <div className="space-y-2">
        <CardItem title="Cross-functional project plan" subtitle="3 tasks due soon" />
        <CardItem title="Create project" subtitle="Start a new project" />
      </div>
    </div>
  );
}

const CardItem = ({ title, subtitle }) => (
  <div className="border p-3 rounded-md hover:bg-gray-50 cursor-pointer">
    <h3 className="font-medium text-gray-800">{title}</h3>
    <p className="text-sm text-gray-500">{subtitle}</p>
  </div>
);
