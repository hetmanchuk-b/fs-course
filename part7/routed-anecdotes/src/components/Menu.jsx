import {Link} from "react-router-dom";

const Menu = () => {
  const style = {
    paddingRight: 5
  }
  return (
    <div>
      <Link to='/' style={style}>anecdotes</Link>
      <Link to='/create' style={style}>create new</Link>
      <Link to='/about' style={style}>about</Link>
      <hr/>
    </div>
  )
}

export default Menu