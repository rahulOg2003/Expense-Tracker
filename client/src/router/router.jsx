import {createBrowserRouter} from 'react-router-dom'
import Signup from '../pages/Signup'
import Login from '../pages/Login'
import AuthLayout from '../components/AuthLayout'
import Home from '../pages/Home'
import AppLayout from '../components/AppLayout'

const router = createBrowserRouter([
    { element:<AuthLayout/>,
        children:[
            {path:'/signup',element:<Signup/>},
            {path:'/login',element:<Login/>}
        ]
    },
    {
        path:'/' , element:<AppLayout/>,

        children:[
            {index:true , element:<Home/>}
        ]
    }
    
    

])
export default router
