<template>
	<view>
		<navbar titleText="问诊记录" ></navbar>
	</view>
	<view>
		<view class="box"></view>
	</view>
	<view >
		<view class="boxfirst"></view>
		<view class="boxtow1" v-for="i in 2" :key="i">
			<view class="boxtwo" >
				<view class="boxyangshi">
					<view class="tagbox">
						<view class="tagbox1">
							<view class="textleft">便捷问诊</view>
							<view class="textright">已完成</view>
						</view>
						<view class="fg"></view>
						<view class="userinfo1">
							<view class="nameleft">就诊人</view>
							<view class="nameright">测试用户</view>
						</view>
						<view class="userinfo1">
							<view class="nameleft">就诊时间</view>
							<view class="nameright">2024年04月02日</view>
						</view>
						<view class="userinfo1">
							<view class="nameleft">诊断结果</view>
							<view class="nameright">眼睛干涩</view>
						</view>
						<view class="fg"></view>
						<view class="userinfo2">
							<view class="buttonbox">
								<view class="button1" @click="show = true">Ai建议
									<fui-bottom-popup :show="show" @close="closePopup">
										<view class="fui-custom__wrap">
											<view class="fui-popup__container">
												<text class="fui-title">Ai建议</text>
									
												<text class="fui-descr">这是Ai给出的建议
												</text>
										
												<view class="fui-btn__box">
									
													<fui-button type="success" width="350rpx" height="80rpx" text="我已知晓" :margin="['0','16rpx']" @click="closePopup(2)"></fui-button>
												</view>
													
												<view class="fui-icon__close" @tap="show = false">
													<fui-icon name="close" :size="48"></fui-icon>
												</view>
											</view>
										</view>
									</fui-bottom-popup>
								</view>
							</view>
							
						</view>
						<view class="kb">
							
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
const show = ref(false);

const showPopup = (type) => {
	show.value = true
};

const closePopup = (type) => {
	show.value = false
};
</script>

<style>
.box{
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 500px;
    background: linear-gradient(to bottom, #5cd384, #ffffff);
}
.boxfirst{
	margin-top: -102%;
	width: 100%;
	height: 20px;
	/* background-color: #000000; */
}
	
.boxtow1{
	display: flex;
	flex-direction: column;
	align-items: center;
}
.boxtwo{
	margin-top: 3%;
	width: 100%;
	height:auto;
}
.boxyangshi{
	margin-left: 5%;
	width: 90%;
	height: 200px;
	background-color: #ffffff;
	border-radius: 10px;
	position: relative; /* 添加相对定位 */
}
.tagbox{
	position: absolute; /* 将定位方式改为绝对定位 */
	margin-top: 3%; /* 根据需求调整定位 */
	width: 100%;
	height: auto;
	/* background-color: #aaaaff; */
}
.tagbox1{
	display: flex;
  justify-content: space-between; /* 将两个文本块之间的空间均匀分布 */
  align-items: flex-start; /* 控制文本块在纵向上的对齐方式，这里设置为顶部对齐 */
}
.textleft{
	margin-left: 5%;
	font-size: 20px;
}
.textright{
	margin-top: 1%;
	font-size: 15px;
	font-weight: 300;
	margin-right: 5%;
	/* margin-right: 5%; */
	color: #666666;
}
.fg {
  width: calc(100% - 40px); /* 宽度为父容器宽度减去左右间距 */
  height: 1px; /* 设置高度为1像素 */
  margin-top: 10px;
  margin-bottom: 10px;
  margin-left: 20px;
  margin-right: 20px; /* 上下间距为10px，左右间距为20px */
  border-top: 1px solid #ccc; /* 设置顶部边框为1像素实线，颜色为浅灰色 */
  background: none; /* 移除背景色 */
}
.nameleft{
	float: left;
	margin-left: 5%;
	color: #999999;
	font-size: 15px;
}
.nameright{
	float: right;
	margin-right: 5%;
	color: #000000;
	font-size: 15px;
}
.userinfo1{
	/* // background-color: #2d80d9; */
	margin-top: 2%;
	width: 100%;
	height: 20px;
}
.userinfo2{
	margin-top: 2%;
	width: 100%;
	height: 30px;
}
.buttonbox{
	width: 90px;
	height: 15px;
	float: right;
	margin-right: 5%;
	/* background-color: #000000; */
}
.button1 {
    border: 2px solid #5cd384; /* 绿色边框 */
    border-radius: 10px; /* 圆角 */
    padding: 5px 10px; /* 按钮内边距 */
    background-color: transparent; /* 背景透明 */
    color: #000000; /* 黑色字体 */
    font-size: 14px; /* 字体大小 */
    cursor: pointer; /* 鼠标指针样式为手型 */
    text-align: center; /* 文本居中 */
}
.kb{
	margin-top: 5%;
	width: 100%;
	height: 200px;
}
/* 案例一 start*/
	.fui-popup__container {
		width: 100%;
		position: relative;
		display: flex;
		justify-content: center;
		flex-direction: column;
		padding: 24rpx 32rpx;
		box-sizing: border-box;
		/* margin-top: -20px; */
	}

	.fui-title {
		font-size: 30rpx;
		font-weight: bold;
		text-align: center;
		margin-top: 3%;
	}

	.fui-sub__title {
		/* #ifndef APP-NVUE */
		display: block;
		/* #endif */
		text-align: center;
		font-size: 24rpx;
		color: #7F7F7F;
		transform: scale(.9);
	}

	.fui-descr {
		font-size: 20px;
		font-weight: bold;
		padding-top: 64rpx;
	}

	.fui-sub__descr {
		font-size: 26rpx;
		color: #B2B2B2;
		padding: 32rpx 0;
	}

	.fui-btn__box {
		display: flex;
		justify-content: center;
		padding: 10rpx 0;
		box-sizing: border-box;
		margin-top: 10%;
	}

	.fui-icon__close {
		position: absolute;
		top: 24rpx;
		left: 24rpx;
	}

	/* 案例一 end*/

</style>
