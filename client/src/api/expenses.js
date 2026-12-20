export function addExpense(data) {
    
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        const currentdata = localStorage.getItem("currentUser")
        const currentUser = JSON.parse(currentdata)
        const saved = localStorage.getItem("expenses")
        const save = saved?JSON.parse(saved):[]
        const expense = {
            id:crypto.randomUUID(),
            userId:currentUser.id,
            title:data.title,
            amount:Number(data.amount),
            date:data.date,
            note:data.note,
            category:data.category
        } 
        save.push(expense)

        localStorage.setItem('expenses',JSON.stringify(save))
        resolve(expense)


        },1000)
    })
    
}

export function getExpenses() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const saved = localStorage.getItem('expenses')
            const all = saved ? JSON.parse(saved) : []
            const currentUser = JSON.parse(localStorage.getItem('currentUser'))

            const mine = all.filter((item) => item.userId === currentUser.id)
            mine.sort((a, b) => b.date.localeCompare(a.date))

            resolve(mine)
        }, 1000)
    })
}