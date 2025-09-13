import React from "react";

const Result = ({ score, quizLength }) => {
  return (
    <div className="result-screen">
      <h2>Quiz Complete!</h2>
      <p>You have successfully attempted all questions.</p>
      <h3>
        Your Score: {score} / {quizLength}
      </h3>
      <button onClick={() => window.location.reload()} className="restart-btn">
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
