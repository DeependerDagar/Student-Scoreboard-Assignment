import { useState } from "react";
import Form from "./components/Form";
import Stats from "./components/Stats";
import Table from "./components/Table";

function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Riya", score: 45 },
    { name: "Karan", score: 90 },
    { name: "Neha", score: 32 },
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score: Number(score) }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = Number(newScore);
    setStudents(updated);
  };

  const removeStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  const resetStudents = () => {
    setStudents([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">
          STUDENT <span className="text-blue-600">SCOREBOARD</span>
        </h1>

        <Form addStudent={addStudent} />
        <Stats students={students} />
        <Table
          students={students}
          updateScore={updateScore}
          removeStudent={removeStudent}
        />

        <div className="mt-6 text-center">
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition duration-200"
            onClick={resetStudents}
          >
            RESET ALL
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;