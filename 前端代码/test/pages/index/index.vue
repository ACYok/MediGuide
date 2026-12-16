<template>
	<view>
		<navbar :isHome="true"  />


		
		<!-- <wyb-button class="btn" width="190rpx" type="filled">纯色</wyb-button> -->
	</view>
	<view>
		<view class="box">
			
		</view>
	
	</view>
	
	
	<view class="boxtwoo">
		
		<view class="pngbox">
			<image class="box1" src="../../static/zjjxy-modified.png"></image>
		</view>
		
		
		<view class="boxbigfirst">
			<view class="but111">
				<view class="box3but">
					你好，User
				</view>
				<view class="fg">
					
				</view>
				<view class="boxbig2">
					<view class="left-box">
						<image class="ai" src='../../static/ai2.png' @click="ToPage('/pages/ai/index')"></image>
					</view>
					<view class="right-box">
						<image class="ai" src="../../static/cx2.png" @click="ToPage('/pages/examine/index')"></image>
					</view>
				</view>
				
				<view class="boxbig2">
					<view class="left-box">
						<image class="ai" src='../../static/pz1.png' @click="ToPage('/pages/Accompanying/index')"></image>
					</view>
					<view class="right-box">
						<image class="ai" src="../../static/yy.jpg" @click="ToPage('/pages/Registered/warning')"></image>
					</view>
				</view>
				
			</view>
			
		</view>
		
		
<!-- 		<view class="box2">
			<view class="box3">
				<view class="box3but">
					你好,User
				</view>
				<view class="fg">
					<view class="box4">
						<navigator url="/pages/ai/index">
							<image class="ai" src='../../static/ai1.png'></image>
						</navigator >
						<navigator url="/pages/examine/index">
							<image class="jc" src="../../static/cx1.png"></image>
						</navigator>
						
					</view>
				</view>
					<view class="box4">
						<navigator url="/pages/ai/index">
							<image class="ai" src='../../static/ai1.png'></image>
						</navigator >
						<navigator url="/pages/examine/index">
							<image class="jc" src="../../static/cx1.png"></image>
						</navigator>
						
					</view>
			</view>
			
		</view> -->
	</view>
			
	
	<view class="home">
		<!-- <view class="zjjxy">吉首大学</view> -->
		<button class="but"  @click="ToPage('/pages/user/login')">长辈模式</button>
	</view>
	<view class="boxtext1">
		<text class="text1">
			更多服务
		</text>
	</view>
	<view class="boxpng1">
		<view class="minibox" @click="ToPage('/pages/MoreList/HospitalInformation')">
			<view class="minibox1">
				<img class="minibox1-img" src="../../static/002_医院.png" alt="医院介绍">
			</view>
			<text>
				医院介绍
			</text>
		</view>
		<view class="minibox" @click="ToPage('/pages/MoreList/Location')">
			<view class="minibox1">
				<img class="minibox1-img" src="../../static/001_位置.png" alt="导航">
			</view>
			<text>
				来院导航
			</text>
		</view>
		<view class="minibox" @click="ToPage('/pages/MoreList/Visualization')">
			<view class="minibox1" >
				<img class="minibox1-img" src="../../static/001_搜索.png" alt="可视化">
			</view>
			<text>
				可视化导诊
			</text>
		</view>
		<view class="minibox" @click="ToPage('/pages/MoreList/Encyclopedia')">
			<view class="minibox1">
				<img class="minibox1-img" src="../../static/002_问诊.png" alt="百科">
			</view>
			<text>
				健康百科
			</text>
		</view>
	</view>
</template>

<script setup>
const ToPage = (url) => {
	uni.navigateTo({
		url:url
	});
}
</script>


<style lang="scss">

