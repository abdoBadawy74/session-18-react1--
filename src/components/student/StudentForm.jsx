// import { useState } from "react";
// function StudentForm() {
//     const [formData, setFormData] = useState({
//         name: "",
//         course: "",
//         bio: "",
//     });

//     const [errors, setErrors] = useState({})
//     function handleChange(event) {
//         const { name, value } = event.target;
//         setFormData((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     }



//     function validateForm() {
//         const errors = {}
//         if (!formData.name.trim()) {
//             errors.name = "Name is Required"

//         }

//         if (!formData.course) {
//             errors.course = "Course is Required"
//         }
//         if (!formData.bio) {
//             errors.bio = "Bio is Required"
//         }

//         return errors
//     }


//     function handleSubmit(event) {
//         event.preventDefault();

//         const validationErrors = validateForm();
//         setErrors(validationErrors)

//         console.log(validationErrors)


//         if (Object.keys(validationErrors).length > 0) {
//             return
//         }
//         console.log(formData);
//     }


//     return (
//         <form onSubmit={handleSubmit}
//             className="flex flex-col gap-3 p-2"
//         >
//             <input
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Student Name"
//                 className="border p-2 rounded-lg"
//             />

//             {
//                 errors.name && (
//                     <p className="text-red-600">
//                         {errors.name}
//                     </p>
//                 )
//             }
//             <select
//                 name="course"
//                 value={formData.course}
//                 onChange={handleChange}
//                 className="border p-2 rounded-lg"
//             >
//                 <option value="">Select Course</option>
//                 <option value="HTML">HTML</option>
//                 <option value="CSS">CSS</option>
//                 <option value="JavaScript">JavaScript</option>
//                 <option value="React">React</option>
//             </select>

//             {
//                 errors.course && (
//                     <p className="text-red-600">
//                         {errors.course}
//                     </p>
//                 )
//             }
//             <textarea
//                 name="bio"
//                 value={formData.bio}
//                 onChange={handleChange}
//                 placeholder="Write a short bio"
//                 className="border p-2 rounded-lg"
//             />

//             {
//                 errors.bio && (
//                     <p className="text-red-600">
//                         {errors.bio}
//                     </p>
//                 )
//             }

//             <button type="submit"
//                 className="bg-blue-600 text-white rounded-lg p-2"
//             >
//                 Save
//             </button>
//         </form>
//     );
// }
// export default StudentForm;


// ======================================



// import { useState } from "react";
// export default function StudentForm() {
//   const [name, setName] = useState("");
//   const [error, setError] = useState("");

//   function handleSubmit(event) {
//     event.preventDefault();
//     if (name.trim() === "") {
//       setError("Name is required");
//       return;
//     }
//     if (name.trim().length < 3) {
//       setError("Name must be at least 3 characters");
//       return;
//     }
//     setError("");
//     console.log("Student saved:", name);
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         value={name}
//         onChange={(event) => setName(event.target.value)}
//         placeholder="Student Name"
//       />
//       {error && (
//         <p className="text-red-600">
//           {error}
//         </p>
//       )}
//       <button type="submit">
//         Save
//       </button>
//     </form>
//   );
// }


// ===========================

function StudentForm({ name, setName }) {
    return (
        <div className="flex flex-col gap-3 p-2">
            <h2>Student Form</h2>
            <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter student name"
                className="border p-2 rounded-lg"
            />
        </div>
    );
}
export default StudentForm;
