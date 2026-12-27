import { useState } from "react"



// // props is readonly => 
// export default function ProductCard({ image, title, price = 150, isActive = true }) {
//     price = price + price * 0.14
//     title = title + "1"

//     console.log(price)
//     return (
//         <div className="card flex w-1/3 flex-col items-center  rounded-2xl overflow-hidden gap-4 pb-2 shadow">
//             <img src={image} alt={title} />
//             <h2>{title}</h2>
//             <p>price: {price}</p>
//             <button>Buy now </button>
//         </div>
//     )
// }



export default function ProductCard({ name, price, key }) {

    console.log(key)

    const [quantity, setQunatity] = useState(1)
    return (
        <div className="card flex w-1/3 flex-col items-center  rounded-2xl overflow-hidden gap-4 pb-2 shadow">
            <h2>{name}</h2>
            <p>Price: {price} EGP</p>
            <p>Qunatity: {quantity}</p>
            <button
                onClick={() => setQunatity(q => q + 1)}
            >+</button>

            <p>Total: {price * quantity} EGP</p>
        </div>
    )
}
