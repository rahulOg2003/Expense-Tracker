import FormField from '../components/FormField'
import {useState} from 'react'

function Signup() {
    const[form,setForm]=useState({
        name: "",
        email:"",
        password:"",
        confirmPassword:""
    })
    function handleChange(e) {
        
        setForm({...form,[e.target.name]:e.target.value})

        
    }
    return <div>
        
        <h1>SignUp</h1>
        <p>Sign up to continue</p>
        <form>
        <FormField field ={"Name"} type={"text"} value={form.name} name={'name'} onInput={handleChange} error={""}/>
        <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={""}/>
        <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={""}/>
        <FormField field ={"Confirm Password"} type={"password"} value={form.confirmPassword} name={'confirmPassword'} onInput={handleChange} error={""}/>
        <button type='submit'>Signup</button>
        </form>
       



        </div>
    
}

export default Signup