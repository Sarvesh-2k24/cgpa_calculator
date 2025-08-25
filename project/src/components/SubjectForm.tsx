import { Plus, Trash2 } from 'lucide-react';
import { Subject } from '../types';

interface SubjectFormProps {
  subjects: Subject[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, field: keyof Subject, value: string | number) => void;
}

export function SubjectForm({ subjects, onAdd, onRemove, onUpdate }: SubjectFormProps) {
  return (
    <div className="space-y-4">
      {subjects.map((subject, index) => (
        <div key={index} className="bg-gray-50 p-4 rounded-lg border">
          <div className="flex justify-between mb-2">
            <h4 className="font-medium">Subject {index + 1}</h4>
            <button onClick={() => onRemove(index)} className="text-red-500 hover:text-red-700">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <input
                type="text"
                value={subject.name}
                onChange={(e) => onUpdate(index, 'name', e.target.value)}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Subject Name"
              />
            </div>
            
            <div>
              <input
                type="number"
                value={subject.credits || ''}
                onChange={(e) => onUpdate(index, 'credits', parseInt(e.target.value) || 0)}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                min="0"
                placeholder="Credits"
              />
            </div>
            
            <div>
              <select
                value={subject.grade}
                onChange={(e) => onUpdate(index, 'grade', e.target.value)}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              >
                {['O', 'A+', 'A', 'B+', 'B', 'C', 'U'].map(grade => (
                  <option key={grade} value={grade}>{grade}</option>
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
        onClick={onAdd}
        className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white p-3 rounded"
      >
        <Plus className="w-4 h-4" />
        <span>Add Subject</span>
      </button>
    </div>
  );
}
