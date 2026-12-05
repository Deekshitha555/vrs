import { Fragment } from "react";

export function TextGenerateEffect({ words, className = "" }) {
  const wordList = words.split(" ");

  return (
    <span className={`text-generate-effect ${className}`.trim()}>
      {wordList.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className="text-generate-word"
            style={{ "--word-delay": `${index * 45}ms` }}
          >
            {word}
          </span>
          {index < wordList.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
