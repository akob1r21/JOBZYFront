export interface Ibooking {
	professional : number 
	service : number 
	notes : string
	cancellation_reason ?: string
	start_time : string
}

export interface IBookingProfessional extends Ibooking {
	id : number
	status : string
	client : number
}