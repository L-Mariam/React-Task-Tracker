import PropTypes from 'prop-types'
import Button from './Button'
import { useLocation } from 'react-router-dom'

const Header = ({ title, showAddTask, showAdd }) => {

  const location = useLocation()

  return (
    <header className='header'>
      <h1> {title} </h1>
     {location.pathname === '/' && ( 
      <Button 
      color={showAdd ? 'black' : 'green'} 
      text={showAdd ? 'Close' : 'Add'}
      onClick = {showAddTask} /> 
      )}
    </header>
  )
}

Header.defaultProps = {
      title: 'Task Tracker',
}

Header.propTypes = {
      title: PropTypes.string.isRequired,
}

// CSS in JS. 
// <h1 style={headingStyle}> {title} </h1>
// const headingStyle = {
//       color: 'blue', 
//       backgroundColor : 'green'
// }

export default Header
