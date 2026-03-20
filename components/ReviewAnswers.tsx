
import React, { useState } from 'react';
import { Question, UserAnswer } from '../types';

interface ReviewAnswersProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  onBackToResults: () => void;
}

const ReviewAnswers: React.FC<ReviewAnswersProps> = ({ questions, userAnswers, onBackToResults }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const userAnswer = userAnswers[currentQuestionIndex];

  const getOptionClassName = (option: string) => {
    const isCorrect = option === currentQuestion.correctAnswer;
    const isSelected = option === userAnswer.answer;

    if (isCorrect) {
      return 'bg-green-100 border-green-500';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-100 border-red-500';
    }
    return 'border-gray-200';
  };

  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-nta-blue">Review Answers</h1>
            <button onClick={onBackToResults} className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-semibold hover:bg-gray-400">Back to Results</button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Question {currentQuestionIndex + 1}</h2>
            <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800">{currentQuestion.theme}</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-200 text-gray-700">{currentQuestion.sourceLabel}</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">{currentQuestion.difficulty}</span>
            </div>
            <p className="text-lg mb-6 whitespace-pre-wrap">{currentQuestion.question}</p>
            <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                    <div key={index} className={`flex items-start p-4 border-2 rounded-lg ${getOptionClassName(option)}`}>
                        <span className="mr-4 font-bold">{String.fromCharCode(65 + index)}.</span>
                        <div className='flex-grow'>
                            <p>{option}</p>
                            {option === userAnswer.answer && userAnswer.answer !== currentQuestion.correctAnswer && <p className="text-red-600 font-semibold text-sm mt-1">Your Answer</p>}
                            {option === currentQuestion.correctAnswer && <p className="text-green-600 font-semibold text-sm mt-1">Correct Answer</p>}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 border-l-4 border-nta-blue rounded-r-lg">
                <h3 className="text-lg font-bold text-nta-blue mb-2 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Detailed Explanation
                </h3>
                <p className="text-gray-700 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
        </div>

        <div className="flex justify-between items-center">
            <button 
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))} 
                disabled={currentQuestionIndex === 0}
                className="bg-nta-blue text-white px-8 py-2 rounded-md font-semibold disabled:bg-gray-400"
            >
                Previous
            </button>
            <span>{currentQuestionIndex + 1} / {questions.length}</span>
            <button 
                onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))} 
                disabled={currentQuestionIndex === questions.length - 1}
                className="bg-nta-blue text-white px-8 py-2 rounded-md font-semibold disabled:bg-gray-400"
            >
                Next
            </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewAnswers;
