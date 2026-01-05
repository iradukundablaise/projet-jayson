import React from "react";

const TeamMemberCard: React.FC<{ name: string }> = ({ name }) => (
  <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-700 transition cursor-pointer">
    <div className="w-8 h-8 rounded-full bg-gray-500"></div>
    <span className="text-white text-sm">{name}</span>
  </div>
);

export default TeamMemberCard;
