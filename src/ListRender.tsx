function ListRender() {
  const marks: number[] = [10, 20, 30, 40, 50];

  return (
    <div>
      <ul>
        {marks.map((mark) => (
          <li key={mark}>{mark}</li>
        ))} 
      </ul>
    </div>
  );
}

export default ListRender;
