// rendering lists , map(), fiter, keys
import ProductCard from './components/ProductCard';


// export default function App() {
//   const names = ["Ahmed", "Ali", "Sara", "Abdo"];



//   return (

//     <div>
//       {
//         names.map((name) => (
//           <h2>{name}</h2>
//         ))
//       }
//     </div>
//   )
// }


import React from 'react'
import StudentList from './components/StudentList';

export default function App() {

  const products = [
    { id: 1, name: "Mouse", price: 500 },
    { id: 2, name: "Keyboard", price: 1500 },
    { id: 3, name: "Headset", price: 800 },
    { id: 4, name: "Monitor", price: 6000 },
  ];



  return (
    <>
      <div className='flex gap-3'>
        {
          // cheapedProducts.map((pro) => (
          //   <ProductCard key={pro.id} name={pro.name} price={pro.price} />
          // ))

          products.filter((product) => product.price < 1000).map((product) => (
            <ProductCard key={product.id} name={product.name} price={product.price} />
          ))
        }
      </div>

      <hr />

      {/* <StudentList/> */}
    </>
  )
}






