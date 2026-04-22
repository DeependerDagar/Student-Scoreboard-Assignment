function Stats({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total === 0
      ? 0
      : Math.round(students.reduce((a, b) => a + b.score, 0) / total);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-blue-100 text-blue-800 p-4 rounded-xl shadow text-center font-semibold">
        Total: {total}
      </div>
      <div className="bg-green-100 text-green-800 p-4 rounded-xl shadow text-center font-semibold">
        Passed: {passed}
      </div>
      <div className="bg-yellow-100 text-yellow-800 p-4 rounded-xl shadow text-center font-semibold">
        Avg Score: {avg}
      </div>
    </div>
  );
}

export default Stats;