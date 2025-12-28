import React, { useState } from "react";

const StudentForm = ({ addStudent }) => {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    addStudent({
      id: Date.now(),
      name,
      marks,
    });
    setName("");
    setMarks("");
  }
  return (
    <div>
      <h2>Student Form</h2>
      <input
        type="text"
        placeholder="Enter the name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border rounded-md p-4"
      />
      <input
        type="text"
        placeholder="Enter the Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default StudentForm;
