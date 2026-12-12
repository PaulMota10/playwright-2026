import type {UserValidator} from "./user-validator.type.js"
import {adminUser, viewerUser} from "./test-users.js"

const validateUser: UserValidator = (user)  => {
    if(!user.isActive) return false
    if(!user.username.includes("@")) return false
    if(user.password.length < 8) return false

    return true
}

console.log("Admin", validateUser(adminUser))
console.log("viewer", validateUser(viewerUser))