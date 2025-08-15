<script setup>
import { inject } from 'vue'

const pickedImage = inject('img')
const name = inject('name')
const gitUser = inject('gitUser')
const ticket = inject('ticketNum')
</script>

<template>
	<main>
		<div class="ticket">
			<img src="../assets/images/pattern-ticket.svg" class="ticket__img" />
			<div class="ticket__header">
				<img src="../assets/images/logo-mark.svg" alt="cconf mark" class="ticket__header-mark" />
				<div>
					<h2 class="ticket__header-logo">Coding Conf</h2>
					<p class="ticket__header-date">Jan 31, 2025 / Austin, TX</p>
				</div>
			</div>
			<div class="ticket__data">
				<img :src="pickedImage.path" :alt="pickedImage.name" class="ticket__data-img" />
				<div class="ticket__data-content">
					<h2 class="ticket__data-name">{{ name }}</h2>
					<div class="ticket__data-git">
						<img src="../assets/images/icon-github.svg" alt="git icon" class="ticket__data-git-img" />
						<p class="ticket__data-git-user">{{ gitUser }}</p>
					</div>
				</div>
			</div>
			<p class="ticket__number">{{ ticket }}</p>
		</div>
	</main>
</template>

<style lang="scss">
@use '../scss/colors' as *;

.ticket {
	position: relative;
	max-width: 600px;

	&__img {
		width: 100%;
	}

	&__header,
	&__data,
	&__number {
		position: absolute;
	}

	&__header,
	&__data {
		display: flex;
		align-items: start;
		gap: 1.2rem;
		left: 1.5rem;
	}

	&__header {
		top: 1.8rem;

		&-mark {
			width: 29px;
		}

		&-logo {
			font-size: 2.2rem;
			line-height: 76%;
			margin-bottom: 1.2rem;
		}

		&-date {
			font-size: 1.4rem;
			color: $neutral-300;
		}
	}

	&__data {
		align-items: end;
		bottom: 1.8rem;

		&-name {
			font-size: 1.7rem;
			font-weight: 500;
			margin-bottom: 0.5rem;
		}

		&-img {
			width: 46px;
			border-radius: 6px;
		}

		&-git {
			display: flex;
			align-items: center;
			gap: 0.3rem;

			&-img {
				width: 17px;
			}

			&-user {
				font-size: 1.3rem;
				color: $neutral-300;
			}
		}
	}

	&__number {
		right: 3%;
		top: 43%;
		transform: translateY(-50%);
		text-align: center;
		rotate: 90deg;
		font-size: 2.2rem;
		color: $neutral-500;
		letter-spacing: -1px;
	}
}

@media (width >= 26.875rem) {
	.ticket {
		&__header {
			top: 2rem;

			&-mark {
				width: 35px;
			}

			&-logo {
				font-size: 2.6rem;
				margin-bottom: 1.4rem;
			}

			&-date {
				font-size: 1.6rem;
			}
		}

		&__data {
			bottom: 2rem;

			&-name {
				font-size: 2.1rem;
			}

			&-img {
				width: 50px;
			}

			&-git {
				&-img {
					width: 20px;
				}

				&-user {
					font-size: 1.5rem;
				}
			}
		}

		&__number {
			font-size: 2.5rem;
		}
	}
}

@media (width >= 33.75rem) {
	.ticket {
		&__header,
		&__data {
			display: flex;
			align-items: start;
			gap: 1.2rem;
			left: 2.2rem;
		}

		&__header {
			top: 2.5rem;

			&-mark {
				width: 40px;
			}

			&-logo {
				font-size: 3.6rem;
				margin-bottom: 2.2rem;
			}

			&-date {
				font-size: 1.8rem;
			}
		}

		&__data {
			bottom: 2.5rem;

			&-content {
				margin-top: 0.5rem;
			}

			&-img {
				width: 56px;
			}
		}

		&__number {
			right: 4%;
		}
	}
}

@media (width >= 40rem) {
	.ticket {
		margin: 0 auto;

		&__header {
			gap: 2.3rem;
			top: 3rem;
		}

		&__header,
		&__data {
			left: 2.5rem;
		}

		&__data {
			gap: 1.8rem;
			bottom: 2.7rem;

			&-content {
				margin-top: 1rem;
			}

			&-name {
				font-size: 2.7rem;
				margin-bottom: 1rem;
			}

			&-img {
				width: 80px;
				border-radius: 12px;
			}

			&-git {
				&-img {
					width: 23px;
				}

				&-user {
					font-size: 1.8rem;
				}
			}
		}

		&__number {
			font-size: 3rem;
			right: 5%;
		}
	}
}
</style>
