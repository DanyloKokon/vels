import { useSelector } from 'react-redux';
import { Link } from 'react-router';
 import { ToastContainer, toast } from 'react-toastify';
function SideBar() {


    const { isLoggined } = useSelector((state) => state.user)
      const notify = () => toast.warn("Firstly login!",{ position: "bottom-right", theme: 'dark', pauseOnHover: false,} );
    

  

    return (<div >
        <ul className='sideBar' style={{marginTop: 0}}>
        <Link className='btn' to='/Vels/'>Home</Link>
        {isLoggined? <Link className='btn' to='/Vels/create-course'>Create Course</Link> : <Link onClick={notify} className='btn' to='/Vels/account/login-page'>Create Course</Link>}
        {isLoggined? <Link className='btn' to='/Vels/account'>Account</Link> : <Link className='btn' to='/Vels/account/signup-page'>Sign-up</Link>}
        <ToastContainer  />
    </ul>
    {/* <form onSubmit={refresh}>
        <button type="submit">Refresh</button>
    </form> */}
    </div>);
}

export default SideBar;