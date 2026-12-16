<template>
	<view class="nav">
		<view :style="'height:' + status + 'rpx;' + containerStyle"></view>
		<view v-if="isHome" >
			<view class="headNav" :style="'height:' + navHeight + 'rpx;' + containerStyle">
				<view class="nav-title">
					<view :style="'height:' + navHeight + 'rpx;line-height:'+ navHeight + 'rpx;' + textStyle">智慧医疗</view>
				</view>
				<!-- <text class="city1">城市</text> -->
				<!-- <view class="city" :style="'height:' + navHeight + 'rpx;line-height:'+ navHeight + 'rpx;' + textStyle">张家界></view> -->
			</view>


		</view>
		<view v-else class="navbar" :style="'height:' + navHeight + 'rpx;' + containerStyle">
			<!-- 这里放置导航栏内容 -->
			<view class="back-icon" @click="backOrHome">
				<image v-if="pages > 1" src="../../static/ic_back.png"></image>
				<image v-else src="../../static/ic_home.png"></image>
			</view>
			<view class="nav-title" v-if="titleText">
				<view :style="'height:' + navHeight + 'rpx;line-height:'+ navHeight + 'rpx;' + textStyle">{{titleText}}</view>
			</view>
		</view>
		
	</view>
</template>

<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
	const props = defineProps({
		background: {
			type: String,
			default: 'transparent'
		},
		color: {
			type: String,
			default: 'rgba(255, 255, 255, 1.0)'
		},
		fontSize: {
			type: String,
			default: '32'
		},
		iconWidth: {
			type: String,
			default: '116'
		},
		iconHeight: {
			type: String,
			default: '38'
		},
		titleText: {
			type: String,
			default: ''
		},
		isHome: {
			type: Boolean,
			default: false
		}
	})

	onBeforeMount(() => {
		setNavSize()
		setStyle()
	})

	// 状态栏高度
	const status = ref(0)
	// 内容高度
	const navHeight = ref(0)
	// 背景颜色
	const containerStyle = ref('')
	// 字体样式
	const textStyle = ref('')
	// 图标的样式
	const iconStyle = ref('')
	// 页面栈的数量
	const pages = ref(getCurrentPages().length)
	// 获取到胶囊的位置
	const menu = reactive(uni.getMenuButtonBoundingClientRect())
	// 计算状态栏高度
	const setNavSize = () => {
		const { system, statusBarHeight } = uni.getSystemInfoSync()
		status.value = statusBarHeight * 2
		const isiOS = system.indexOf('iOS') > -1
		if (!isiOS) {
			navHeight.value = 96
		} else {
			navHeight.value = 88
		}
		// console.log(res)
	}
	// 样式设置
	const setStyle = () => {
		containerStyle.value = ['background:' + props.background].join(';')
		textStyle.value = ['color:' + props.color, 'font-size:' + props.fontSize + 'rpx'].join(';')
		iconStyle.value = ['width:' + props.iconWidth + 'rpx', 'height:' + props.iconHeight + 'rpx'].join(';')
	}
	// 回到上一级
	const backOrHome = () => {
		if (pages.value > 1) {
			uni.navigateBack()
		} else {
			uni.switchTab({
				url: '/pages/index/index'
			})
		}
	}
</script>

<style>
	.nav {
		position: fixed;
		width: 100%;
		top: 0;
		left: 0;
		z-index: 2;
}
	.navbar {
		position: relative;
}
	.nav-title {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translate(-50%);
	}
	.back-icon {
		display: flex;
		align-items: center;
		width: 64rpx;
		height: 100%;
		margin-left: 20rpx;
	}
	.back-icon image {
		width: 64rpx;
		height: 64rpx;
	}
	.headNav {
		position: relative;
	}
	.city {
		position: absolute;
		top: 0;
		left: 13%;
		transform: translate(-50%);
	}

</style>
