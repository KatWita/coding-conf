<script setup>
const { label, type = 'text', placeholder = '', error = null } = defineProps(['label', 'type', 'placeholder', 'error'])

const model = defineModel()
</script>

<template>
	<div class="input">
		<label class="input__label">{{ label }}</label>
		<input class="input__field" :class="{ error: error }" v-model="model" :type="type" :placeholder="placeholder" />
		<div v-if="error" class="input__error">
			<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
				<path stroke="#e16151" stroke-linecap="round" stroke-linejoin="round" d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
				<path fill="#e16151" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
				<path stroke="#e16151" stroke-linecap="round" stroke-linejoin="round" d="M8.004 10.462V7.596M8 5.569v-.042" />
			</svg>
			<p class="input__error-text">{{ error }}</p>
		</div>
	</div>
</template>

<style lang="scss">
@use '../scss/colors' as *;

.input {
	display: flex;
	flex-direction: column;
	margin-bottom: 2.5rem;

	&__label {
		margin-bottom: 1.4rem;
		font-size: 2rem;
	}

	&__field {
		padding: 1.6rem 1.5rem;
		border: 1px solid $neutral-500;
		border-radius: 12px;
		background: $input-bg;
		color: $neutral;
		font-size: 1.8rem;
		letter-spacing: 0.3px;

		&:focus {
			outline: 2px solid $neutral-500;
			outline-offset: 2px;
		}

		&::placeholder {
			color: $neutral-300;
		}

		&.error {
			border: 1px solid $orange-700;
		}
	}

	&__error {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		margin-top: 1rem;

		&-text {
			font-size: 1.15rem;
			color: $orange-700;
		}
	}
}

@media (width >= 64rem) {
	.input__field {
		cursor: pointer;
		transition: background-color 0.3s;

		&:hover {
			background-color: $input-img-bg;
		}
	}
}
</style>
