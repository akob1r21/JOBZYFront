export interface myProfilePost {
	username: string
	first_name: string
	last_name: string
	phone: string
}
export interface myProfile extends myProfilePost {
	id: number
	avatar?: string | null
	previous_login?: string
}

export type ProfileFormValues = {
	username: string
	first_name: string
	last_name: string
	phone: string
}

export type ProfessionalAbout = {
	username: string
	avatar: string
	id: number
}
export interface ProfessionalClient {
	user: ProfessionalAbout
	bio: string
	hourly_rate: string
	years_of_experience: number
	is_available: boolean
	address: string
	average_rating: number
	total_reviews: number
	total_completed_jobs: number
	id ?: number 
}

export interface filterParams {
	username: string
	is_available: string
	years: string
	filters: string
}
