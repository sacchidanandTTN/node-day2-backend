let students = [
  { id: 1, name: "Rahul", branch: "CSE" },
  { id: 2, name: "Amit", branch: "IT" },
  { id: 3, name: "Neha", branch: "ECE" },
  { id: 4, name: "Riya", branch: "CSE" }
];

export const getAllStudent = (req,res)=>{
    res.json(students);
}


export const deleteStudent = (req,res)=>{
    const id = parseInt(req.params.id);
    students = students.filter(stud => stud.id !== id);
    res.json({message:"Student deleted"})
}

