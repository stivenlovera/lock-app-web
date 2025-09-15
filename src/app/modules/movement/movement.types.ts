export interface IDataTableMovement {
    departamento: string
    casillero: string
    code: string
    create_at: Date
    update_at: Date
    estado: number
    movement_id: number
}

export const inizializeDataTable: IDataTableMovement[] = [
    {
        departamento: "101",
        casillero: "5",
        code: "43534",
        create_at: new Date(),
        update_at: new Date(),
        estado: 0,
        movement_id: 1
    },
    {
        departamento: "101",
        casillero: "2",
        code: "43455",
        create_at: new Date(),
        update_at: new Date(),
        estado: 0,
        movement_id: 2
    }
]