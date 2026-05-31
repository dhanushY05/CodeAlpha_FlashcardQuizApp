import { useState } from "react";
import "./App.css";

function App() {
  
const [cards, setCards] = useState([
  {
    question: "What is React?",
    answer: "A JavaScript library for building user interfaces."
  },
  {
    question: "What is JSX?",
    answer: "JSX allows HTML-like syntax inside JavaScript."
  },
  {
    question: "What is a component in React?",
    answer: "A reusable piece of UI."
  },
  {
    question: "What is useState?",
    answer: "A React Hook used to manage state in functional components."
  },
  {
    question: "What is the virtual DOM?",
    answer: "A lightweight copy of the real DOM used for efficient updates."
  },
  {
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets."
  },
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language."
  },
  {
    question: "What is JavaScript?",
    answer: "A programming language used to make web pages interactive."
  },
  {
    question: "Which hook is used for side effects?",
    answer: "useEffect."
  },
  {
    question: "What is Git?",
    answer: "A version control system used to track code changes."
  },
  {
    question: "What is GitHub?",
    answer: "A platform for hosting and collaborating on Git repositories."
  },
  {
    question: "What is an API?",
    answer: "Application Programming Interface."
  },
  {
    question: "What is Node.js?",
    answer: "A JavaScript runtime that runs outside the browser."
  },
  {
    question: "What is a database?",
    answer: "A structured collection of data."
  },
  {
    question: "What does SQL stand for?",
    answer: "Structured Query Language."
  }
]);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const currentCard = cards[index];

  const handleSave = () => {
    if (!question.trim() || !answer.trim()) {
      alert("Please enter both question and answer");
      return;
    }

    if (editIndex !== null) {
      const updatedCards = [...cards];
      updatedCards[editIndex] = { question, answer };
      setCards(updatedCards);
      setEditIndex(null);
    } else {
      setCards([...cards, { question, answer }]);
      setIndex(cards.length);
    }

    setQuestion("");
    setAnswer("");
    setShowAnswer(false);
  };

  const handleEdit = () => {
    setQuestion(currentCard.question);
    setAnswer(currentCard.answer);
    setEditIndex(index);
  };

  const handleDelete = () => {
    const updatedCards = cards.filter((_, i) => i !== index);
    setCards(updatedCards);
    setIndex(0);
    setShowAnswer(false);
  };

  const nextCard = () => {
    setIndex((index + 1) % cards.length);
    setShowAnswer(false);
  };

  const prevCard = () => {
    setIndex((index - 1 + cards.length) % cards.length);
    setShowAnswer(false);
  };

  return (
    <div className="app">
      <h1>Flashcard Quiz App</h1>
      <p className="subtitle">Study smarter with interactive flashcards</p>

      {cards.length > 0 ? (
        <div className="card">
          <p className="card-count">
            Card {index + 1} of {cards.length}
          </p>

          <h2>{currentCard.question}</h2>

          {showAnswer && <p className="answer">{currentCard.answer}</p>}

          <button className="main-btn" onClick={() => setShowAnswer(!showAnswer)}>
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </button>

          <div className="controls">
            <button onClick={prevCard}>Previous</button>
            <button onClick={nextCard}>Next</button>
          </div>

          <div className="actions">
            <button onClick={handleEdit}>Edit</button>
            <button className="delete" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      ) : (
        <h2>No flashcards available. Add one below.</h2>
      )}

      <div className="form">
        <h2>{editIndex !== null ? "Edit Flashcard" : "Add New Flashcard"}</h2>

        <input
          type="text"
          placeholder="Enter question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <textarea
          placeholder="Enter answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button className="main-btn" onClick={handleSave}>
          {editIndex !== null ? "Update Flashcard" : "Add Flashcard"}
        </button>
      </div>
    </div>
  );
}

export default App;