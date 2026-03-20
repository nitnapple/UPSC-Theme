
import React from 'react';
import { CORRECT_MARKS, NEGATIVE_MARKS, formatMarks } from '../constants/exam';

interface WelcomeScreenProps {
  onStartTest: (category: string) => void;
  categories: string[];
  questionCounts: Record<string, number>;
  categoryDurations: Record<string, number>;
  categoryDescriptions: Record<string, string>;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartTest,
  categories,
  questionCounts,
  categoryDurations,
  categoryDescriptions,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string>(categories[0] || 'All');
  const selectedDurationMinutes = Math.round((categoryDurations[selectedCategory] || 0) / 60);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 text-center">
        <h1 className="text-4xl font-bold text-nta-blue mb-4">UPSC Theme: Constitution Practice Test</h1>
        <p className="text-lg text-gray-600 mb-6">
          Constitution-only UPSC CSE prelims practice with a PYQ-linked archive, five thematic practice modules, UPSC-style marking, and detailed answer analysis.
        </p>
        
        <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200 text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Question Section</h2>
          <div className="grid grid-cols-1 gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`p-4 rounded-lg border-2 transition-all text-left flex justify-between items-center ${
                  selectedCategory === cat 
                    ? 'border-nta-blue bg-blue-50 text-nta-blue' 
                    : 'border-gray-200 hover:border-nta-blue/50'
                }`}
              >
                <div className="pr-4">
                  <span className="font-bold block">{cat}</span>
                  <p className="text-sm text-gray-600 mt-1">{categoryDescriptions[cat]}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm bg-gray-200 px-2 py-1 rounded text-gray-700 block mb-2">
                    {questionCounts[cat]} Questions
                  </span>
                  <span className="text-xs text-gray-500">{Math.round((categoryDurations[cat] || 0) / 60)} mins</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left my-8 p-6 bg-nta-light-blue rounded-lg">
          <div>
            <h3 className="font-bold text-nta-blue">Total Questions</h3>
            <p className="text-2xl font-semibold">{questionCounts[selectedCategory] || 0}</p>
          </div>
          <div>
            <h3 className="font-bold text-nta-blue">Time Limit</h3>
            <p className="text-2xl font-semibold">{selectedDurationMinutes} Minutes</p>
          </div>
          <div>
            <h3 className="font-bold text-nta-blue">Marking Scheme</h3>
            <p className="text-lg"><span className="text-nta-green font-semibold">+{formatMarks(CORRECT_MARKS)}</span> for Correct</p>
            <p className="text-lg"><span className="text-nta-red font-semibold">-{formatMarks(NEGATIVE_MARKS)}</span> for Incorrect</p>
          </div>
        </div>

        <div className="text-left bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Instructions</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>All questions are constitution-only multiple-choice questions with a single best answer.</li>
                <li>The test will automatically submit when the timer runs out.</li>
                <li>You can navigate between questions and mark them for review.</li>
                <li>PYQ-linked questions are tagged inside the test and in the review screen.</li>
                <li>Detailed explanations and a score analysis panel appear after submission.</li>
            </ul>
        </div>

        <button
          onClick={() => onStartTest(selectedCategory)}
          className="mt-8 bg-nta-blue text-white font-bold py-3 px-12 rounded-lg text-xl hover:bg-blue-800 transition-colors duration-300 shadow-lg w-full md:w-auto"
        >
          Start Test
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
