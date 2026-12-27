import React, { useState } from 'react'

export default function StudentForm() {
    // const [name, setName] = useState("");
    // const [email, setEmail] = useState("");
    // const [course, setCourse] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: ''
    })

    function handleSumbit(event) {
        event.preventDefault();

        console.log(formData)
    }

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
            // email : "ahmed@example.com"
        }))
    }

    return (
        <form className=' flex gap-2 flex-col p-4' onSubmit={handleSumbit}>
            <label>Student Name</label>
            <input
                type="text"
                value={formData.name}
                name='name'
                onChange={handleChange}
                placeholder="Enter student name"
                className='border p-2 rounded-lg'
            />
            <input
                type="email"
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter student Email"
                className='border p-2 rounded-lg'
            />
            <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Enter student course"
                className='border p-2 rounded-lg'
            />
            <button type="submit" className='border p-2 rounded-lg bg-blue-500 text-white'>
                Save
            </button>
        </form>

    )
}
