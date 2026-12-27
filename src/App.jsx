// import StudentForm from "./components/student/StudentForm";


// export default function App() {
//   return (
//     <div>
//       <StudentForm />

//     </div>
//   )
// }


import { useState } from "react";
import StudentForm from "./components/student/StudentForm";
import StudentCard from "./components/student/StudentCard";
function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <StudentForm
        name={name}
        setName={setName}
      />
      <StudentCard name={name} />
    </div>
  );
}
export default App;








