export function signup(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const saved = localStorage.getItem("users")
            const save = saved?JSON.parse(saved):[]
            if(save.some((user)=> user.email===data.email.trim().toLowerCase())){
                 reject(new Error("This email is already registered"))
            }else{
                const user = {id:crypto.randomUUID(),
                    name:data.name,
                    email:data.email.trim().toLowerCase(),
                    password:data.password
                }
                save.push(user)
                localStorage.setItem('users',JSON.stringify(save))
                resolve('SignedIn')
            }
        }, 1000)
    })
    
}

export function login(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const saved = localStorage.getItem("users")
            const users = saved ? JSON.parse(saved) : []

            const found = users.find(
                (user) =>
                    user.email === data.email.trim().toLowerCase() &&
                    user.password === data.password
            )

            if (!found) {
                reject(new Error("Invalid email or password"))
            } else {
                resolve({ id: found.id, name: found.name, email: found.email })
            }
        }, 1000)
    })
}