export interface IData {
	username : string
	password : string
}

export interface DecoderUser {
	exp : number
	iat : number 
	is_admin : boolean
	is_professional : boolean	
	jti : string
	token_type : string
	user_id : number 
	username : string
}