// // rendering lists , map(), fiter, keys
// import { useState } from 'react';
// import ProductCard from './components/ProductCard';

// export default function App() {

//   const [search, setSearch] = useState("")
//   // m => mouse , moniter
//   // mo => mouse, moniter
//   // mou => mouse

//   const products = [
//     { id: 1, name: "Mouse", price: 500 }, //mouse
//     { id: 2, name: "Keyboard", price: 1500 },
//     { id: 3, name: "Headset", price: 800 },
//     { id: 4, name: "Monitor", price: 6000 },
//   ];

//   const filteredProducts = products.filter((product) =>
//     product.name.toLowerCase().includes(search.toLowerCase()))



//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="mb-6 text-3xl font-bold">
//         Our Products
//       </h1>
//       <input
//         type="text"
//         value={search}
//         onChange={(event) => setSearch(event.target.value)}
//         placeholder="Search products..."
//         className="mb-6 w-full rounded-lg border bg-white p-3"
//       />
//       <div className="flex gap-4 ">
//         {
//           filteredProducts.length > 0 ?
//             filteredProducts.map((product) => (
//               <ProductCard
//                 key={product.id}
//                 name={product.name}
//                 price={product.price}
//               />
//             ))
//             :
//             filteredProducts.length === 0 && <p className='text-gray-500 text-center'>No Products Found</p>
//         }


//       </div>
//     </div>
//   );
// }


import React from 'react'
import ToDoApp from './components/ToDoApp'

export default function App() {
  return (
    <div>
      <ToDoApp />
    </div>
  )
}







