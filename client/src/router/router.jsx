import {createBrowserRouter} from 'react-router-dom'
import Signup from '../pages/Signup'
import Login from '../pages/Login'
import AuthLayout from '../components/AuthLayout'

const router = createBrowserRouter([
    { element:<AuthLayout/>,
        children:[
            {path:'/signup',element:<Signup/>},
            {path:'/login',element:<Login/>}
        ]
    }
    

])
export default router
