export const CORRECT_MARKS = 2;
export const NEGATIVE_MARKS = 2 / 3;
export const UPSC_TIME_PER_QUESTION_SECONDS = 72;

export const formatMarks = (marks: number) => {
  const rounded = Math.round(marks * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
};
