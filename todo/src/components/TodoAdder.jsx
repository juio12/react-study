import { useState } from "react";

function TodoAdder({ addTodo }) {
  const [text, setText] = useState("");

  function handleAdd() {
    addTodo(text);
    setText("");
  }

  return (
    <div className="input-box">
      <input
        type="text"
        placeholder="할 일을 입력하세요."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleAdd}>추가</button>
    </div>
  );
}

export default TodoAdder;