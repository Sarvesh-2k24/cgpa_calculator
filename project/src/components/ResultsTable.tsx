import { Subject } from '../types';

interface ResultsTableProps {
  subjects: Subject[];
  gpa: number;
}

export function ResultsTable({ subjects, gpa }: ResultsTableProps) {
  const validSubjects = subjects.filter(s => s.name && s.credits > 0);
  const totalCredits = validSubjects.reduce((sum, s) => sum + s.credits, 0);
  const totalWeightedScore = validSubjects.reduce((sum, s) => sum + s.weightedScore, 0);

  return (
    <div className="bg-white rounded shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">Subject</th>
            <th className="p-3 text-center">Credits</th>
            <th className="p-3 text-center">Grade</th>
            <th className="p-3 text-center">Points</th>
            <th className="p-3 text-center">Score</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {validSubjects.map((subject, index) => (
            <tr key={index} className={subject.grade === 'U' ? 'bg-red-50' : 'hover:bg-gray-50'}>
              <td className="p-3 font-medium">{subject.name}</td>
              <td className="p-3 text-center">{subject.credits}</td>
              <td className="p-3 text-center">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${
                  subject.grade === 'O' ? 'bg-green-100 text-green-800' :
                  subject.grade === 'A+' ? 'bg-blue-100 text-blue-800' :
                  subject.grade === 'A' ? 'bg-indigo-100 text-indigo-800' :
                  subject.grade === 'U' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {subject.grade}
                </span>
              </td>
              <td className="p-3 text-center">{subject.gradePoints}</td>
              <td className="p-3 text-center">{subject.weightedScore}</td>
            </tr>
          ))}
          <tr className="bg-blue-50 font-medium">
            <td className="p-3">Total</td>
            <td className="p-3 text-center">{totalCredits}</td>
            <td className="p-3"></td>
            <td className="p-3"></td>
            <td className="p-3 text-center">{totalWeightedScore}</td>
          </tr>
        </tbody>
      </table>
      
      <div className="p-4 bg-blue-600 text-white text-center">
        <div className="text-2xl font-bold">GPA: {gpa.toFixed(2)}</div>
        <div className="text-blue-100 text-sm">Grade Point Average</div>
      </div>
    </div>
  );
}
