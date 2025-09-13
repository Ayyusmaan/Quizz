import React, { useState, useEffect } from "react";
import Quiz from "./Quiz";
import Result from "./Result";
import "./App.css";

// Hardcoded quiz data
const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    correctAnswer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Jupiter", "Mars", "Venus", "Saturn"],
    correctAnswer: "Mars",
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: "Pacific Ocean",
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["O2", "H2O", "CO2", "NaCl"],
    correctAnswer: "H2O",
  },
  {
    question: "Who wrote 'To Kill a Mockingbird'?",
    options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
    correctAnswer: "Harper Lee",
  },
];

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("start");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState(Array(quizData.length).fill(null));
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    let interval;
    if (currentScreen === "quiz") {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleNextClick(null);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentScreen, currentQuestionIndex]);

  const handleStartQuiz = () => setCurrentScreen("quiz");

  const handleOptionClick = (option) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = option;
    setUserAnswers(newAnswers);
  };

  const handleNextClick = (selectedOption) => {
    if (selectedOption === quizData[currentQuestionIndex].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimer(30);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePrevClick = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = () => setCurrentScreen("result");

  const renderHeader = () => (
    <header className="header">
      <nav className="nav">
        <h1 className="title">Quiz Game </h1>
        <button onClick={() => window.location.reload()} className="home-btn">
          Home
        </button>
      </nav>
    </header>
  );

  return (
    <>
      {renderHeader()}
      <main className="pt-16">
        {currentScreen === "start" && (
          <div className="start-screen">
            <h2>Welcome to the Quiz App Assingment </h2>
            <p>You will have 30 seconds to answer each question.</p>
            <button onClick={handleStartQuiz} className="start-btn">
              Start Quiz
            </button>
          </div>
        )}

        {currentScreen === "quiz" && (
          <Quiz
            currentQuestion={quizData[currentQuestionIndex]}
            currentQuestionIndex={currentQuestionIndex}
            quizLength={quizData.length}
            timer={timer}
            selectedOption={userAnswers[currentQuestionIndex]}
            onOptionClick={handleOptionClick}
            onPrevClick={handlePrevClick}
            onNextClick={handleNextClick}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}

        {currentScreen === "result" && (
          <Result score={score} quizLength={quizData.length} />
        )}
      </main>
    </>
  );
};

export default App;
