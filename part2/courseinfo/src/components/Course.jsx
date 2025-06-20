const Course = ({course}) => {
  return (
    <div>
      <Header name={course.name}/>
      <Content parts={course.parts}/>
      <Total parts={course.parts} />
    </div>
  )
}

const Header = ({name}) => {
  return (
    <h1>{name}</h1>
  )
}

const Content = ({parts}) => {
  return (
    <>
      {parts.map((part, index) => (
        <Part key={index} part={part.name} exercises={part.exercises} />
      ))}
    </>
  )
}

const Part = ({part, exercises}) => (
  <p>
    {part} {exercises}
  </p>
)

const Total = ({parts}) => {
  const total = parts.reduce((acc, cur) => acc + cur.exercises, 0);
  return (
    <p>Number of exercises {total}</p>
  )
}

export default Course