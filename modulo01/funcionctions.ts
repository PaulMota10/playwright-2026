const VALID_USER = "admin"
const VALID_PASS = "Test123!"

function login(username: string, password: string): boolean{
    if(username === VALID_USER && password === VALID_PASS){
        console.log(`Login successful for user: ${username}`)
        return true
    }else{
        console.log(`Login failed for user: ${username}`)
        return false
    }
}

function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password === VALID_PASS

    console.log(isSuccess ? `Ternary login Successful: ${username}` : `Ternary login Failed: ${username}`) // ? usa para marcar el final de la condición y separar lo que se evalúa como verdadero de lo que se evalúa como falso
    return isSuccess
}

function loginEarlyReturn(username: string, password: string): boolean{
    if(username !== VALID_USER || password !== VALID_PASS){
        console.log(`Login failed for user: ${username}`)
        return false;
    }
    console.log(`Login successful for user: ${username}`)
    return true
}

function loginGuardClause(username: string, password: string): boolean{
    if(username !== VALID_USER){
        console.log(`Invalid username`)
        return false
    }

    if(password !== VALID_PASS){
        console.log(`Invalid password`)
        return false
    }

    console.log(`Login Guard successful for user: ${username}`)
    return true
}

const loginDemo = login("admin","Test123!")
const loginTernaryDemo = loginTernary("guest","wrong")
const loginEarlyReturnDemo = loginEarlyReturn("admin","wrong!")
const loginDemoGuard = loginEarlyReturn("guest","Test123!!")

console.log(`Result from login: ${loginDemo}`)
console.log(`Result from login Ternary: ${loginTernaryDemo}`)
console.log(`Result from login Earlt Return: ${loginEarlyReturnDemo}`)
console.log(`Result from login Guard Clause: ${loginDemoGuard}`)