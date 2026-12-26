// import React from 'react'

// function FormSubmit() {
//     //declare two variables sno,sname
//     //declare boolean variable variable result.
//     //write a function get()
//   return (
//     <div>
//       <form>onSubmit={}
//         //two text fields for sno and sname
//         //submit button
//         {
//             result &&{sno} {sname}
//         }


//       </form>
//     </div>
//   )
// }

// export default FormSubmit



import { useState, type FormEvent } from "react";

function FormSubmit() {
  const [sno, setSno] = useState<number>(0);
  const [sname, setSname] = useState<string>("");
  const [result1, setResult1] = useState<boolean>(false);

  function get(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult1(true);
  }

  return (
    <div>
      <form onSubmit={get}>
        Enter Student Number:
        <input
          type="number"
          value={sno}
          onChange={(e) =>
            setSno(e.target.value === "" ? 0 : parseInt(e.target.value, 10))
          }
        />
        <br />
        Enter Student Name:
        <input
          type="text"
          value={sname}
          onChange={(e) => setSname(e.target.value)}
        />
        <br />
        <button type="submit">Submit</button>
        {result1 && (
          <b>
            The Student Number is: {sno} and Student Name is: {sname}
          </b>
        )}
      </form>
    </div>
  );
}

export default FormSubmit;