.box {
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  // align-items: flex-start; /* 顶部对齐 */
  height: 500px;
  background: linear-gradient(to bottom, #0073ee, #ffffff);
}
.boxtwoo{
	margin-top: -730rpx;
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
}
.pngbox{
	
}
.boxtext1{
	width: 100%;
	height: auto;
	padding-left: 6%;
	padding-top: 6%;
	padding-bottom: 4%;
	
}
.text1{
	font-size: 42rpx;
	font-weight: bold;
}
.boxpng1 {
	display: flex;
	justify-content: space-between;
	width: 100%;
	padding: 3% 20rpx; /* 上下内边距 3%，左右内边距 15rpx */
	box-sizing: border-box; /* 使内边距和边框不会增加元素的宽度 */
}

.minibox {
	flex: 1; /* 将剩余空间平均分配给每个子项 */
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
}

.minibox1 {
    display: flex;
	justify-content: center; /* 水平居中 */
	align-items: center; /* 垂直居中 */
	width: 50px;
	height: 50px;
	background-color: #ffffff;
	border-radius: 20rpx; /* 圆形 */
	margin-bottom: 10px; /* 间距 */
	background: linear-gradient(to bottom, #cdefff, #f5fcff); /* 浅蓝色的渐变 */
}
.minibox1-img {
    max-width: 80%; /* 图片最大宽度为 minibox1 的宽度 */
    max-height: 80%; /* 图片最大高度为 minibox1 的高度 */
}

.boxbigfirst{
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
	width: 100%;
	height: auto;
	// background-color: #272727;
}
.but111{
	// display: block;
	width: 90%;
	height: auto;
	// margin-top: 10px;
	margin-bottom: 0px;
	// margin-left: 20px;
	// margin-right: 20px;
	border-radius: 6px;
	background: #ffffff;
	box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* 浅灰色阴影 */

}
.boxbig2 {
	// margin-top: 30rpx;
	width: 100%;
	height: 330rpx;
	// background-color: #272727;
	display: flex;
	justify-content: center;
	align-items: center;
}

.left-box,
.right-box {
	margin: 0 10rpx; /* 适当调整间距 */
	display: flex;
	flex-direction: column;
	// margin-left: 5%;
	// margin-right: 5%;
	width: 45%; /* Adjust width as needed */
	height: 90%;
	// background-color: #328aee; /* Example background color */
}
// .box1 {
//   width: 90%;
//   height: 10px;
//   margin-top: 100px;
//   margin-bottom: 10px;
//   margin-left: 20px;
//   margin-right: 20px;
//   //上下间距为100px，左右间距为20px 
//   box-shadow: 0 4px 8px rgba(230, 230, 230, 0.5);
//   border-radius: 8px;
//   background: #ffffff;
// }
.box1{
  width: 120px;
  height: 25px;
  max-width: 100%;
  margin-top: 10px;
    margin-top: 10%;
    margin-bottom: 10px;

}
.box2 {
  width: 90%;
  height: 280px;
  margin-top: 10px;
  margin-bottom: 0px;
  margin-left: 20px;
  margin-right: 20px; /* 上下间距为100px，左右间距为20px */
  box-shadow: 0 4px 8px rgba(230, 230, 230, 0.5);
  border-radius: 8px;
  background: #ffffff;
}
.box3{
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: c/enter; /* 垂直居中 */
	justify-content: flex-start; /* 水平靠左 */
}
.box3but {
  margin-top: 40rpx;
  margin-left: 40rpx;
  font-size: 25px;
  font-family: "Microsoft YaHei", sans-serif; /* 使用微软雅黑字体 */
  color: #272727; /* 设置字体颜色 */
}
.fg {
  width: calc(100% - 40px); /* 宽度为父容器宽度减去左右间距 */
  height: 1px; /* 设置高度为1像素 */
  margin-top: 15px;
  margin-left: 20px;
  margin-right: 20px; /* 上下间距为10px，左右间距为20px */
  border-top: 1px solid #ccc; /* 设置顶部边框为1像素实线，颜色为浅灰色 */
  background: none; /* 移除背景色 */
}
.box4{
	display: flex;
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
}
.ai{
	// width: 150px;
	// height:150px;
	// margin-top: 25px;
	// margin-bottom: 0px;
	// margin-left: 10px;
	// margin-right: 10px; /* 上下间距为100px，左右间距为20px */
	// box-shadw: 0 4px 8px rgba(230, 230, 230, 0.5);
	border-radius: 6px;
	flex-grow: 1; /* 填满剩余空间 */
	max-width: 100%; /* 最大宽度 */
	height: auto; /* 自适应高度 */
	// background: #328aee;
	
}
.jc{
	width: 150px;
	height:150px;
	margin-top: 25px;
	margin-bottom: 0px;
	margin-left: 10px;
	margin-right: 10px; /* 上下间距为100px，左右间距为20px */
	box-shadow: 0 4px 8px rgba(230, 230, 230, 0.5);
	border-radius: 8px;
	background: #4f9af0;
	
}


.home {
	margin-top: 120rpx;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  // background: linear-gradient(to bottom, #328aee, #ffffff);
}

.but {
  margin-top: -10%; /* 自定义垂直位置 */
  display: inline-block;
  padding: 5px 0; /* 保持垂直方向的padding */
  width: 90%; /* 设置宽度为100% */
  margin-right:20px;
  margin-left:20px; /* 左右间距为20px */
  background-color: #328aee; /* 蓝色背景 */
  color: #fff; /* 白色文字 */
  border-radius: 8px; /* 圆角 */
  box-shadow: 0 4px 8px rgba(50, 138, 238, 0.5); /* 阴影 */
  text-decoration: none;
  font-size: 19px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease; /* 平滑过渡效果 */
}





</style>