import {createBrowserRouter} from 'react-router-dom'
import {lazy} from 'react'
import Signup from '../pages/Signup'
import Login from '../pages/Login'
import AuthLayout from '../components/AuthLayout'
import Home from '../pages/Home'
import AppLayout from '../components/AppLayout'
import ErrorPage from '../pages/ErrorPage'


const AddExpense = lazy( ()=> import('../pages/AddExpense'))
const EditExpense=lazy(()=>import('../pages/EditExpense'))


const router = createBrowserRouter([
    { element:<AuthLayout/>,errorElement:<ErrorPage/>,
        children:[
            {path:'/signup',element:<Signup/>},
            {path:'/login',element:<Login/>},
            

        ]
    },
    {
        path:'/' , element:<AppLayout/>,errorElement:<ErrorPage/>,

        children:[
            {index:true , element:<Home/>},
            {path:'addexpense' , element:<AddExpense/>},
            {path:'edit/:id', element:<EditExpense/>},
            
        ]
    }
    
    

])
export default router
