import React, { useState, useEffect, useCallback } from 'react';
import { Question, UserAnswer, QuestionStatus } from '../types';
import Timer from './Timer';
import QuestionPalette from './QuestionPalette';
import { CORRECT_MARKS, NEGATIVE_MARKS, formatMarks } from '../constants/exam';

interface TestScreenProps {
  questions: Question[];
  onTestSubmit: (answers: UserAnswer[], timeElapsed: number) => void;
  testDuration: number;
  testTitle: string;
}

// Fix: Add `disabled` prop to `ActionButton` to fix type error and enable button disabling.
const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string; disabled?: boolean; }> = ({ onClick, children, className, disabled }) => (
    <button onClick={onClick} disabled={disabled} className={`px-6 py-2 rounded-md font-semibold transition-colors ${className}`}>
        {children}
    </button>
);

const TestScreen: React.FC<TestScreenProps> = ({ questions, onTestSubmit, testDuration, testTitle }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(() => 
    questions.map(q => ({ questionId: q.id, answer: null }))
  );
  const [questionStatuses, setQuestionStatuses] = useState<QuestionStatus[]>(() =>
    Array(questions.length).fill(QuestionStatus.NotVisited)
  );
  const [timeLeft, setTimeLeft] = useState(testDuration);

  const handleSubmit = useCallback(() => {
    onTestSubmit(userAnswers, timeLeft);
  }, [onTestSubmit, userAnswers, timeLeft]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleSubmit]);

  useEffect(() => {
    setQuestionStatuses(prevStatuses => {
        const newStatuses = [...prevStatuses];
        if (newStatuses[currentQuestionIndex] === QuestionStatus.NotVisited) {
            newStatuses[currentQuestionIndex] = QuestionStatus.NotAnswered;
        }
        return newStatuses;
    });
  }, [currentQuestionIndex]);

  const handleOptionChange = (option: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex].answer = option;
    setUserAnswers(newAnswers);

    setQuestionStatuses(prevStatuses => {
        const newStatuses = [...prevStatuses];
        const currentStatus = newStatuses[currentQuestionIndex];
        if(currentStatus === QuestionStatus.MarkedForReview){
            newStatuses[currentQuestionIndex] = QuestionStatus.AnsweredAndMarkedForReview;
        } else {
            newStatuses[currentQuestionIndex] = QuestionStatus.Answered;
        }
        return newStatuses;
    });
  };
  
  const handleClearResponse = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex].answer = null;
    setUserAnswers(newAnswers);

    setQuestionStatuses(prevStatuses => {
        const newStatuses = [...prevStatuses];
        const currentStatus = newStatuses[currentQuestionIndex];
        if(currentStatus === QuestionStatus.AnsweredAndMarkedForReview){
            newStatuses[currentQuestionIndex] = QuestionStatus.MarkedForReview;
        } else {
            newStatuses[currentQuestionIndex] = QuestionStatus.NotAnswered;
        }
        return newStatuses;
    });
  };

  const handleMarkForReview = () => {
    setQuestionStatuses(prevStatuses => {
        const newStatuses = [...prevStatuses];
        const currentStatus = newStatuses[currentQuestionIndex];
        if (currentStatus === QuestionStatus.Answered) {
            newStatuses[currentQuestionIndex] = QuestionStatus.AnsweredAndMarkedForReview;
        } else if (currentStatus === QuestionStatus.AnsweredAndMarkedForReview) {
            newStatuses[currentQuestionIndex] = QuestionStatus.Answered;
        } else if (currentStatus === QuestionStatus.MarkedForReview) {
            newStatuses[currentQuestionIndex] = QuestionStatus.NotAnswered;
        } else {
            newStatuses[currentQuestionIndex] = QuestionStatus.MarkedForReview;
        }
        return newStatuses;
    });
    if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const selectedOption = userAnswers[currentQuestionIndex]?.answer;
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [currentQuestionIndex]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Main Content */}
      <div className="flex-grow p-4 md:p-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <p className="text-sm uppercase tracking-wide text-gray-500">{testTitle}</p>
                    <h2 className="text-xl font-bold text-nta-blue">Question {currentQuestionIndex + 1}</h2>
                </div>
                <div className="flex items-center gap-4">
                    {currentQuestion.hint && (
                        <button 
                            onClick={() => setShowHint(!showHint)}
                            className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full border border-yellow-200 hover:bg-yellow-200 transition-colors"
                        >
                            {showHint ? 'Hide Hint' : 'Show Hint'}
                        </button>
                    )}
                    <div className="text-right">
                        <p className="font-semibold text-xs">Marking Scheme</p>
                        <span className="text-nta-green font-bold">+{formatMarks(CORRECT_MARKS)}</span> / <span className="text-nta-red font-bold">-{formatMarks(NEGATIVE_MARKS)}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800">{currentQuestion.theme}</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-200 text-gray-700">{currentQuestion.sourceLabel}</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">{currentQuestion.difficulty}</span>
            </div>
            <p className="text-lg mb-4 whitespace-pre-wrap">{currentQuestion.question}</p>
            
            {showHint && currentQuestion.hint && (
                <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 italic animate-in fade-in slide-in-from-left-2 duration-300">
                    <p className="font-bold text-sm mb-1">Hint:</p>
                    <p>{currentQuestion.hint}</p>
                </div>
            )}

            <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                    <label key={index} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-nta-light-blue transition-colors">
                        <input
                            type="radio"
                            name={`question-${currentQuestion.id}`}
                            value={option}
                            checked={selectedOption === option}
                            onChange={() => handleOptionChange(option)}
                            className="w-5 h-5 text-nta-blue focus:ring-nta-blue"
                        />
                        <span className="ml-4 text-md">{option}</span>
                    </label>
                ))}
            </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-4 justify-between">
           <div className="flex flex-wrap gap-4">
             <ActionButton onClick={handleMarkForReview} className="bg-nta-purple text-white hover:bg-purple-700">Mark for Review & Next</ActionButton>
             <ActionButton onClick={handleClearResponse} className="bg-gray-200 text-gray-800 hover:bg-gray-300">Clear Response</ActionButton>
           </div>
           <div className="flex flex-wrap gap-4">
                <ActionButton onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))} className="bg-gray-300 text-gray-800 hover:bg-gray-400" disabled={currentQuestionIndex === 0}>Previous</ActionButton>
                <ActionButton onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))} className="bg-nta-blue text-white hover:bg-blue-800" disabled={currentQuestionIndex === questions.length-1}>Save & Next</ActionButton>
           </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-full md:w-80 lg:w-96 bg-white p-4 shadow-lg flex-shrink-0">
        <Timer timeLeft={timeLeft} />
        <QuestionPalette 
          questions={questions} 
          statuses={questionStatuses} 
          onQuestionSelect={setCurrentQuestionIndex}
          currentQuestionIndex={currentQuestionIndex}
        />
        <button
          onClick={handleSubmit}
          className="w-full mt-4 bg-nta-green text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          Submit Test
        </button>
      </div>
    </div>
  );
};

export default TestScreen;
