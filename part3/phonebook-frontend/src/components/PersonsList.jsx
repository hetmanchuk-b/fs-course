const PersonsList = ({persons, onRemove}) => {
  return (
    <>
      {persons.map((person) => (
        <PersonLine
          key={person.id}
          name={person.name}
          number={person.number}
          onRemove={onRemove}
          id={person.id}
        />
      ))}
    </>
  );
};

const PersonLine = ({name, number, onRemove, id}) => {
  return (
    <div>
      {name} {number}
      <button onClick={() => onRemove(id)}>delete</button>
    </div>
  )
}

export default PersonsList;