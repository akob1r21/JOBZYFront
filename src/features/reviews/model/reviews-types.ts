export interface IReviews {
	rating: number
	comment: string
	response?: string
	booking: number
}
export interface IReviewsGet extends IReviews {
	id: number
	created_at: string
}
