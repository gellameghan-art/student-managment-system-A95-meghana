type StudentFormProps = {
  rollNo: string;
  name: string;
  marks: string;
  setRollNo: React.Dispatch<React.SetStateAction<string>>;
  setName: React.Dispatch<React.SetStateAction<string>>;
  setMarks: React.Dispatch<React.SetStateAction<string>>;
  addStudent: () => void;
};

function StudentForm({
  rollNo,
  name,
  marks,
  setRollNo,
  setName,
  setMarks,
  addStudent,
}: StudentFormProps) {
  return (
    <div className="form">
      <input
        type="text"
        placeholder="Roll Number"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>
    </div>
  );
}

export default StudentForm;
