export const getTicketNumber = () => {
	const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
	let password = '#'

	const getARandomNumber = array => {
		return array[Math.floor(Math.random() * array.length)]
	}

	for (let i = 0; i < 5; i++) {
		password += getARandomNumber(numbers)
	}
	return password
}
