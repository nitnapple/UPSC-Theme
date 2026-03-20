
import React, { useState, useMemo } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import TestScreen from './components/TestScreen';
import ResultScreen from './components/ResultScreen';
import { AppScreen, UserAnswer } from './types';
import { QUESTIONS, CATEGORY_DESCRIPTIONS, CATEGORY_ORDER } from './constants/questions';
import { UPSC_TIME_PER_QUESTION_SECONDS } from './constants/exam';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.Welcome);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORY_ORDER[0]);
  const [activeTestDuration, setActiveTestDuration] = useState<number>(0);

  const categories = useMemo(() => {
    const available = new Set(QUESTIONS.map(q => q.category));
    return CATEGORY_ORDER.filter(category => available.has(category));
  }, []);

  const questionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    QUESTIONS.forEach(q => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });
    return counts;
  }, []);

  const categoryDurations = useMemo(() => {
    const durations: Record<string, number> = {};
    categories.forEach(category => {
      durations[category] = (questionCounts[category] || 0) * UPSC_TIME_PER_QUESTION_SECONDS;
    });
    return durations;
  }, [categories, questionCounts]);

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter(q => q.category === selectedCategory);
  }, [selectedCategory]);

  const startTest = (category: string) => {
    setSelectedCategory(category);
    const questionsToUse = QUESTIONS.filter(q => q.category === category);
    const duration = (questionsToUse.length || 1) * UPSC_TIME_PER_QUESTION_SECONDS;
    setActiveTestDuration(duration);
    setUserAnswers(
      questionsToUse.map(q => ({ questionId: q.id, answer: null }))
    );
    setCurrentScreen(AppScreen.Test);
  };

  const submitTest = (finalAnswers: UserAnswer[], timeElapsed: number) => {
    setUserAnswers(finalAnswers);
    setTimeTaken(activeTestDuration - timeElapsed);
    setCurrentScreen(AppScreen.Result);
  };
  
  const restartTest = () => {
    setCurrentScreen(AppScreen.Welcome);
    setUserAnswers([]);
    setTimeTaken(0);
    setActiveTestDuration(0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.Test:
        return (
          <TestScreen
            questions={filteredQuestions}
            onTestSubmit={submitTest}
            testDuration={activeTestDuration}
            testTitle={selectedCategory}
          />
        );
      case AppScreen.Result:
        return (
          <ResultScreen
            userAnswers={userAnswers}
            questions={filteredQuestions}
            timeTaken={timeTaken}
            onRestart={restartTest}
            totalTime={activeTestDuration}
            testTitle={selectedCategory}
          />
        );
      case AppScreen.Welcome:
      default:
        return (
          <WelcomeScreen
            onStartTest={startTest}
            categories={categories}
            questionCounts={questionCounts}
            categoryDurations={categoryDurations}
            categoryDescriptions={CATEGORY_DESCRIPTIONS}
          />
        );
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-800">
      {renderScreen()}
    </div>
  );
};

export default App;
