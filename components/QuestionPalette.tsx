
import React from 'react';
import { Question, QuestionStatus } from '../types';

interface QuestionPaletteProps {
  questions: Question[];
  statuses: QuestionStatus[];
  onQuestionSelect: (index: number) => void;
  currentQuestionIndex: number;
}

const statusStyles: { [key in QuestionStatus]: string } = {
  [QuestionStatus.Answered]: 'bg-nta-green text-white',
  [QuestionStatus.NotAnswered]: 'bg-nta-red text-white',
  [QuestionStatus.MarkedForReview]: 'bg-nta-purple text-white',
  [QuestionStatus.AnsweredAndMarkedForReview]: 'bg-nta-purple text-white relative after:content-[\'\'] after:absolute after:bottom-1 after:right-1 after:w-2 after:h-2 after:bg-nta-green after:rounded-full',
  [QuestionStatus.NotVisited]: 'bg-white text-gray-800 border border-gray-300',
};

const LegendItem: React.FC<{ color: string; label: string; hasDot?: boolean }> = ({ color, label, hasDot }) => (
    <div className="flex items-center space-x-2">
        <div className={`w-6 h-6 rounded-md ${color} relative flex items-center justify-center`}>
           {hasDot && <div className="w-2 h-2 bg-nta-green rounded-full"></div>}
        </div>
        <span className="text-sm">{label}</span>
    </div>
);


const QuestionPalette: React.FC<QuestionPaletteProps> = ({ questions, statuses, onQuestionSelect, currentQuestionIndex }) => {
  return (
    <div className="p-4 bg-nta-light-blue rounded-b-lg">
      <div className="grid grid-cols-5 md:grid-cols-4 lg:grid-cols-5 gap-2 mb-4">
        {questions.map((_, index) => (
          <button
            key={index}
            onClick={() => onQuestionSelect(index)}
            className={`w-10 h-10 flex items-center justify-center rounded-md font-bold text-sm ${statusStyles[statuses[index]]} ${index === currentQuestionIndex ? 'ring-2 ring-nta-blue ring-offset-2' : ''}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
        <LegendItem color="bg-nta-green" label="Answered" />
        <LegendItem color="bg-nta-red" label="Not Answered" />
        <LegendItem color="bg-white border" label="Not Visited" />
        <LegendItem color="bg-nta-purple" label="Marked for Review" />
        <LegendItem color="bg-nta-purple" hasDot label="Answered & Marked" />
      </div>
    </div>
  );
};

export default QuestionPalette;
