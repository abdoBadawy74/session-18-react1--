import { useState } from "react"

export default function Notification() {
    const [show, setShow] = useState(false);
    return (
        <div className="p-6">
            <button onClick={() => setShow(!show)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                {show ? "Hide Notifiaction" : "Show Notification"}
            </button>

            {
                show && (
                    <div className="mt-4 bg-green-100 text-green-700 p-4 rounded-lg">
                        Your Changes have been saved Successfully !
                    </div>
                )
            }
        </div>
    )
}
