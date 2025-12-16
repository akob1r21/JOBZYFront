export interface ISlotsPost {
	start_time: string
	end_time: string
	recurrence_rule: string
}

export interface ISlots extends ISlotsPost {
	id: number
	professional: number
	is_booked: boolean
}

export interface EditModalProps {
	open : boolean,
	setOpen : (open : boolean) => void
	edit : ISlots
}
