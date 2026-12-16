<template>
	
	
	
	<view class="main">
		<view class="wp">
			<!-- #ifdef MP-WEIXIN -->
			<view class="m1" :style="{'padding-top': 40 + 'rpx'}">
				<!-- #endif -->
				<!-- #ifdef H5 || APP -->
				<view class="m1 box">
					<!-- #endif -->
					<view class="ul-list1">
						<navigator url="/pages/personal/personal" hover-class="none" class="con">
							<view class="li">
								<view class="pic">
									<image src='../../static/社区.png'></image>
								</view>
								<view class="desc">
									测试用户
								</view>
							</view>
						</navigator>
					</view>
				</view>

				<view class="m1">
					<view class="ul-list3">
						<view class="ul-list3box">
						  <image class="ul-list3image" src="/static/zjjxy.gif"></image>
						</view>
					  </view>
				</view>

				<view class="m1">
					<view class="ul-list4">
						<!-- <navigator url="" hover-class="none" class="con"> -->


						<view class="li">
							<navigator url="/pages/contact/contact" hover-class="none" class="con">
								<view class="pic">
									<image src="/static/我的关注.png"></image>
								</view>
								<view class="txt">
									紧急联系人
								</view>
							</navigator>
						</view>
						<view class="li">
							<navigator url="" hover-class="none" class="con">
								<view class="pic">
									<image src='../../static/安全.png'></image>
								</view>
								<view class="txt">
									账号安全
								</view>
							</navigator>
						</view>
						<view class="li">
							<navigator url="../chat/chat2 " hover-class="none" class="con">
								<view class="pic">
									<image src='../../static/帮助.png'></image>
								</view>
								<view class="txt">
									帮助与反馈
								</view>
							</navigator>
						</view>
						<view class="li">
							<navigator url="../catalogue/catalogue" hover-class="none" class="con">
								<view class="pic">
									<image src='../../static/设置.png'></image>
								</view>
								<view class="txt">
									<text>设置</text>
								</view>
							</navigator>
						</view>
						<!-- </navigator> -->
					</view>
				</view>
			</view>
		</view>
	<!-- </view> -->
</template>

<script>
	export default {
		data() {
			return {
				// #ifdef MP-WEIXIN
				paddingBottomHeight: 40,
				// #endif
			}
		},
		methods: {

		},
		// #ifdef MP-WEIXIN
		created() {
			let that = this;
			uni.getSystemInfo({
				success: function(res) {
					let model = ['X', 'XR', 'XS', '11', '12', '13', '14', '15'];
					model.forEach(item => {
						//适配iphoneX以上的底部，给tabbar一定高度的padding-bottom
						if (res.model.indexOf(item) != -1 && res.model.indexOf('iPhone') != -1) {
							that.paddingBottomHeight = 100;
						}
					})
				}
			});
		}
		// #endif
	}
</script>

<style>
page {
	background-color: #fff;
}



.wp {
	padding: 0 30rpx;
}


/*  #ifdef  H5 || APP  */
.box {
	padding-top: 60rpx;
}

/*  #endif  */
.ul-list1 {
	padding: 30rpx 0;
	overflow: hidden;
	position: relative;
}

.ul-list1 .pic {
	float: left;
	width: 86rpx;
	height: 86rpx;
	border-radius: 50%;
	overflow: hidden;
	margin-right: 15rpx;
}

.ul-list1 .pic image {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.ul-list1 .desc {
	padding-top: 20rpx;
	font-weight: bold;
	letter-spacing: 1rpx;
	float: left;
}

.ul-list1 .li::after {
	content: '';
	position: absolute;
	width: 20rpx;
	height: 20rpx;
	top: 75rpx;
	right: 5rpx;
	border-top: 2rpx rgb(133, 133, 133) solid;
	border-left: 2rpx rgb(133, 133, 133) solid;
	transform: rotate(135deg);

}

.ul-list2 {
	overflow: hidden;
	margin-bottom: 50rpx;
	display: flex;
	justify-content: space-between;
}

/* .ul-list2 .li {
	float: left;
	width: 25%;
} */

.ul-list2 .li text {
	display: block;
	text-align: center;
}

.ul-list2 .li .con {
	display: block;

}

.ul-list2 .li .s1 {
	margin-bottom: 15rpx;
	font-size: 38rpx;
	color: #000;
	font-weight: bold;
}

.ul-list2 .li text {
	font-size: 22rpx;
	color: #666666;
}
.ul-list3 {
	/* width: 100%; */
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  align-items: center; /* 垂直居中 */
}

.ul-list3box {
  width: 100%;
  height: 55px; /* 调整高度为适当的值 */
  display: flex;
  align-items: center; /* 水平居中图片 */
  justify-content: center; /* 垂直居中图片 */
  border: 1px solid #ccc; /* 可选：添加边框以便于观察 */
  border-radius: 10px; /* 圆角 */
}

.ul-list3image {
  max-width: 100%; /* 图片宽度最大不超过容器宽度 */
  max-height: 100%; /* 图片高度最大不超过容器高度 */
}

.ul-list4 {
	padding-bottom: 180rpx;
}

.ul-list4 .li {
	overflow: hidden;
	padding: 28rpx 0 25rpx;
	position: relative;
}

.ul-list4 .li::after {
	content: '';
	position: absolute;
	width: 15rpx;
	height: 15rpx;
	top: 44rpx;
	right: 15rpx;
	border-top: 2rpx #c7c7c7 solid;
	border-left: 2rpx #c7c7c7 solid;
	transform: rotate(135deg);
}

.ul-list4 .con {
	display: block;
	overflow: hidden;
}

.ul-list4 .li .pic {
	float: left;
	width: 36rpx;
	height: 38rpx;
	line-height: 36rpx;
	text-align: center;
	margin-right: 15rpx;
}

.ul-list4 .li .pic image {
	display: inline-block;
	max-width: 100%;
	max-height: 100%;
	vertical-align: middle;

}

.ul-list4 .li .txt {
	float: left;
	font-size: 26rpx;
	padding-top: 6rpx;
}

.ul-list5 {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	background-color: #fff;
	padding: 20rpx 0;
	box-shadow: #c1c1b9 5px -3px 17px 1px;
}

.ul-list5 .li {
	float: left;
	width: 25%;
	text-align: center;
	display: block;
}

.ul-list5 .li .pic {
	display: block;
}

.ul-list5 .li .txt {
	display: inline-block;

}

.ul-list5 .li text {
	font-size: 20rpx;
	color: #666666;
}

.ul-list5 .li:hover {
	color: #5b31ff;
}
</style>
