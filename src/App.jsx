// import './App.css'
// import CourseCard from './components/CourseCard'
// import ProductCard from './components/ProductCard';

import Header from "./components/Header";
import Counter from "./components/Counter"

// import backgroundImage from "./assets/images/background.png"
// import Counter from './components/Counter';
// import Student from './components/Student';
// import { useState } from 'react';



// function App() {

//   const [name, setName] = useState("")



//   // function handelClick(name) {
//   //   console.log(`Clicked by ${name}`)
//   // }

//   return (
//     <div className='p-5'>
//       {/*  props */}
//       {/* <CourseCard name="JavaScript" price={300} />
//       <CourseCard name="CSS" price={250} />
//       <CourseCard name="HTML" price={200} /> */}

//       {/* <ProductCard image={backgroundImage} title={"test product"} price={250} isActive/> 
//       <ProductCard image={backgroundImage} title={"test product"} />  */}
//       {/* <Counter /> */}

//       {/* <Student /> */}

//       {/* onChange , onSubmit,  */}
//       {/* <button onClick={() => handelClick("ABdo")}>
//         Click me
//       </button> */}


//       {/* <div>
//         <input className='border rounded-xl p-2' type="text" value={name}
//           onChange={(e) => {
//             console.log(e)
//             setName(e.target.value)
//           }}
//           placeholder='Enter your Name '

//         />
//         <p>Hello Mr/Mrs :  {name}</p>
//       </div> */}

//       <ProductCard name={"Laptop"} price={25000} />
//       <ProductCard name={"mouse"} price={500} />

//     </div>

//   )
// }

// export default App

// ------------------------------------------------------------
import "./App.css"
export default function App() {
  return (
    <main>
      <Header />

      <section className="dashboard">
        <Counter title={"students"} intialValue={20} />
        <Counter title={"Courses"} intialValue={5} />
        <Counter title={"Projects"} intialValue={0} />
      </section>
    </main>
  )
}





