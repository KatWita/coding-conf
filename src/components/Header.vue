<script setup>
import { computed, inject } from 'vue'

const props = defineProps(['isSubmitted'])

const name = inject('name')
const email = inject('email')

const splittedName = computed(() => {
	return name.value.split(' ')
})
</script>

<template>
	<header class="header">
		<a href="/">
			<img src="../assets/images/logo-full.svg" alt="logo" class="header__logo" />
		</a>
		<div class="header__submitted" v-if="isSubmitted">
			<h1 class="header__title">
				Congrats, <span class="header__title-name" v-for="name of splittedName" :key="name">{{ name }}</span
				>! <br />
				Your ticket is ready.
			</h1>
			<p class="header__text">
				We've emailed your ticket to <br /><span class="header__text-email">{{ email }}</span> and will send updates in
				the run up to the event.
			</p>
		</div>
		<div v-else>
			<h1 class="header__title">Your Journey to Coding Conf 2025 Starts Here!</h1>
			<p class="header__text">Secure your spot at next year's biggest coding conference.</p>
		</div>
	</header>
</template>

<style lang="scss">
@use '../scss/colors' as *;

.header {
	padding-bottom: 4.5rem;

	&__submitted {
		margin-bottom: 2.9rem;
	}

	&__logo {
		display: block;
		margin: 0 auto;
		width: 165px;
	}

	&__title,
	&__text {
		text-align: center;
	}

	&__title {
		padding: 4.5rem 0 2.5rem;
		font-size: 3rem;
		letter-spacing: -1px;

		&-name {
			background: #f37362;
			background: linear-gradient(to right, #f37362 0%, #ffffff 100%);
			background-clip: text;
			-webkit-background-clip: text;
			-webkit-text-fill-color: transparent;

			&::before {
				content: '\00a0 ';
			}

			&:first-child::before {
				content: '';
			}
		}
	}

	&__text {
		color: $neutral-300;
		font-size: 2rem;
		line-height: 120%;
		letter-spacing: -0.5px;

		&-email {
			color: $orange-500;
		}
	}
}

@media (width >= 33.75rem) {
	.header__title {
		font-size: 3.8rem;
		padding-bottom: 4rem;
	}
	.header__text {
		font-size: 2.5rem;
	}
}

@media (width >= 40rem) {
	.header__title {
		font-size: 4rem;
		padding-bottom: 4rem;
	}
	.header__text {
		font-size: 2.5rem;
	}
}

@media (width >= 48rem) {
	.header__title {
		font-size: 4.2rem;
	}
	.header__text {
		font-size: 2.4rem;
	}

	.header__submitted .header__text {
		max-width: 500px;
		margin: 0 auto;
	}
}

@media (width >= 64rem) {
	.header__logo {
		width: 200px;
	}

	.header__title {
		font-size: 5.9rem;
	}
}
</style>
