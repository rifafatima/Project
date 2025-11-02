import { use, useCallback, useRef, useState } from "react";
import { phq9, phq9Options , mdi, mdiOptions} from "./data";
import Question from "./question";
import Result from "./result";
import { useNavigate } from "react-router-dom";
import "../../Home.css";

function Survey() {
  const [testType, setTestType] = useState(null);
  const [current, setCurrent] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [fade, setFade] = useState("fade-in");
  const scoreRef = useRef(0);
  const optionRef = useRef(null);
  const navigate = useNavigate();

  const questions = testType === "phq9" ? phq9 : mdi;
  const scale = testType === "phq9" ? phq9Options : mdiOptions;
  const totalScore = questions.length * scale[scale.length - 1].value;

  const handleAnswer = useCallback( (value) => {
    scoreRef.current += value;
    optionRef.current = value;

    if (current + 1 < questions.length) {
      // Move to next question after short delay
      setFade("fade-out");
      setTimeout(() => {
        setCurrent(current + 1);
        setFade("fade-in");
      },80);
    } else {
      setIsFinished(true);
    }
  }, [current]);

  const restart = () => {
    setIsFinished(false);
    setTestType(null);
    setCurrent(0);
    scoreRef.current = 0;
    optionRef.current = null;
  };

  const moveToArticle = () => {
    // Navigate to the article page
    navigate("/article");
  };

  return (
    <div className="assessment-page">
        {!testType && <div className="container intro">
          <h1>Mental Health Assessment</h1>
          <p className="subtitle">Choose a test to begin your journey toward self-awareness.</p>
        <section id="services" className="services">
        <h2>Self-Assessment Tools</h2>
        <div className="service-grid">
          <div onClick={() => setTestType("phq9")} className="card">
            <h3>PHQ-9</h3>
            <p>
              A simple questionnaire to screen, diagnose, and measure the
              severity of depression symptoms.
            </p>
          </div>
          <div onClick={() => setTestType("mdi")}className="card">
            <h3>MDI</h3>
            <p>
              The Major Depression Inventory helps you understand your emotional
              patterns and mood over time.
            </p>
          </div>
        </div>
      </section>
        </div>}
        {testType && !isFinished && <div className={`container fade-wrapper ${fade}`}>
            <h1>{testType.toUpperCase()} Questionnaire</h1>

            <Question
                question={questions[current]}
                options={scale}
                onAnswer={handleAnswer}
                selected={optionRef.current}
            />

            <div className="progress">
                <div
                className="bar"
                style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                ></div>
            </div>
            <p style ={{float: 'right'}}>{current + 1} of {questions.length}</p>
        </div>}
        {isFinished && <div className="container">
            <Result
            score={scoreRef.current}
            totalScore={totalScore}
            testType={testType}
            />
            <button className="cta-btn" onClick={restart}>Retake test</button>
            <button className="cta-btn" onClick={moveToArticle}>Read More</button>
        </div>}
    </div>
  );
}

export default Survey;
