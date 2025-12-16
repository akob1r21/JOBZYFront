import { IPayments } from './payments-types'

export function isPaymenttrue(
	data: IPayments[] | undefined,
	bookingId: number
) {
	if (!data) return false

	return data.some((payment: IPayments) => payment?.booking === bookingId)
}
