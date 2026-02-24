import { useState, useEffect } from "react";

type Student = {
  id: number;
  name: string;
};

const App = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState<string>("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) =>
        setStudents(
          data.map((user: any) => ({
            id: user.id,
            name: user.name,
          })),
        ),
      );
  }, []);

  const addStudent = () => {
    if (!name) return;

    const newStudent = {
      id: Date.now(),
      name,
    };

    // a=[1, 2, 3]
    //[...a, 4]=> [1,2,3,4]
    setStudents((prev) => [...prev, newStudent]);
    setName("");
  };

  return (
    <div>
      <h3>Student Manager App</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />
      <button onClick={addStudent}>Add Student</button>
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
//https://jsonplaceholder.typicode.com/users
/*

*/
