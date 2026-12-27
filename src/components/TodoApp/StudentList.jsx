
export default function StudentList() {
    const students = [
        { id: 1, name: "Ahmed" },
        { id: 2, name: "Sara" },
        { id: 3, name: "Ali" },
        { id: 4, name: "Ali" },
    ];

    return (
        <ul>
            {students.map((student, index) => (
                <li key={index}>
                    {student.name}
                </li>
            ))}
        </ul>

    )
}
