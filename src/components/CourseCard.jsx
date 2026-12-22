
// export default function CourseCard(props) {
//     console.log(props)
//   return (
//     <div className="card">
//         <h2>{props.name}</h2>
//         <p>Price : {props.price} EGP</p>
//     </div>
//   )
// }



export default function CourseCard({name , price}) {

  return (
    <div className="card">
        <h2>{name}</h2>
        <p>Price : {price} EGP</p>
    </div>
  )
}