import { useState } from "react"

export default function Student() {
    const [name, setName] = useState("Ahmed")
    const [age, setAge] = useState(22)
    return (
        <div>
            <h2>{name}</h2>
            <p>AGE : {age}</p>

            <button className="btn border bg-blue-500 p-1 rounded-xl text-white"

                onClick={() => setAge(age + 1)}

            >
                birthday
            </button>
        </div>
    )
}
