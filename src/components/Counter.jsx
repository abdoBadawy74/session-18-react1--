import { useState } from "react";


function Counter() {
    // const [state,setState ] = useState(intialValue)
    const [count, setCount] = useState(0)


    // re-render

    function increase() {
        setCount(count + 1)
        console.log(count);
    }



    function increaseThree() {
        setCount(count => count + 1)//0+1
        setCount(count => count + 1)//1+1
        setCount(count => count + 1)//2+1
    }

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={increase}>
                Increase
            </button>
            <br />
            <button onClick={increaseThree}>
                Increase 3
            </button>
        </div>
    );
}
export default Counter;

// function Counter() {
//   let count = 0;
//   function increase() {
//     count++;
//     console.log(count);
//   }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={increase}>
//         Increase
//       </button>
//     </div>
//   );
// }
// export default Counter;
