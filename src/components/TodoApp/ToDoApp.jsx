import React, { useState } from 'react'
import Task from './Task'

export default function ToDoApp() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "learn React" },
        { id: 2, title: "Practice Tailwind" }
    ])

    const [taskName, setTaskName] = useState("")


    function addTask() {
        if (!taskName.trim()) return

        const newTask = {
            id: crypto.randomUUID,
            title: taskName.trim()
        }

        setTasks((prevTasks) => [
            ...prevTasks, newTask
        ])

        setTaskName("")
    }


    function deleteTask(id) {
        setTasks((prevTasks) => prevTasks.filter(task => task.id !== id))
    }

    return (
        <div className="mx-auto max-w-xl p-6">
            <h1 className="mb-5 text-2xl font-bold">
                Todo List
            </h1>
            <div className="mb-5 flex gap-2">
                <input
                    value={taskName}
                    onChange={(event) => setTaskName(event.target.value)}
                    className="flex-1 rounded-lg border p-3"
                    placeholder="Enter a task"
                />
                <button
                    onClick={addTask}
                    className="rounded-lg bg-blue-600 px-4 text-white"
                >
                    Add
                </button>
            </div>
            <div className="space-y-3">
                {tasks.map((task) => (
                  <Task key={task.id} task={task} deleteTask={deleteTask} />
                ))}
            </div>
        </div>
    );
}
