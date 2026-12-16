<template>
	<view>
		<navbar titleText="医院导航" ></navbar>
	</view>
	
	<view>
		<view class="box">
			
		</view>
	
	</view>
	
	<view class="topbox">
		
	</view>
	
	<view class="panel">
	    <!-- 大盒子的上部 -->
	    <view class="header">
	      <text class="title">张家界市人民医院（沙堤院区）</text>
	    </view>
	
	    <!-- 分割线 -->
	    <view class="divider"></view>
	
	    <!-- 中部盒子 -->
	    <view class="content">
	      <!-- 左边文字区 -->
	      <view class="text-area">
	        <!-- 第一行电话信息 -->
	        <!-- <text class="phone">电话：
			<text class="phonecolor" @click="callPhone('0744-8288518')">0744-8288518</text> -->
			<!-- </text> -->
	        <!-- 第二行地址信息 -->
	        <text class="address">地址：张家界市永定区沙堤大道东侧</text>
			<view class="minibut" @click="openLocation1">导航</view>
			
	      </view>
	
	      <!-- 右边图片区 -->
	      <view class="image-area">
	        <!-- 这里填写图片内容 -->
	        <image src="../../static/shadi.jpg" class="image" ></image>


	      </view>
	    </view>
	
	    <!-- 分割线 -->
	    <view class="divider"></view>
	
	     <!-- 简介 -->
	        <div class="footer" @click="toggleDescription">
	              <text class="subtitle">公共交通路线</text>
	              <!-- <image :class="{ 'arrow-icon': true, 'rotate': showDescription }" src="../../static/images/ic_arrow_p.png"></image> -->
	            </div>
	    
	        <!-- 简介展开内容 -->
			<transition name="slide">
			  <view  class="description">
				公交：4、6、7路公交车可直达新院区
			  </view>
			</transition>

		  </view>
		  
		  <view class="panel1">
		      <!-- 大盒子的上部 -->
		      <view class="header">
		        <text class="title">张家界市人民医院（古庸院区）</text>
		      </view>
		  
		      <!-- 分割线 -->
		      <view class="divider"></view>
		  
		      <!-- 中部盒子 -->
		      <view class="content">
		        <!-- 左边文字区 -->
		        <view class="text-area">
		          <!-- 第一行电话信息 -->
		          <!-- <text class="phone">电话：
				  <text class="phonecolor" @click="callPhone('0744-8210150')">0744-8210150</text> -->
				  <!-- </text> -->
		          <!-- 第二行地址信息 -->
		          <text class="address">地址：张家界市永定区古庸路192号</text>
				  <view class="minibut" @click="openLocation">导航</view>
		        </view>
		  
		        <!-- 右边图片区 -->
		        <view class="image-area">
		          <!-- 这里填写图片内容 -->
		          <image src="../../static/guyon.jpg" class="image" ></image>
		  
		  
		        </view>
		      </view>
		  
		      <!-- 分割线 -->
		      <view class="divider"></view>
		  
		       <!-- 简介 -->
		          <div class="footer" @click="toggleDescription1">
		                <text class="subtitle">公共交通路线</text>
		                <!-- <image :class="{ 'arrow-icon': true, 'rotate': showDescription1 }" src="../../static/images/ic_arrow_p.png"></image> -->
		              </div>
		      
		          <!-- 简介展开内容 -->
		  		<transition name="slide">
		  		  <view  class="description">
		  			公交：2、6、7路公交车可直达古庸路院区
		  		  </view>
		  		</transition>
		  
		  	  </view>
		  
</template>

<script setup>
import { ref } from 'vue';

const openLocation = () =>{
	uni.openLocation({
		
	      latitude: 29.128683,
	      longitude: 110.483473,
	      name: '张家界市人民医院',
	      address: '湖南省张家界市永定区古庸路192号门诊楼5楼',
	});
}

const openLocation1 = () =>{
	uni.openLocation({
		
	      latitude: 29.182824,
	      longitude: 110.460351,
	      name: '张家界市人民医院(新)',
	      address: '湖南省张家界市永定区大庸桥道',
	});
}


</script>

<style lang="scss">
.minibut {
	margin-top: 20rpx;
	width: 180rpx;
	height: 60rpx;
	background-color: #328aee;
	display: flex;
	justify-content: center; /* 水平居中 */
	align-items: center; /* 垂直居中 */
	color: white;
	border-radius: 10rpx; /* 盒子圆角 */
	// font-weight: bold;
}



.rotate {
  transform: rotate(90deg);
}
.topbox{
	margin-top: -100%;
	width: 100%;
	height: 50rpx;
}

.box {
display: flex;
flex-direction: column; /* 垂直排列子元素 */
align-items: center; /* 垂直居中 */
justify-content: center; /* 水平居中 */
height: 500px;
background: linear-gradient(to bottom, #328aee, #ffffff);
}
/* 大盒子样式 */
.panel {
background-color: #ffffff;
border-radius: 20rpx; /* 盒子圆角 */
padding: 40rpx; /* 盒子内边距 */
margin: 0 30rpx; /* 左右各留出 30rpx 的空间 */
}
.panel1{
	
	background-color: #ffffff;
	border-radius: 20rpx; /* 盒子圆角 */
	padding: 40rpx; /* 盒子内边距 */
	margin: 30rpx 30rpx; /* 左右各留出 30rpx 的空间 */
}
/* 大盒子上部样式 */
.header {
text-align: left; /* 左对齐 */
padding-bottom: 20rpx;
}

.title {
font-weight: bold;
font-size: 30rpx; /* 标题字体大小 */
}

/* 分割线样式 */
.divider {
height: 1rpx; /* 分割线高度 */
background-color: #cccccc;
margin: 20rpx 0; /* 上下边距 */
}

/* 中部盒子样式 */
.content {
display: flex;
justify-content: space-between;
align-items: flex-start;
}

/* 左边文字区样式 */
.text-area {
flex: 1;
padding-right: 20rpx;
text-align: left; /* 左对齐 */
}

.phone,
.address {
	display: block; /* 确保每个文本块都在单独的行上 */
font-size: 30rpx; /* 文字大小 */
}
.phonecolor{
	color: #64ccff;
}
.image-area {
	width: 45%; /* 右侧图片区域宽度 */
	height: 100px; /* 设置容器高度 */
}

/* 图片样式 */
.image {
	width: 100%;
	height: 100%; /* 图片高度设置为容器高度的100% */
	border-radius: 6px; /* 图片圆角 */
	object-fit: cover; /* 图片填充方式，保持宽高比并填充容器 */
}

/* 简介样式 */
.footer {
  text-align: left; /* 左对齐 */
  padding-top: 10rpx;
  cursor: pointer; /* 鼠标指针 */
  display: flex;
  align-items: center;
}

.subtitle {
  font-weight: bold;
  font-size: 30rpx; /* 简介字体大小 */
  margin-right: 10rpx; /* 右侧间距 */
}

.arrow-icon {
  height: 32rpx;
  width: 32rpx;
  // background-color: #328aee;
  margin-left: auto; /* 将其推到右边 */
}



/* 简介展开内容样式 */
.description {
	text-indent: 0em; /* 设置首行缩进为2个字符的宽度 */
background-color: #f5f5f5; /* 背景色 */
padding: 20rpx; /* 内边距 */
border-radius: 10rpx; /* 圆角 */
margin-top: 10rpx; /* 上边距 */
}

/* Vue 过渡效果 */
.slide-enter-active,
.slide-leave-active {
transition: height 0.5s ease;
}

.slide-enter,
.slide-leave-to {
height: 0;
overflow: hidden;
}
</style>
