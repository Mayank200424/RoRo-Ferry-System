import React from "react";

const MyFerries = () => {
  const ferries = [
    { id: 1, name: "Ocean Queen", route: "Mumbai → Goa" },
    { id: 2, name: "Sea Breeze", route: "Goa → Kochi" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Ferries</h2>
      <ul className="space-y-3">
        {ferries.map((ferry) => (
          <li key={ferry.id} className="border p-3 rounded shadow bg-white">
            <strong>{ferry.name}</strong> - {ferry.route}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyFerries; // ✅ This line is required to fix your error
