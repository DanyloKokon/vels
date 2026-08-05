import { useSelector } from 'react-redux'
import { CiUser } from 'react-icons/ci'
import { GiHamburgerMenu } from 'react-icons/gi'
import { IoMdClose } from 'react-icons/io'

function Header({ isMenuOpen, toggleMenu }) {
  const { isLoggined, user } = useSelector((state) => state.user)

  return (
    <header className='header-bar'>
      <button type='button' className='mobile-menu-toggle' onClick={toggleMenu} aria-label='Toggle menu'>
        {isMenuOpen ? <IoMdClose /> : <GiHamburgerMenu />}
      </button>

      {isLoggined ? (
        <div className='header-user'>
          <p>Hi, {user.username}!</p>
          <CiUser />
        </div>
      ) : null}
    </header>
  )
}

export default Header
