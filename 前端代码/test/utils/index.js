export function toast(title, duration = 2000) {
	uni.showToast({
		title,
		icon: 'none',
		duration
	});
}