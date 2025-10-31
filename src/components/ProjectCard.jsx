import React from "react";

export default function ProjectCard() {
  return (
    <div className="bg-brand-pale p-6 rounded-2xl shadow-md border border-brand-light/30">
      <h2 className="text-lg font-semibold text-brand-deep mb-3">Projects</h2>
      <div className="space-y-2">
        <CardItem title="Cross-functional project plan" subtitle="3 tasks due soon" />
        <CardItem title="Create project" subtitle="Start a new project" />
      </div>
    </div>
  );
}

const CardItem = ({ title, subtitle }) => (
  <div className="border border-brand-light p-3 rounded-md hover:bg-brand-light/20 cursor-pointer transition-colors">
    <h3 className="font-medium text-brand-deep">{title}</h3>
    <p className="text-sm text-brand-slate">{subtitle}</p>
  </div>
);
