interface productprops{
    pno:number , pname:string;
}
function Product(prop:productprops) {
  return (
    <div>
      <h1>Product Details:</h1>
      <b>product Number is: {prop.pno}</b>
      <b>Product Name is: {prop.pname}</b>
    </div>
  )
}

export default Product