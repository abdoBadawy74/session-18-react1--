import React from 'react'

export default function Task({ task, deleteTask }) {

    console.log(task)
    return (
        <div
            key={task.id}
            className="flex items-center justify-between rounded-lg bg-white p-4 shadow"
        >
            <span>{task.title}</span>

            <button
                onClick={() => deleteTask(task.id)}
                className="rounded bg-red-500 px-3 py-1 text-white"
            >
                Delete
            </button>
        </div>
    )
}
