<script setup>
import { provide, ref } from 'vue'
import Form from './components/Form.vue'
import Header from './components/Header.vue'
import Ticket from './components/Ticket.vue'
import { getTicketNumber } from './utils/ticketNumber'

const isSubmitted = ref(false)
const pickedImage = ref(null)
const nameInput = ref('')
const emailInput = ref('')
const githubUserInput = ref('')
const ticketNumber = ref('')
const errors = ref({
	fileError: null,
	fullNameError: null,
	emailError: null,
	gitUserError: null,
})

provide('img', pickedImage)
provide('name', nameInput)
provide('email', emailInput)
provide('gitUser', githubUserInput)
provide('ticketNum', ticketNumber)
provide('errors', errors)

const checkFileInput = image => {
	if (!image) {
		errors.value.fileError = 'Please provide an avatar.'
		return
	}
}

const checkFullName = fullname => {
	const re = /^[A-Za-z][A-Za-z\'\-]+([\ A-Za-z][A-Za-z\'\-]+)*/

	if (!fullname) {
		errors.value.fullNameError = 'Please provide a name.'
		return
	}

	if (re.test(fullname)) {
		errors.value.fullNameError = null
	} else {
		errors.value.fullNameError = 'Please enter a valid name.'
	}
}

const checkEmail = email => {
	const re =
		/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i

	if (!email) {
		errors.value.emailError = 'Please provide an email.'
		return
	}

	if (re.test(email)) {
		errors.value.emailError = null
	} else {
		errors.value.emailError = 'Please enter a valid email address.'
	}
}

const checkGitUser = user => {
	const re = /^@(?=[a-z])[a-zA-z0-9]{3,}$/

	if (!user) {
		errors.value.gitUserError = 'Please provide an username.'
		return
	}

	if (re.test(user)) {
		errors.value.gitUserError = null
	} else {
		errors.value.gitUserError = 'Please enter a valid username.'
	}
}

const checkTextInputsOnKey = () => {
	if (errors.value.fullNameError) {
		checkFullName(nameInput.value)
	}
	if (errors.value.emailError) {
		checkEmail(emailInput.value)
	}
	if (errors.value.gitUserError) {
		checkGitUser(githubUserInput.value)
	}
}

const handleSubmit = () => {
	checkFileInput(pickedImage.value)
	checkFullName(nameInput.value)
	checkEmail(emailInput.value)
	checkGitUser(githubUserInput.value)

	if (
		!errors.value.fileError &&
		!errors.value.fullNameError &&
		!errors.value.emailError &&
		!errors.value.gitUserError
	) {
		ticketNumber.value = getTicketNumber()
		isSubmitted.value = true
	}
}
</script>

<template>
	<Header :isSubmitted="isSubmitted" />

	<Ticket v-if="isSubmitted" />
	<Form v-else @submitted="handleSubmit" @check="checkTextInputsOnKey" />
</template>

<style lang="scss"></style>
