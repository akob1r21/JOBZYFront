export interface IPaymentsPost {
	amount : string
	payment_method : string
	booking : number
}

export interface IPayments extends IPaymentsPost {
	id : number
	created_at : string
	status : string
	transaction_id : string
	processed_at : string
}