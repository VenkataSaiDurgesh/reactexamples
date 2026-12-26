

function Book(props:{bno:number,bname:string,bprice:number}) {
  return (
    <div>
      <h1>Book Details:</h1>
      <h1>The bno is :{props.bno}</h1>
      <h1>The bname is :{props.bname}</h1>
      <h1>The Book Price is :{props.bprice}</h1>
    </div>
  )
}

export default Book