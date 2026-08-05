import { useSelector } from 'react-redux'
import { CiUser } from "react-icons/ci";
import { Link } from 'react-router';


function Header() {
    const { isLoggined, user } = useSelector((state) => state.user)

        

    return ( <header className='header-bar'>
        
        {isLoggined ?  <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "10px"}}> 
            
            <p>Hi, {user.username}!</p>

            <CiUser/>
        </div> : <Link className='signup-submit-btn' to='/login-page'>Login</Link>}
    </header> );
}

export default Header;