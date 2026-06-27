import { useState } from 'react';
import './App.css';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

type Student = {
  rollNo: string;
  name: string;
  marks: string;
};

function App() {
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [students, setStudents] = useState<Student[]>([]);

  const addStudent = () => {
    if (!rollNo || !name || !marks) {
      alert('Please fill all fields!');
      return;
    }

    const newStudent: Student = {
      rollNo,
      name,
      marks,
    };

    setStudents([...students, newStudent]);

    setRollNo('');
    setName('');
    setMarks('');
  };

  const deleteStudent = (index: number) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>

      <StudentForm
        rollNo={rollNo}
        name={name}
        marks={marks}
        setRollNo={setRollNo}
        setName={setName}
        setMarks={setMarks}
        addStudent={addStudent}
      />

      <StudentTable students={students} deleteStudent={deleteStudent} />
    </div>
  );
}

export default App;
