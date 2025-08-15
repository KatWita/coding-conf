<script setup>
import { inject, ref, useTemplateRef } from 'vue'

const isDragging = ref(false)
const isChanging = ref(false)
const pickedImage = inject('img')
const fileInput = useTemplateRef('input')
const errors = inject('errors')

const readFile = file => {
	const fileReader = new FileReader()
	fileReader.onload = () => {
		const preview = {
			file,
			name: file.name,
			path: fileReader.result,
		}
		pickedImage.value = preview
	}
	fileReader.readAsDataURL(file)
}

const checkFile = file => {
	if (file.size >= 500000) {
		const err = new Error('File too large. Please upload a photo under 500KB.')
		errors.value.fileError = err.message
		return
	}

	if (
		(file.type === 'image/png' && file.size <= 500000) ||
		(file.type === 'image/jpeg' && file.size <= 500000) ||
		(file.type === 'image/jpg' && file.size <= 500000)
	) {
		errors.value.fileError = null
		readFile(file)
	} else {
		const err = new Error('File should be JPG or PNG.')
		errors.value.fileError = err.message
	}
}

const onChange = e => {
	const file = e.target.files[0]

	if (!file) {
		return
	}

	checkFile(file)
}

const onDrop = e => {
	const file = e.dataTransfer.files[0]

	checkFile(file)
}

const handleRemoveImage = () => {
	pickedImage.value = null
}

const handleChangeImage = () => {
	isChanging.value = true

	if (isChanging) {
		fileInput.value.disabled = false
		fileInput.value.click()
	}

	fileInput.value.disabled = true
	isChanging.value = false
}
</script>

<template>
	<div class="upload">
		<p class="upload__title">Upload Avatar</p>
		<div v-if="pickedImage" class="upload__input upload__input--uploaded" tabindex="0">
			<input id="upload-input" accept=".png, .jpg, .jpeg" type="file" hidden @change="onChange" ref="input" disabled />
			<label class="upload__label" for="upload-input">
				<div v-if="pickedImage" class="upload__label-icon upload__label-icon--uploaded">
					<img :src="pickedImage.path" :alt="pickedImage.name" />
				</div>
				<div class="upload__actions">
					<button type="button" class="upload__actions-btn upload__actions-btn--remove" @click="handleRemoveImage">
						Remove image
					</button>
					<button type="button" class="upload__actions-btn" @click="handleChangeImage">Change image</button>
				</div>
			</label>
		</div>
		<div
			v-else
			class="upload__input"
			@dragover.prevent.stop="isDragging = true"
			@dragleave.prevent.stop="isDragging = false"
			@drop.prevent="onDrop"
			tabindex="0"
			@keyup.enter="handleChangeImage"
		>
			<input id="upload-input" accept=".png, .jpg, .jpeg" type="file" hidden @change="onChange" ref="input" />
			<label class="upload__label" for="upload-input">
				<div class="upload__label-icon">
					<img src="../assets/images/icon-upload.svg" alt="upl icon" class="upload__label-icon-img" />
				</div>
				<p class="upload__label-text">Drag and drop or click to upload</p>
			</label>
		</div>
		<div>
			<div v-if="!errors.fileError" class="upload__info">
				<img src="../assets/images/icon-info.svg" alt="info icon" class="upload__info-img" />
				<p class="upload__info-text">Upload your photo (JPG or PNG, max size: 500KB).</p>
			</div>
			<div v-else class="upload__info">
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
					<path
						stroke="#e16151"
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z"
					/>
					<path fill="#e16151" d="M8.004 10.462V7.596ZM8 5.57v-.042Z" />
					<path stroke="#e16151" stroke-linecap="round" stroke-linejoin="round" d="M8.004 10.462V7.596M8 5.569v-.042" />
				</svg>
				<p class="upload__info-text upload__info-text--error">{{ errors.fileError }}</p>
			</div>
		</div>
	</div>
</template>

<style lang="scss">
@use '../scss/colors' as *;

.upload {
	margin-bottom: 2.5rem;
	&__title {
		margin-bottom: 1.4rem;
		font-size: 2rem;
	}

	&__input {
		padding: 2rem 0;
		border-radius: 12px;
		background: $input-bg;
		background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='12' ry='12' stroke='hsl(246, 15%, 58%)' stroke-width='2' stroke-dasharray='4%2c 7' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");

		&:focus {
			outline: 2px solid $neutral-500;
			outline-offset: 2px;
		}
	}

	&__label {
		&-icon {
			position: relative;
			margin: 0 auto;
			width: 50px;
			height: 50px;
			border: 1px solid $neutral-700;
			border-radius: 12px;
			background: $input-img-bg;
			overflow: hidden;

			&--uploaded img {
				width: 100%;
				border-radius: 12px;
			}

			&-img {
				position: absolute;
				display: block;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 30px;
			}
		}

		&-text {
			display: block;
			margin-top: 2.2rem;
			color: $neutral-300;
			font-size: 1.8rem;
			text-align: center;
		}
	}
	&__info {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		margin-top: 1rem;

		&-text {
			color: $neutral-300;
			font-size: 1.15rem;

			&--error {
				color: $orange-700;
			}
		}
	}

	&__actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 1.4rem;

		&-btn {
			padding: 0.6rem 1rem;
			border: none;
			border-radius: 6px;
			background-color: $input-img-bg;
			color: $neutral-300;

			&--remove {
				text-decoration: underline;
				text-underline-offset: 3px;
			}
		}
	}
}

@media (width >= 64rem) {
	.upload__input,
	.upload__label {
		cursor: pointer;
	}

	.upload__label-icon {
		transition: border 0.3s, background-color 0.3s;
	}

	.upload__input {
		transition: background-color 0.3s;

		&:hover {
			background-color: $input-img-bg;

			.upload__label-icon {
				border: 1px solid $neutral-500;
				background-color: $input-img-bg-hover;
			}
		}
	}

	.upload__input--uploaded {
		cursor: unset;

		&:hover {
			background-color: $input-bg;
		}

		.upload__label {
			cursor: unset;
		}

		button {
			cursor: pointer;
		}
	}
}
</style>
