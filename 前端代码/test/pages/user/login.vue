<template>
	<view class="t-login">
		<view class="t-b">登录</view>
		<form class="cl">
			<view class="t-a">
				<image src="@/static/sj.png"></image>
				<input name="phone" placeholder="请输入手机号" />
			</view>
			<view class="t-a">
				<image src="@/static/yz.png"></image>
				<input name="code" placeholder="请输入密码" />
				<!-- <view class="t-c">发送短信</view> -->
			</view>
			
			<navigator url="/pages/user/enroll">
				<view class="t-d">去注册</view>
			</navigator>
			
			<button form-type="submit">立即登录</button>
		</form>
		<view class="t-f">登录即同意<text>用户协议</text></view>
		<!-- <view class="t-e cl">
		    <view class="t-g">
				<image src="@/static/wx.png"></image>
				<view>微信</view>
		    </view>
		    <view class="t-g">
		        <image src="@/static/qq.png"></image>
		        <view>QQ</view>
		    </view>
		</view> -->
	</view>
</template>
<script>
export default {
	data() {
		return {
			title: '欢迎登录账号',
		}
	},
	onLoad() {
		
	},
	methods: {

	}
}
</script>
<style>
.t-login {
	width: 600rpx;
	margin: 0 auto;
	font-size: 28rpx;
	color: #000
}

.t-login button {
	font-size: 28rpx;
	background: #55aaff;
	color: #fff;
	height: 90rpx;
	line-height: 90rpx;
	border-radius: 50rpx
}

.t-login input {
	padding: 0 20rpx 0 120rpx;
	height: 90rpx;
	line-height: 90rpx;
	margin-bottom: 50rpx;
	background: #f4f4f4;
	font-size: 28rpx;
	border-radius: 50rpx
}

.t-login .t-a {
	position: relative
}

.t-login .t-a image {
	width: 40rpx;
	height: 40rpx;
	position: absolute;
	left: 40rpx;
	top: 28rpx;
	border-right: 2rpx solid #dedede;
	padding-right: 20rpx
}

.t-login .t-b {
	text-align: center;
	font-size: 46rpx;
	color: #000;
	padding: 100rpx 0
}

.t-login .t-c {
	position: absolute;
	right: 22rpx;
	top: 22rpx;
	background: #55aaff;
	color: #fff;
	font-size: 24rpx;
	border-radius: 50rpx;
	height: 50rpx;
	line-height: 50rpx;
	padding: 0 25rpx
}

.t-login .t-d {
	text-align: center;
	color: #999;
	margin-top: 20rpx;
	margin-bottom: 40rpx;
}

.t-login .t-e {
	text-align: center;
	width: 250rpx;
	margin: 80rpx auto 0
}

.t-login .t-g {
	float: left;
	width: 50%
}

.t-login .t-e image {
	width: 50rpx;
	height: 50rpx
}

.t-login .t-f {
	text-align: center;
	margin: 80rpx 0 0 0;
	color: #666
}

.t-login .t-f text {
	margin-left: 8rpx;
	color: #999
}

.t-login .uni-input-placeholder {
	color: #000
}

.cl {
	zoom: 1
}

.cl:after {
	clear: both;
	display: block;
	visibility: hidden;
	height: 0;
	content: '\20'
}
</style>
