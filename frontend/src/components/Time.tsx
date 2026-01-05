import React from "react";

interface TimeProps {
  date: string;
}

const Time: React.FC<TimeProps> = ({ date }) => {
  return (
    <div className="bg-trinity-tertiary w-1/7 h-auto m-8 p-5 rounded-lg">
      <p className="font-semibold text-2xl">{date}</p>
      <hr className="my-2" />
      <div className="flex flex-col">
        <div className="my-5">
          <p className="text-left">Matin</p>
          <input
            type="text"
            className="input rounded-lg my-2 bg-gray-700"
            placeholder="Heure d'arrivée"
          />
          <input
            type="text"
            placeholder="Heure de départ"
            className="input rounded-lg my-2 bg-gray-700"
          />
        </div>
        <div className="my-5">
          <p className="text-left">Après-midi</p>
          <input
            type="text"
            placeholder="Heure d'arrivée"
            className="input rounded-lg my-2 bg-gray-700"
          />
          <input
            type="text"
            placeholder="Heure de départ"
            className="input rounded-lg my-2 bg-gray-700"
          />
        </div>
      </div>
    </div>
  );
};

export default Time;
