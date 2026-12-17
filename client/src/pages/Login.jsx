import FormField from '../components/FormField'
import {Link} from 'react-router-dom'
import {useState} from 'react'
import {validateLogin} from '../utils/validateLogin'



function Login() {
    const [form,setForm] = useState({
        email:"",
        password:""
    })
    const[errors,setError] = useState({})

    function handleChange(e) {
       setForm({...form,[e.target.name]:e.target.value})
        
    }

    function handleSubmit(e) {
        e.preventDefault()
        const results = validateLogin(form)
        setError(results)
        
    }

    return(
        <form
            onSubmit={handleSubmit}
            noValidate
            className="flex min-h-screen items-center justify-center bg-teal-100 px-4 py-10"
        >
            <div className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg sm:p-8">

                <h1 className="text-center text-3xl font-bold text-slate-900">Log in</h1>

                <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
                <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>

                <button
                    type='submit'
                    className="w-full cursor-pointer rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                    Log in
                </button>

                <Link
                    to='/signup'
                    className="block text-center text-sm font-medium text-teal-700 hover:text-teal-800 hover:underline"
                >
                    New here? Create an account
                </Link>

            </div>
        </form>
        
    )
    
}

export default Login