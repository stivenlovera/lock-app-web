export interface CardProp {
    name: string
    quantity: number
    route: string
}

export interface ListCardInfoProp {
    user: CardProp
    locker: CardProp
    movement: CardProp
}

export const initialStateCardProp: CardProp = {
    name: "",
    quantity: 0,
    route: ""
}

export const initialStateListCardInfo: ListCardInfoProp = {
    user: {
        name: 'Departamentos',
        quantity: 0,
        route: '/departament'
    },
    locker: {
        name: 'Lockers',
        quantity: 0,
        route: '/locker'
    },
    movement: {
        name: 'Movimientos',
        quantity: 0,
        route: '/movement'
    },
}

export interface CardInfoProp {
    users: IUser[]
    lockers: ILocker[]
    movements: IMovement[]
}

export const initialStateCardInfo: CardInfoProp = {
    users: [],
    lockers: [],
    movements: []
}

export interface IUser {
    user_id: number
    client_id: number
    name: string
    state: number
    create_at: string
}

export interface ILocker {
    locker_id: number
    address: string
}

export interface IMovement {
    movement_id: number
    door_id: number
    user_id: number
    client_id: number
    code: string
    delivered: number
    id_ref: string
    send_delivery: number
    send_completed: number
    create_at: string
    update_at: string
}
