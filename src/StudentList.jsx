import React from "react";

const StudentList = ({ students, deleteStudent }) => {
  return (
    <div>
      <h2>Students List</h2>
      {students.map((student) => (
        <div>
          <li key={student.id}>
            {student.name} - {student.marks}
          </li>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
