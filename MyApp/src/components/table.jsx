import { useState } from "react";

function Table({ students, updateScore, removeStudent }) {
  const [editValues, setEditValues] = useState({});

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse overflow-hidden rounded-xl shadow-md">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Score</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Update</th>
            <th className="px-4 py-3 text-left">Remove</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((s, i) => {
              const status = s.score >= 40 ? "PASS" : "FAIL";

              return (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{s.score}</td>
                  <td
                    className={`px-4 py-3 font-bold ${
                      status === "PASS" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {status}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="number"
                        value={editValues[i] ?? s.score}
                        onChange={(e) =>
                          setEditValues({ ...editValues, [i]: e.target.value })
                        }
                        className="border border-gray-300 rounded-lg px-3 py-2 w-24 outline-none focus:ring-2 focus:ring-blue-400"
                      />
                      <button
                        onClick={() => updateScore(i, editValues[i] ?? s.score)}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        SAVE
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeStudent(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium"
                    >
                      REMOVE
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="5"
                className="text-center px-4 py-6 text-gray-500 font-medium"
              >
                No students available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;