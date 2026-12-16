import FormField from '../components/FormField'
import {useState} from 'react'
import {validateSignup} from '../utils/validateSignup'

function Signup() {
    
    const[form,setForm]=useState({
        name: "",
        email:"",
        password:"",
        confirmPassword:""
    })
    const[errors,setError] = useState({})

    function handleChange(e) {
        
        setForm({...form,[e.target.name]:e.target.value})

        
    }
    function handleSubmit(e) {
        e.preventDefault()
        const results = validateSignup(form)
        setError(results)
        


        
    }
    return <div>
        
        <h1>SignUp</h1>
        <p>Sign up to continue</p>
        <form onSubmit={handleSubmit} noValidate>
        <FormField field ={"Name"} type={"text"} value={form.name} name={'name'} onInput={handleChange} error={errors.name}/>
        <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
        <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>
        <FormField field ={"Confirm Password"} type={"password"} value={form.confirmPassword} name={'confirmPassword'} onInput={handleChange} error={errors.confirmPassword}/>
        <button type='submit'>Signup</button>
        </form>
       



        </div>
    
}

export default Signup