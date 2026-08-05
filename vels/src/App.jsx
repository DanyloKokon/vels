import { BrowserRouter, Route, Routes } from 'react-router'

import './App.css'
import Home from './Pages/Home'
import Header from './Components/Header'
import SideBar from './Components/SideBar'
import Log from './Pages/Log'
import AddCourse from './Pages/AddCourse'
import SignUp from './Pages/SignUp'
import Account from './Pages/Account'



function App() {

  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <div style={{display: "flex", width: "100vw"}}>
          <SideBar></SideBar>
          <Routes>
            <Route path="/vels/" element={<Home />}>

            </Route>
            <Route path="/vels/account/signup-page" element={<SignUp />} />
            <Route path="/vels/account/login-page" element={<Log />} />
            <Route path="/vels/create-course" element={<AddCourse/>}/>
            <Route path="/vels/account" element={<Account/>}/>
          </Routes>
        </div>

      </BrowserRouter>
    </>
  )
}

export default App
