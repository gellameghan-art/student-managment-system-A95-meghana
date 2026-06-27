type Student = {
  rollNo: string;
  name: string;
  marks: string;
};

type StudentTableProps = {
  students: Student[];
  deleteStudent: (index: number) => void;
};

function StudentTable({ students, deleteStudent }: StudentTableProps) {
  if (students.length === 0) {
    return <p>No student records available.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Roll No</th>
          <th>Name</th>
          <th>Marks</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td>{student.rollNo}</td>
            <td>{student.name}</td>
            <td>{student.marks}</td>
            <td>
              <button onClick={() => deleteStudent(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;