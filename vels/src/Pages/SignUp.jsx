
import { useState} from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../utils/supabase";

function SignUp() {

    
    const [emailUs, setUsEmail] = useState('')
    const [passwordUs, setUsPass] = useState('')
    const navigate = useNavigate()

    
        async function SignUp() {
            const {data, error} = await supabase.auth.signUp({
                email: emailUs,
                password: passwordUs
            })
        }
      
    


    const handleSubmit = (e) => {
        e.preventDefault()
        SignUp()
       
        navigate('/vels/account/login-page')
    }

  

    return (

        // <div style={{ minWidth: "1357px", width: "92vw" }}><form onSubmit={handleSubmit} type="submit">
        //     <input type="text" placeholder="Email" value={emailUs} onChange={(e) => { setUsEmail(e.currentTarget.value) }} />
        //      <input type="password" placeholder="Passoword" value={passwordUs} onChange={(e) => { setUsPass(e.currentTarget.value) }} />
        //     <button >Submit</button>
        // </form></div>

        <div className="signup-container" style={{ minWidth: "1357px", width: "92vw" }}>
            <div className="signup-card">
                <h1>Sign Up</h1>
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
                        {status === 'loading' ? 'Registering...' : 'Register'}
                    </button>
                </form>
                <p className="signin-link">
                     Do have an account? <a href="/vels/account/login-page">Login Here</a>
                </p>
            </div>
        </div>
    );
}





export default SignUp;