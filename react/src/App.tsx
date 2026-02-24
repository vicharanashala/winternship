import { useState, useEffect } from "react";

type Student = {
  id: number;
  name: string;
};

const App = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState<string>("");

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState<string>("");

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
    if (!name.trim()) return;

    const newStudent = {
      id: Date.now(),
      name,
    };

    // a=[1, 2, 3]
    //[...a, 4]=> [1,2,3,4]
    setStudents((prev) => [...prev, newStudent]);
    setName("");
  };

  const deleteStudent = (id: number) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  /*

  a= [ 1, 2, 3, 4, 5]

a.filter((u)=> u>3)
[4,5]

  */
  const startEdit = (student: Student) => {
    setEditId(student.id);
    setEditName(student.name);
  };

  const saveEdit = () => {
    if (!editName.trim()) return;

    setStudents((prev) =>
      prev.map((student) =>
        student.id === editId ? { ...student, name: editName } : student,
      ),
    );
    setEditId(null);
    setEditName("");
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
          <li key={student.id}>
            {editId === student.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button onClick={saveEdit}>Save</button>
              </>
            ) : (
              <>
                <span>{student.name}</span>
                <button onClick={() => startEdit(student)}> Edit</button>
              </>
            )}

            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
          // fun()
        ))}
      </ul>
    </div>
  );
};

export default App;
//https://jsonplaceholder.typicode.com/users
/*

*/
