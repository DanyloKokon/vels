import { useDispatch } from "react-redux";
import { setLog } from "../redux/reducer";
import { useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../utils/supabase";

function Log() {
    const dispatch = useDispatch()
    
    const [emailUs, setUsEmail] = useState('')
    const [passwordUs, setUsPass] = useState('')
    const navigate = useNavigate()

    
        async function Login() {
            const {data, error} = await supabase.auth.signInWithPassword({
                email: emailUs,
                password: passwordUs
            })
            if(!error) {
                dispatch(setLog(true))
            }
        }
    
    


    const handleSubmit = (e) => {
        e.preventDefault()
        Login()
       
        navigate('/vels/account')
    }

  

    return (

        

        <div className="signup-container" style={{ minWidth: "1357px", width: "92vw" }}>
            <div className="signup-card">
                <h1>Login</h1>
                {/* {errorMsg && <div className="error-message">{errorMsg}</div>} */}
                <form onSubmit={handleSubmit} className="signup-form">
                    <input 
                        type="email" 
                        placeholder="E-mail" 
                        name="email" 
                        value={emailUs} 
                        onChange={(e) => setUsEmail(e.target.value)} 
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        name="password" 
                        value={passwordUs} 
                        onChange={(e) => setUsPass(e.target.value)} 
                        required
                    />
                    <button 
                        type="submit" 
                        className="signup-submit-btn"
                        disabled={status === 'loading'}
                    >
                        {status === 'loading' ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p className="signin-link">
                    Don't have an account? <a href="/vels/account/signup-page">Sign Up Here</a>
                </p>
            </div>
        </div>
    );
}

export default Log;