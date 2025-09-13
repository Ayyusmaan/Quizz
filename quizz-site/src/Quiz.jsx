import React from "react";
import Timer from "./Timer";

const Quiz = ({
  currentQuestion,
  currentQuestionIndex,
  quizLength,
  timer,
  selectedOption,
  onOptionClick,
  onPrevClick,
  onNextClick,
  onSubmitQuiz,
}) => {
  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <span>
          Question {currentQuestionIndex + 1} of {quizLength}
        </span>
        <Timer time={timer} />
      </div>

      <div className="quiz-question">
        <h3>{currentQuestion.question}</h3>
        <div className="options">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onOptionClick(option)}
              className={selectedOption === option ? "option selected" : "option"}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-nav">
        <button
          onClick={onPrevClick}
          disabled={currentQuestionIndex === 0}
          className="prev-btn"
        >
          Prev
        </button>
        {currentQuestionIndex < quizLength - 1 ? (
          <button
            onClick={() => onNextClick(selectedOption)}
            disabled={!selectedOption}
            className="next-btn"
          >
            Next
          </button>
        ) : (
          <button
            onClick={onSubmitQuiz}
            disabled={!selectedOption}
            className="submit-btn"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
