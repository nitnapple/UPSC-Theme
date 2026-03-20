
import React, { useMemo, useState } from 'react';
import { Question, UserAnswer } from '../types';
import ReviewAnswers from './ReviewAnswers';
import { CORRECT_MARKS, NEGATIVE_MARKS, formatMarks } from '../constants/exam';

interface ResultScreenProps {
  userAnswers: UserAnswer[];
  questions: Question[];
  timeTaken: number;
  totalTime: number;
  onRestart: () => void;
  testTitle: string;
}

const ResultScreen: React.FC<ResultScreenProps> = ({
  userAnswers,
  questions,
  timeTaken,
  totalTime,
  onRestart,
  testTitle,
}) => {
  const [isReviewing, setIsReviewing] = useState(false);

  const results = useMemo(() => {
    let score = 0;
    let positiveMarks = 0;
    let negativeMarksLost = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    const themeMap = new Map<string, { correct: number; incorrect: number; total: number }>();

    userAnswers.forEach((userAnswer, index) => {
      const question = questions[index];
      const themeStats = themeMap.get(question.theme) || { correct: 0, incorrect: 0, total: 0 };
      themeStats.total += 1;

      if (userAnswer.answer === null) {
        unattempted++;
      } else if (userAnswer.answer === question.correctAnswer) {
        score += CORRECT_MARKS;
        positiveMarks += CORRECT_MARKS;
        correct++;
        themeStats.correct += 1;
      } else {
        score -= NEGATIVE_MARKS;
        negativeMarksLost += NEGATIVE_MARKS;
        incorrect++;
        themeStats.incorrect += 1;
      }

      themeMap.set(question.theme, themeStats);
    });

    const attempted = correct + incorrect;
    const accuracy = attempted ? (correct / attempted) * 100 : 0;
    const attemptRate = questions.length ? (attempted / questions.length) * 100 : 0;
    const scoreRate = questions.length ? (score / (questions.length * CORRECT_MARKS)) * 100 : 0;
    const weakestThemes = Array.from(themeMap.entries())
      .filter(([, value]) => value.correct + value.incorrect > 0)
      .map(([theme, value]) => ({
        theme,
        accuracy: value.correct + value.incorrect ? (value.correct / (value.correct + value.incorrect)) * 100 : 0,
        attempted: value.correct + value.incorrect,
      }))
      .sort((left, right) => left.accuracy - right.accuracy)
      .slice(0, 4);

    let performanceBand = 'Build Core Areas';
    if (scoreRate >= 70 && accuracy >= 75) {
      performanceBand = 'Exam Ready Momentum';
    } else if (scoreRate >= 55 && accuracy >= 65) {
      performanceBand = 'Strong but Improvisable';
    } else if (scoreRate >= 40 && accuracy >= 55) {
      performanceBand = 'Core Concepts in Place';
    }

    return {
      score,
      positiveMarks,
      negativeMarksLost,
      correct,
      incorrect,
      unattempted,
      attempted,
      accuracy,
      attemptRate,
      performanceBand,
      weakestThemes,
    };
  }, [userAnswers, questions]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const timeUseRate = totalTime ? (timeTaken / totalTime) * 100 : 0;

  if (isReviewing) {
    return <ReviewAnswers questions={questions} userAnswers={userAnswers} onBackToResults={() => setIsReviewing(false)} />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="p-8 bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-auto text-center">
        <h1 className="text-4xl font-bold text-nta-blue mb-2">UPSC Theme Result</h1>
        <p className="text-gray-600 mb-1">{testTitle}</p>
        <p className="text-gray-600 mb-6">Score analysis, negative-marking impact, and detailed answer review are ready below.</p>
        
        <div className="my-8 p-6 bg-nta-light-blue rounded-lg shadow-inner">
            <h2 className="text-2xl font-semibold text-gray-700">Your Score</h2>
            <p className="text-7xl font-bold text-nta-blue my-4">{formatMarks(results.score)}</p>
            <p className="text-lg text-gray-600">Out of {formatMarks(questions.length * CORRECT_MARKS)} possible marks.</p>
            <p className="text-sm text-gray-500 mt-3">Performance Band: <span className="font-semibold text-gray-700">{results.performanceBand}</span></p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center my-8">
            <div className="p-4 bg-green-100 rounded-lg">
                <h3 className="font-bold text-green-800">Correct</h3>
                <p className="text-3xl font-semibold">{results.correct}</p>
            </div>
            <div className="p-4 bg-red-100 rounded-lg">
                <h3 className="font-bold text-red-800">Incorrect</h3>
                <p className="text-3xl font-semibold">{results.incorrect}</p>
            </div>
            <div className="p-4 bg-gray-200 rounded-lg">
                <h3 className="font-bold text-gray-800">Unattempted</h3>
                <p className="text-3xl font-semibold">{results.unattempted}</p>
            </div>
            <div className="p-4 bg-blue-100 rounded-lg">
                <h3 className="font-bold text-blue-800">Time Taken</h3>
                <p className="text-3xl font-semibold">{formatTime(timeTaken)}</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left my-8">
            <div className="p-5 rounded-lg border border-gray-200 bg-gray-50">
                <h3 className="font-bold text-gray-800 mb-3">Score Analysis</h3>
                <div className="space-y-2 text-sm text-gray-700">
                    <p>Positive marks earned: <span className="font-semibold text-green-700">{formatMarks(results.positiveMarks)}</span></p>
                    <p>Marks lost to negative marking: <span className="font-semibold text-red-700">{formatMarks(results.negativeMarksLost)}</span></p>
                    <p>Attempt rate: <span className="font-semibold">{results.attemptRate.toFixed(1)}%</span></p>
                    <p>Accuracy on attempted questions: <span className="font-semibold">{results.accuracy.toFixed(1)}%</span></p>
                    <p>Answered questions: <span className="font-semibold">{results.attempted}</span> of {questions.length}</p>
                    <p>Time used: <span className="font-semibold">{timeUseRate.toFixed(1)}%</span> of the section limit</p>
                </div>
            </div>
            <div className="p-5 rounded-lg border border-gray-200 bg-gray-50">
                <h3 className="font-bold text-gray-800 mb-3">Weak Theme Signals</h3>
                {results.weakestThemes.length > 0 ? (
                  <div className="space-y-2 text-sm text-gray-700">
                    {results.weakestThemes.map(theme => (
                      <div key={theme.theme} className="flex justify-between gap-4">
                        <span>{theme.theme}</span>
                        <span className="font-semibold">{theme.accuracy.toFixed(1)}% accuracy</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">Attempt a few more questions to unlock theme-level accuracy analysis.</p>
                )}
            </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={onRestart}
              className="bg-gray-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Restart Test
            </button>
            <button
              onClick={() => setIsReviewing(true)}
              className="bg-nta-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Review Answers
            </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
