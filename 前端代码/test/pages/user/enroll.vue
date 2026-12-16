<template>
	<view class="t-login">
		<view class="t-b">请绑定你的个人信息</view>
		<form class="cl">
			<view class="t-a">
				<image src="@/static/sj.png"></image>
				<input v-model="name" name="name" placeholder="请输入姓名" />
			</view>
			
			<view class="t-a">
				<image src="@/static/sj.png"></image>
				<input v-model="phone" name="phone" placeholder="请输入手机号" />
			</view>
			<view class="t-a">
				<image src="@/static/yz.png"></image>
				<input v-model="code" name="code" placeholder="请输入密码" />
				<!-- <view class="t-c">发送短信</view> -->
			</view>
			
			<view class="t-a">
				<image src="@/static/yz.png"></image>
				<input v-model="code" name="code" placeholder="请再次输入密码" />
				<!-- <view class="t-c">发送短信</view> -->
			</view>
			
			<view class="t-a">
				<image src="@/static/sj.png"></image>
				
				<picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
					<view class="bigxuanz" v-if="!showdata">
					    <text>请选择你的出生日期</text>
					</view>
					<view class="bigxuanz" v-else>
					    {{ date }}
					</view>

				</picker>
			</view>
			<view class="t-a">
				<image src="@/static/sj.png"></image>
				<picker @change="bindPickerChange" :value="index" :range="array">
					<view class="bigxuanz" v-if="index == 3"><text>请选择你的性别</text>
						
					</view>
					<view class="bigxuanz" v-else>{{array[index]}}
						
					</view>
				</picker>
				
			</view>
			
			
			<!-- <view class="t-d">未注册的手机号验证后将自动注册</view> -->
			<button form-type="submit">立即注册</button>
		</form>
		<view class="t-f">注册即同意<text>用户协议</text></view>
	</view>
</template>

<script setup>
import { ref } from 'vue';

const name = ref('');
const phone = ref('');
const code = ref('');
const age = ref('');
const array = ['男', '女'];
const index = ref(3);

const bindPickerChange = (e) => {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    index.value = e.detail.value
};



// 创建响应式变量
const date = ref('');


// 获取当前日期
const currentDate = new Date();
let year = currentDate.getFullYear();
let month = currentDate.getMonth() + 1;
let day = currentDate.getDate();

const showdata = ref(false)
const bindDateChange = (e) => {
    console.log('选择的日期为：', e.detail.value);
    date.value = e.detail.value;
	showdata.value = true
};


// 格式化月份和日期为两位数
if (month < 10) {
  month = `0${month}`;
}
if (day < 10) {
  day = `0${day}`;
}

// 设置日期
date.value = `${year}-${month}-${day}`;

// 获取起始日期和结束日期
const getDate = (type) => {
    const date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    if (type === 'start') {
        // 设置起始日期为今天往前的日期
        // 这里设置为今天的前60年，你也可以根据需求调整
        year = year - 60;
    } else if (type === 'end') {
        // 设置结束日期为今天
        year = year;
        month = month < 10 ? '0' + month : month;
        day = day < 10 ? '0' + day : day;
        return `${year}-${month}-${day}`;
    }
    
    // 格式化月份和日期为两位数
    month = month < 10 ? '0' + month : month;
    day = day < 10 ? '0' + day : day;

    return `${year}-${month}-${day}`;
};


const startDate = getDate('start');
const endDate = getDate('end');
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
.bigxuanz{
	
	padding: 0 20rpx 0 120rpx;
	height: 90rpx;
	line-height: 90rpx;
	margin-bottom: 50rpx;
	background: #f4f4f4;
	font-size: 28rpx;
	border-radius: 50rpx
}
.bigxuanz text{
	/* font-weight: bold; */
	color: #999;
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
	margin: 80rpx 0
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
