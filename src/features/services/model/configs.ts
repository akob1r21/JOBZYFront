export const DurationTimes = [
	{
		id: 0,
		time: 10,
		minutes: 10,
	},
	{
		id: 1,
		time: 30,
		minutes: 30,
	},
	{
		id: 2,
		time: 1,
		minutes: 60,
	},
	{
		id: 3,
		time: 2,
		minutes: 120,
	},
	{
		id: 4,
		time: 3,
		minutes: 180,
	},
	{
		id: 5,
		time: 4,
		minutes: 240,
	},
	{
		id: 6,
		time: 5,
		minutes: 300,
	},
	{
		id: 7,
		time: 6,
		minutes: 360,
	},
	{
		id: 8,
		time: 7,
		minutes: 420,
	},
	{
		id: 9,
		time: 8,
		minutes: 480,
	},
	{
		id: 10,
		time: 9,
		minutes: 540,
	},
	{
		id: 11,
		time: 10,
		minutes: 600,
	},
]


export function formatDuration(minutes: number): string {
	const hours = Math.floor(minutes / 60)
	const remainingMinutes = minutes % 60

	if (hours === 0) {
		return `${remainingMinutes}m`
	} else if (remainingMinutes === 0) {
		return `${hours}h`
	} else {
		return `${hours}h ${remainingMinutes}m`
	}
}

export function formatDate(dateString: string): string {
	return new Date(dateString).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	})
}