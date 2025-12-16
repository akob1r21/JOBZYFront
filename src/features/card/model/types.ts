export interface AddUser {
	name: string
	avatar: string
}

export interface IUser extends AddUser {
	id: number | string
	createdAt: string
	category : string
	rating : number
	timeZone : string
}
