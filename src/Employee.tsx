
function Employee(props:{msg:string,eno:number}) {
  return (
    <div>
      <b>This is Employee Component</b>
      <b>{props.msg}</b>
      <h1>The Employee number:{props.eno}</h1>
    </div>

  )
}

export default Employee