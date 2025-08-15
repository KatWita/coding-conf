<script setup>
import { inject } from 'vue'
import FileInput from './FileInput.vue'
import Input from './Input.vue'

const name = inject('name')
const email = inject('email')
const gitUser = inject('gitUser')
const errors = inject('errors')

const emit = defineEmits(['submitted', 'check'])
</script>

<template>
	<main>
		<form class="form" @submit.prevent="emit('submitted')">
			<FileInput />
			<Input label="Full Name" v-model="name" :error="errors.fullNameError" @keyup="emit('check')" />
			<Input
				label="Email Address"
				type="text"
				placeholder="example@email.com"
				v-model="email"
				:error="errors.emailError"
				@keyup="emit('check')"
			/>
			<Input
				label="GitHub Username"
				placeholder="@yourusername"
				v-model="gitUser"
				:error="errors.gitUserError"
				@keyup="emit('check')"
			/>
			<button class="form__btn">Generate My Ticket</button>
		</form>
	</main>
</template>

<style lang="scss">
@use '../scss/colors' as *;

.form {
	&__btn {
		display: block;
		padding: 1.6rem 0;
		width: 100%;
		border: none;
		border-radius: 12px;
		background-color: $orange-500;
		color: $neutral-900;
		font-size: 2rem;
		font-weight: 800;
	}
}

@media (width >= 64rem) {
	.form__btn {
		transition: background-color 0.3s;
		cursor: pointer;

		&:hover {
			background-color: $orange-700;
		}
	}
}
</style>
