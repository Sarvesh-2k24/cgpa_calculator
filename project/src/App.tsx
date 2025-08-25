import React, { useState } from 'react';
import { Calculator, BookOpen, GraduationCap, ArrowLeft, Plus, Trash2 } from 'lucide-react';

interface Subject {
  name: string;
  credits: number;
  grade: string;
  gradePoints: number;
  weightedScore: number;
}

interface Semester {
  semesterNumber: number;
  subjects: Subject[];
  gpa: number;
  totalCredits: number;
}

type MenuOption = 'menu' | 'gpa' | 'cgpa';

const gradeMapping: { [key: string]: number } = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'U': 0
};

function App() {
  const [currentView, setCurrentView] = useState<MenuOption>('menu');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [currentSemester, setCurrentSemester] = useState(1);

  const addSubject = () => {
    setSubjects([...subjects, { name: '', credits: 0, grade: 'O', gradePoints: 10, weightedScore: 0 }]);
  };

  const updateSubject = (index: number, field: keyof Subject, value: string | number) => {
    const newSubjects = [...subjects];
    newSubjects[index] = { ...newSubjects[index], [field]: value };
    
    if (field === 'grade') {
      const gradePoints = gradeMapping[value as string] || 0;
      newSubjects[index].gradePoints = gradePoints;
      newSubjects[index].weightedScore = gradePoints * newSubjects[index].credits;
    }
    
    if (field === 'credits') {
      newSubjects[index].weightedScore = newSubjects[index].gradePoints * (value as number);
    }
    
    setSubjects(newSubjects);
  };

  const removeSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = (subjectList: Subject[]) => {
    const validSubjects = subjectList.filter(s => s.grade !== 'U' && s.name && s.credits > 0);
    if (validSubjects.length === 0) return 0;

    const totalWeightedScore = validSubjects.reduce((sum, subject) => sum + subject.weightedScore, 0);
    const totalCredits = validSubjects.reduce((sum, subject) => sum + subject.credits, 0);
    
    return totalCredits > 0 ? totalWeightedScore / totalCredits : 0;
  };

  const saveSemester = () => {
    const gpa = calculateGPA(subjects);
    const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
    
    const newSemester: Semester = {
      semesterNumber: currentSemester,
      subjects: [...subjects],
      gpa,
      totalCredits
    };

    setSemesters([...semesters, newSemester]);
    setSubjects([]);
    setCurrentSemester(currentSemester + 1);
  };

  const calculateCGPA = () => {
    if (semesters.length === 0) return 0;
    
    const totalWeightedGPA = semesters.reduce((sum, sem) => sum + (sem.gpa * sem.totalCredits), 0);
    const totalCredits = semesters.reduce((sum, sem) => sum + sem.totalCredits, 0);
    
    return totalCredits > 0 ? totalWeightedGPA / totalCredits : 0;
  };

  const resetCalculator = () => {
    setSubjects([]);
    setSemesters([]);
    setCurrentSemester(1);
    setCurrentView('menu');
  };

  const renderMenu = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border border-blue-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Anna University</h1>
          <h2 className="text-xl font-semibold text-blue-600 mb-1">GPA & CGPA Calculator</h2>
          <p className="text-gray-600">Academic Excellence Tracker developed by Sarvesh S</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setCurrentView('gpa')}
            className="w-full flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <Calculator className="w-5 h-5" />
            <span className="font-semibold">Calculate GPA (Single Semester)</span>
          </button>

          <button
            onClick={() => setCurrentView('cgpa')}
            className="w-full flex items-center justify-center space-x-3 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">Calculate CGPA (Multiple Semesters)</span>
          </button>

          <button
            onClick={() => window.close()}
            className="w-full flex items-center justify-center space-x-3 bg-gray-600 hover:bg-gray-700 text-white px-6 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <span className="font-semibold">Exit</span>
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Grade Point Scale:</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between"><span className="font-medium">O:</span><span>10</span></div>
            <div className="flex justify-between"><span className="font-medium">A+:</span><span>9</span></div>
            <div className="flex justify-between"><span className="font-medium">A:</span><span>8</span></div>
            <div className="flex justify-between"><span className="font-medium">B+:</span><span>7</span></div>
            <div className="flex justify-between"><span className="font-medium">B:</span><span>6</span></div>
            <div className="flex justify-between"><span className="font-medium">C:</span><span>5</span></div>
            <div className="flex justify-between"><span className="font-medium">U:</span><span>0</span></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSubjectForm = () => (
    <div className="space-y-4">
      {subjects.map((subject, index) => (
        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-700">Subject {index + 1}</h4>
            <button
              onClick={() => removeSubject(index)}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
              <input
                type="text"
                value={subject.name}
                onChange={(e) => updateSubject(index, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Engineering Physics"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Credits</label>
              <input
                type="number"
                value={subject.credits || ''}
                onChange={(e) => updateSubject(index, 'credits', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
              <select
                value={subject.grade}
                onChange={(e) => updateSubject(index, 'grade', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.keys(gradeMapping).map(grade => (
                  <option key={grade} value={grade}>{grade} ({gradeMapping[grade]})</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-2 text-sm text-gray-600">
            Grade Points: {subject.gradePoints} | Weighted Score: {subject.weightedScore}
          </div>
        </div>
      ))}
      
      <button
        onClick={addSubject}
        className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Subject</span>
      </button>
    </div>
  );

  const renderResultsTable = (subjectList: Subject[], gpa: number) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">Subject Name</th>
              <th className="px-4 py-3 text-center">Credits</th>
              <th className="px-4 py-3 text-center">Grade</th>
              <th className="px-4 py-3 text-center">Grade Points</th>
              <th className="px-4 py-3 text-center">Weighted Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {subjectList.filter(s => s.name && s.credits > 0).map((subject, index) => (
              <tr key={index} className={`${subject.grade === 'U' ? 'bg-red-50' : 'hover:bg-gray-50'} transition-colors`}>
                <td className="px-4 py-3 font-medium">{subject.name}</td>
                <td className="px-4 py-3 text-center">{subject.credits}</td>
                <td className="px-4 py-3 text-center">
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
                <td className="px-4 py-3 text-center">{subject.gradePoints}</td>
                <td className="px-4 py-3 text-center font-medium">{subject.weightedScore}</td>
              </tr>
            ))}
            <tr className="bg-blue-50 font-semibold">
              <td className="px-4 py-3">Total</td>
              <td className="px-4 py-3 text-center">
                {subjectList.filter(s => s.grade !== 'U' && s.name && s.credits > 0).reduce((sum, subject) => sum + subject.credits, 0)}
              </td>
              <td className="px-4 py-3"></td>
              <td className="px-4 py-3"></td>
              <td className="px-4 py-3 text-center">
                {subjectList.filter(s => s.grade !== 'U' && s.name && s.credits > 0).reduce((sum, subject) => sum + subject.weightedScore, 0)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="p-6 bg-blue-600 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold">GPA: {gpa.toFixed(2)}</h3>
          <p className="text-blue-100 mt-1">Grade Point Average</p>
        </div>
      </div>
    </div>
  );

  const renderGPACalculator = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Calculator className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">GPA Calculator</h2>
            </div>
            <button
              onClick={() => setCurrentView('menu')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Menu</span>
            </button>
          </div>

          {subjects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">No subjects added yet. Click below to add your first subject.</p>
              <button
                onClick={addSubject}
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add First Subject</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {renderSubjectForm()}
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setSubjects([])}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  Clear All
                </button>
              </div>
              
              {subjects.some(s => s.name && s.credits > 0) && (
                <div className="mt-8">
                  {renderResultsTable(subjects, calculateGPA(subjects))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderCGPACalculator = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-900">CGPA Calculator</h2>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={resetCalculator}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm"
              >
                Reset All
              </button>
              <button
                onClick={() => setCurrentView('menu')}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Menu</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-indigo-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-indigo-800 mb-2">
                  Semester {currentSemester} - Add Subjects
                </h3>
                <p className="text-indigo-600 text-sm">
                  Complete all subjects for this semester, then save to continue.
                </p>
              </div>

              {subjects.length === 0 ? (
                <div className="text-center py-8">
                  <button
                    onClick={addSubject}
                    className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add First Subject for Semester {currentSemester}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {renderSubjectForm()}
                  
                  <div className="flex space-x-4">
                    {subjects.some(s => s.name && s.credits > 0) && (
                      <button
                        onClick={saveSemester}
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                      >
                        Save Semester {currentSemester}
                      </button>
                    )}
                    <button
                      onClick={() => setSubjects([])}
                      className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                    >
                      Clear Current
                    </button>
                  </div>
                  
                  {subjects.some(s => s.name && s.credits > 0) && (
                    <div className="mt-6">
                      {renderResultsTable(subjects, calculateGPA(subjects))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-6">
              {semesters.length > 0 && (
                <div className="bg-white border border-indigo-200 rounded-lg p-4">
                  <h3 className="font-semibold text-indigo-800 mb-4">Semester Summary</h3>
                  <div className="space-y-3">
                    {semesters.map((sem) => (
                      <div key={sem.semesterNumber} className="bg-indigo-50 p-3 rounded-md">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Semester {sem.semesterNumber}</span>
                          <span className="font-bold text-indigo-600">{sem.gpa.toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {sem.subjects.length} subjects • {sem.totalCredits} credits
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-indigo-600 text-white rounded-lg">
                    <div className="text-center">
                      <h4 className="text-xl font-bold">CGPA: {calculateCGPA().toFixed(2)}</h4>
                      <p className="text-indigo-100 text-sm mt-1">
                        Cumulative Grade Point Average
                      </p>
                      <p className="text-indigo-100 text-sm">
                        Total Credits: {semesters.reduce((sum, sem) => sum + sem.totalCredits, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-800 mb-2">Grade Scale</h4>
                <div className="space-y-1 text-sm">
                  {Object.entries(gradeMapping).map(([grade, points]) => (
                    <div key={grade} className="flex justify-between">
                      <span className="font-medium">{grade}:</span>
                      <span>{points}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  switch (currentView) {
    case 'gpa':
      return renderGPACalculator();
    case 'cgpa':
      return renderCGPACalculator();
    default:
      return renderMenu();
  }
}

export default App;