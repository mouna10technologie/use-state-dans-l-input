import { useState } from "react";

import "./Paragraphe.css";
function Paragraphe() {
  const [text, setText] = useState("");
  const [length, setLength] = useState(0);
  const phrase = () => {
    setLength(text.length);
  };
  return (
    <>
      <div>
        <label htmlFor="phrase">Entrer la phrase:</label>
        <input
          value={text}
          id="phrase"
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={phrase}>Entrer</button>
        <h1>le nombre de lettre ecrit est : {length}</h1>
      </div>
    </>
  );
}
export default Paragraphe;
