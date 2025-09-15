export interface ILogin {
    email: string
    password: string
}

export const inizializeLogin: ILogin = {
    email: "",
    password: ""
}

export interface IUser {
    id: number
    name: string
    email: string
    email_verified_at: Date
}

export interface IAuth {
    token: string
    user: IUser
}