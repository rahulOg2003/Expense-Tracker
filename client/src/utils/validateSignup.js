export function validateSignup(form) {
    const errors={}
    const emailPattern = /^\S+@\S+\.\S+$/
    if(form.name.trim()===''){
        
        errors.name = "Name is required"
        
    }
    if(form.email.trim()===''){
        errors.email = "Email is required"
    }else if (!emailPattern.test(form.email)) {
        errors.email = 'Enter a valid email'
    }

    if(form.password.length<8){
        errors.password = 'Password must be atleast 8 characters'


    }
    if(form.confirmPassword.trim()===''){
        errors.confirmPassword = 'Please confirm your password'
    }else if(form.password!==form.confirmPassword){
        errors.confirmPassword = 'Passwords do not match'
    }

    return errors
    
    
}