export enum Role {
    USER = 'usuario',
    ADMIN = 'administrador',
}

export class UsersEntity {
    id: number;
    name: string;
    lastName: string;
    identificationNumber: string;
    email: string;
    password: string;
    photoUrl: string; // By default null o vacio
    blocked: boolean; // By default true    
    role: Role; // By default USER
    createdAt: Date;
    updatedAt: Date;
}