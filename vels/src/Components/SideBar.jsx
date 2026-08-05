import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import { ToastContainer, toast } from 'react-toastify'

function SideBar({ isOpen, onClose }) {
  const { isLoggined } = useSelector((state) => state.user)
  const notify = () => toast.warn('Firstly login!', { position: 'bottom-right', theme: 'dark', pauseOnHover: false })

  return (
    <div>
      <ul className={`sideBar ${isOpen ? 'open' : ''}`} style={{ marginTop: 0 }}>
        <Link className='btn' to='/' onClick={onClose}>Home</Link>
        {isLoggined ? (
          <Link className='btn' to='/create-course' onClick={onClose}>Add Post</Link>
        ) : (
          <Link className='btn' to='/account/login-page' onClick={() => { notify(); onClose() }}>Create Course</Link>
        )}
        {isLoggined ? (
          <Link className='btn' to='/account' onClick={onClose}>Account</Link>
        ) : (
          <Link className='btn' to='/account/signup-page' onClick={onClose}>Sign-up</Link>
        )}
        <ToastContainer />
      </ul>
    </div>
  )
}

export default SideBar
