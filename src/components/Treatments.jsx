import React from "react";
import { diseases } from "../data/diseases";
import { specialityMap } from "../data/specialityMap";

export default function Treatments({ filterBy }) {
  const allowedSpecialities = specialityMap[filterBy] || [];

  const filteredDiseases = diseases.filter((d) =>
    allowedSpecialities.includes(d.specialist)
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {filteredDiseases.map((dis) => (
        <div
          key={dis.id}
          className="p-5 bg-white rounded-2xl shadow-md border hover:shadow-lg transition"
        >
          <h3 className="text-xl font-bold text-teal-700">{dis.name}</h3>
          <p className="text-gray-600 mt-2">
            Best Treatment:{" "}
            <span className="font-semibold">{dis.bestTreatment}</span>
          </p>
          <p className="text-sm text-gray-500">Specialist: {dis.specialist}</p>

          <button className="mt-4 bg-teal-600 hover:bg-teal-700 w-full py-2 text-white font-semibold rounded-lg">
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
