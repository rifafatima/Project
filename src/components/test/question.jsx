export default function Question({ question, options, onAnswer, selected }) {
  return (
    <div className="question">
      <h2>{question}</h2>
      <div className="options">
        {options.map((opt, i) => (
          <button
            key={i}
            className={selected === opt.value ? "selected" : ""}
            onClick={() => onAnswer(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
