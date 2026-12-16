<template>  
    <view>  
        <navbar titleText="Ai问诊"/>  
    </view> 
	
	<scroll-view scroll-y="true" >
		<view>
			<view>
			    <view class="box">
					<view class="newbox0">
						<view class="firstbox">
							<view class="textleft">智慧诊疗</view>
							<navigator url="/pages/ai/ailist" class="tiaozhuan">
								<view class="firsttextright">查看记录</view>
							</navigator> 
						</view>
						<view class="twobox">
							<view class="textfrequency">2</view>
							<view class="textfre">次</view>
						</view>
						<view class="threebox">
							<view class="textthree">
								已完成问诊
							</view>
						</view>
						
					</view>
			        <image class="zhiding" src='../../static/logo1.png'></image>  
			        <view class="button" v-show="!showNewBox"> <!-- 使用 v-show 控制按钮显示与隐藏 -->
			            <view class="mybut" @click="showNewBox = true">开始问诊</view> <!-- 点击按钮显示新盒子 -->
			        </view>
			
			</view>
				<view id="newBox" v-show="showNewBox" class="mynewbox"> <!-- 使用 v-show 控制新盒子显示与隐藏 -->
					<view class="newboxxx">
						
						<view class="textxx">请确认本次问诊人信息：</view>
						<view class="textxx1">问诊人：测试用户，男，18岁</view>
						
					</view>
					<view class="buttqr">
						<view class="fnbutt" @click="showwr = true" v-show="!showwr">确认</view>
					</view>
					<view class="buttqr1" v-show="showwr">
						<view class="dialog2">
							<view class="word2">确认</view>
						</view>
					</view>
					<view class="newboxwr" v-show="showwr">
						<view class="textxx">请注意：</view>
						<view class="textxx1">Ai问诊结果仅供参考，如有不适，请前往线下就医</view>
					</view>
					<view class="buttqr" v-show="showwr">
						<view class="fnbutt" v-show="showwr && !showxz" @click="showxz = true">确认</view>
					</view>
					<view class="buttqr1" v-show="showwr && showxz">
						<view class="dialog2">
							<view class="word2">确认</view>
						</view>
					</view>
					
					
					<view class="newboxxz" v-show="showxz">
						<view class="textxx1">请描述或选择你的症状、疾病</view>
						
					</view>
					<view class="buttjbxz" v-show="showxz && !cxsj">
						<view class="jbright" @click="handleClick('感冒不适')">
							感冒不适
						</view>
						<view class="jbleft" @click="handleClick('紫外晒伤')">
							紫外晒伤
						</view>
						<view class="jbcenter" @click="handleClick('眼睛干涩')">
							眼睛干涩
						</view>
					</view>
					<view class="buttjbxz" v-show="showxz && !cxsj">
						<view class="jbright" @click="handleClick('肠胃消化')">
							肠胃消化
						</view>
						<view class="jbleft" @click="handleClick('运动损伤')">
							运动损伤
						</view>
						<view class="jbcenter" @click="handleClick('咽喉不适')">
							咽喉不适
						</view>
					</view>
					<view class="buttqr1" v-show="cxsj">
						<view class="dialog2">
							<view class="word2">{{ selectedWord }}</view>
						</view>
					</view>
					<view class="newboxxz" v-show="cxsj">
						<view class="textxx1">请问症状持续多久了</view>
						
					</view>
					<view class="buttjbxz" v-show="cxsj && !time">
						<view class="jbright" @click="timeClick('三天内')">
							三天内
						</view>
						<view class="jbleft" @click="timeClick('一周')">
							一周
						</view>
						<view class="jbcenter" @click="timeClick('一个月')">
							一个月
						</view>
					</view>
					<view class="buttqr1" v-show="time">
						<view class="dialog2">
							<view class="word2">{{ selectedTime }}</view>
						</view>
					</view>
					<view class="finallyxz" v-show="time">
						<view class="textxx">请确认信息</view>
						<view class="userinfo">
							<view class="nameleft">
								就诊人
							</view>
							<view class="nameright">
								测试用户，男，18岁
							</view>
						
						</view>
						<view class="userinfo1">
							<view class="nameleft">
								申请人
							</view>
							<view class="nameright">
								测试用户
							</view>
						</view>
						<view class="userinfo1">
							<view class="nameleft">
								选择症状、疾病
							</view>
							<view class="nameright">
								{{ selectedWord }}
							</view>
						</view>
						<view class="userinfo1">
							<view class="nameleft">
								症状持续时间
							</view>
							<view class="nameright">
								{{ selectedTime }}
							</view>
						</view>
						
					</view>
					<view class="newboxwrfinally" v-show="time">
						<view class="textxx">请注意：</view>
						<view class="textxx1">1.以上信息将会被提供给Ai，用于智能分析，点击确定则视为你已同意</view>
						<view class="textxx1">2.Ai问诊结果仅供参考，如有不适，请前往线下就医</view>
					</view>
					<view class="buttqr" v-show="time">
						<view class="fnbutt" v-show="time && !ai" @click="handlefinally">
							确认信息
							<!-- <fui-backdrop :show="show" closable @click="close"></fui-backdrop> -->
						</view>
						<!-- 这是一个遮罩层 -->
						<fui-backdrop :show="show" :closable="true" @click="handleclose($event)">
							<!-- <fui-dialog :show="show2" :content="content" maskClosable @click="onClick" @close="onClose"></fui-dialog> -->
							<!-- 这是加载盒子 -->
							<view class="boxloding">
								<view class="boxloding1">
									<view class="boxloding2">
										<text class="lo">上传中...</text>
									</view>
									<view class="boxloding3" >
										<text class="lo1">正在为您处理信息，请稍后</text>
									</view>
									<view class="boxloding4">
										<text class="lo4"> {{ progress }}%</text>
									</view>
									
								</view>
								
								<view class="box1" >
								  <view class="progress-bar" v-if="loading">
								    <view class="progress" :style="{ width: progress + '%' }">
								      <!-- <text class="progress-text"></text> -->
								    </view>
								  </view>
								</view>
								<view class="boxloding5">
									<view class="boxloding5com">
										就诊人
									</view>
									<view class="boxloding5com1">
										测试用户
									</view>
									<view class="boxloding5png">
											<image v-if="Box1PngTrue" src="../../static/icon/b5e.png" class="spin"></image>
											<image v-if="!Box1PngTrue" src="../../static/icon/l.png" class="full-image"></image>
									</view>
								</view>
								<view class="boxloding5">
									<view class="boxloding5com">
										就诊时间
									</view>
									<view class="boxloding5com1">
										2024年04月02日
									</view>
									<view class="boxloding5png">
										<image src="../../static/icon/b5e.png" class="spin" v-if="Box2PngTrue"></image>
										<image src="../../static/icon/l.png" class="full-image" v-else ></image>
									</view>
								</view>
								<view class="boxloding5">
									<view class="boxloding5com">
										症状表现
									</view>
									<view class="boxloding5com1">
										{{selectedWord}}
									</view>
									<view class="boxloding5png">
										<image src="../../static/icon/b5e.png" class="spin" v-if="Box3PngTrue"></image>
										<image src="../../static/icon/l.png" class="full-image" v-else ></image>
									</view>
								</view>
								<view class="boxloding6">
									<view class="boxloding6png">
										<view class="boxloding6png1">
											<view class="boxloding6png1text">
												Ai祝您早日康复
											</view>
										</view>
									</view>
								</view>
							</view>

						</fui-backdrop>
						<!-- <fui-dialog :show="show2" title="上传中" content="这是一个上传示例！" :buttons="buttons" @click="handleclose1"></fui-dialog> -->
						<fui-toast ref="toast2">
							<view class="fui-toast__custom">
								<fui-icon name="checkbox" color="#fff"></fui-icon>
								<text class="fui-toast__txt">操作完成 即将跳转</text>
							</view>
						</fui-toast>
						
						

					</view>
					
					<view class="kb">
						
					</view> 
				</view>
			
			</view> 
		</view>
	</scroll-view>
	
	
	

</template>  
  
<script setup>
import { ref } from 'vue';

const toast2 = ref(null);

const selectedWord = ref('');
const selectedTime = ref('')
const showNewBox = ref(false);
const showwr = ref(false);
const showxz = ref(false);
const cxsj = ref(false);
const time = ref(false);
const ai = ref(false);
const show = ref(false);
const true1 = ref(true);
const show2 = ref(false);
const content = ref('这是一个弹窗内容')

const Box1PngTrue = ref(true)
const Box2PngTrue = ref(true)
const Box3PngTrue = ref(true)

const progress = ref(0);
const loading = ref(false);
let intervalId;

const simulateProgress = () => {
  intervalId = setInterval(() => {
    progress.value += 1; // 每次增加1%
    if (progress.value >= 33 && progress.value < 34) {
      // 触发33%事件
      triggerEventBox1Png();
    }
    if (progress.value >= 66 && progress.value < 67) {
      // 触发66%事件
      triggerEventBox2Png();
    }
    if (progress.value >= 99 && progress.value < 100) {
      // 触发99%事件
      triggerEventBox3Png();
      const options = {};
      toast2.value.show(options);
      // 使用 setTimeout 来延时执行跳转页面操作
      setTimeout(() => {
        redirectToPageAndCloseCurrent('/pages/ai/ailist');
      }, 2500);
    }
    if (progress.value >= 100) {
      clearInterval(intervalId);
    }
  }, 50); // 每20毫秒增加一次进度
};


//页面跳转
const redirectToPageAndCloseCurrent = (url) => {
  uni.reLaunch({
    url: url
  });
};

const triggerEventBox1Png = () => {
	Box1PngTrue.value = false
};

const triggerEventBox2Png = () => {
	Box2PngTrue.value = false
};

const triggerEventBox3Png = () => {
	Box3PngTrue.value = false
}


const handleClick = (word) => {
  cxsj.value = true;
  handleWordClick(word);
};

const handleWordClick = (word) => {
  selectedWord.value = word;
};

const timeClick = (selectedTimeValue) => {
	time.value = true;
	handletime(selectedTimeValue)
};

const handletime = (selectedTimeValue) => {
	selectedTime.value = selectedTimeValue
};
const handlefinally = () => {
  ai.value = true;
  show.value = true;
  show2.value = true;
  
  // 延时器
  // setTimeout(() => {
  //   show.value = false;
  // }, 2000);
	loading.value = true;
	progress.value = 0;
	simulateProgress();
};

const handleclose = (event) => {
  event.preventDefault(); // 阻止默认行为，即滑动
  show.value = false;
  true1.value = false;
}
const handleclose1 = () => {
	show2.value = false;
	show.value = false;
}


</script> 
  
<style lang="scss">  
// .loader {
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     width: 100px; /* 设置容器宽度 */
//     height: 100px; /* 设置容器高度 */
// }
//图片切换效果


.spin {
	width: 90%; /* 图片宽度占满父元素 */
	height: 90%; /* 图片高度占满父元素 */
	object-fit: cover; /* 图片按比例缩放填充 */
    animation: spin 2s linear infinite; /* 设置自旋转动画 */
	transition: opacity 0.5s ease;
}

@keyframes spin {
    from {
        transform: rotate(0deg); /* 初始角度为0度 */
    }
    to {
        transform: rotate(360deg); /* 最终角度为360度，即一圈 */
    }
}
.full-image {
    width: 90%; /* 图片宽度占满父元素 */
    height: 90%; /* 图片高度占满父元素 */
    object-fit: cover; /* 图片按比例缩放填充 */
	transition: opacity 0.5s ease;
}
.boxloding {
  display: block;
  width: 80%;
  height: 600rpx;
  margin-top: 10px;
  margin-bottom: 0px;
  margin-left: 20px;
  margin-right: 20px;
  border-radius: 20px;
  background: #ffffff;
}

.boxloding1 {
  width: 100%;
  height: 130rpx;
  // background-color: #000000;
  position: relative; /* 确保内部绝对定位的元素相对于此盒子进行定位 */
}

.boxloding2 {
  margin-top: 40rpx;
  margin-left: 5%;
  width: 150rpx;
  height: 50rpx;
  // background-color: #2d80d9;
  position: absolute; /* 相对于 .boxloding1 进行定位 */
}

.lo {
  font-size: 35rpx;
}
.lo1{
	font-size: 25rpx;
	color: #999999;
}

.boxloding3 {
  width: 380rpx;
  height: 40rpx;
  // background-color: #f6fcff;
  position: absolute; /* 相对于 .boxloding1 进行定位 */
  top: calc(40rpx + 50rpx + 0px); /* 设置为 .boxloding2 的高度加上间距 */
  left: 5%; /* 相对于 .boxloding1 左边的距离 */
  right: 5%; /* 相对于 .boxloding1 右边的距离 */
}
 
.boxloding4 {
  width: 80rpx;
  height: 80rpx;
  // background-color: #f6fcff;
  position: absolute; /* 相对于 .boxloding1 进行定位 */
  top: 40rpx; /* 距离顶部距离 */
  right: 55rpx; /* 靠右对齐 */
}
.lo4 {
	font-size: 38rpx;
	color: #0f8eff;
	font-weight: 600;
  line-height: 80rpx; /* 设置与容器高度相同的行高 */
  text-align: center; /* 文字水平居中 */
}
.boxloding5 {
	position: relative; /* 相对定位 */
    display: flex;
	flex-direction: column; /* 垂直排列子元素 */
    width: 100%;
    height: auto;
    // background-color: #000000;
    
}

.boxloding5com {
	color: #999999;
	font-size: 25rpx; /* 设置一个基础的字体大小 */
    // background-color: #0f8eff;
    width: auto;
    height: auto;
    margin-left: 5%;
    margin-top: 15rpx;
    // font-size: 1.5em; /* 使用 em 单位设置字体大小 */
}
.boxloding5com1{
	
	font-size: 33rpx; /* 设置一个基础的字体大小 */
	// background-color: #ffaa00;
	width: auto;
	height: auto;
	margin-left: 5%;
	margin-top: 10rpx;
	margin-bottom: 10rpx;
	// font-size: 1.5em; /* 使用 em 单位设置字体大小 */
}
.boxloding5png {
    position: absolute; /* 绝对定位 */
    top: 30rpx;
    right: 0; /* 将图片放置在右侧 */
    margin-right: 20px; /* 或者使用右边距 */
	height: 50rpx;
	width: 50rpx;
	// background-color: #000000;
}
.boxloding6 {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: auto;
    // background-color: #000000;
}

.boxloding6png {
    height: auto;
    width: 100%;
}

.boxloding6png1 {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 90%;
    height: 60rpx;
    margin: auto;
    margin-top: 10rpx;
    margin-bottom: 10rpx;
    border-radius: 8px;
    background: #e1fff3;
}

.boxloding6png1text {
    /* 可以保持为空，或者添加其他样式 */
	font-size: 25rpx;
	color: #333333;
}




.box{
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
    align-items: center; /* 垂直居中 */
    // justify-content: center; /* 水平居中 */
    // align-items: flex-start; /* 顶部对齐 */
    height: 500px;
    background: linear-gradient(to bottom, #328aee, #ffffff);
}
.newbox0{
	margin-top: 25%;
	width: 90%;
	height: 135px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.firstbox {
  display: flex;
  justify-content: space-between; /* 将两个文本块之间的空间均匀分布 */
  align-items: flex-start; /* 控制文本块在纵向上的对齐方式，这里设置为顶部对齐 */
  margin-top: 5%;
  height: auto;
  width: 100%;
}
.tiaozhuan{
	width: 20%;
	margin-right: 5%;
}
.twobox{
	display: flex;
	margin-top: 1%;
	height: auto;
	width: 100%;
}
.threebox{
	display: flex;
	margin-top: 1%;
	height: 15px;
	width: 100%;
}
.textleft{
	font-size: 18px;
	font-weight: 600;
	margin-left: 5%;
	margin-right: 5%;
}
.firsttextright {
  font-size: 15px;
  font-weight: 300;
  margin-left: 15%;
  // margin-right: 5%;
  color: #666666;
  
}
.textfrequency{
	// float: left;
	margin-top: 0%;
	margin-left: 5%;
	font-size: 40px;
	font-weight: 600;
}
.textfre{
	margin-top: 5%;
	margin-left: 2%;
	font-size: 20px;
	font-weight: 600;
}
.textthree{
	float: left;
	margin-left: 5%;
	font-size: 13px;
	color: #a6a6a6;
	font-weight: 600;
}
.zhiding{
    width: 90%;
    height: 34%;
    max-width: 100%;
    margin-top: 3%;
    border-radius: 15px;
    // margin-bottom: 10px;
}

.button{
    margin-top: 5%;
    width: 100%;
    height: 10%;
}
.mybut {
    float: right;
    margin-right: 5%;
    width: 150px;
    height: 50px;
    background-color: #ffffff; /* 白色背景 */
    border: 2px solid #328aee; /* 蓝色边框 */
    border-radius: 30px; /* 圆角 */
    text-align: center; /* 文本居中 */
    line-height: 50px; /* 垂直居中 */
    color: #2d80d9;
    text-decoration: none;
    font-size: 20px;
    font-weight: 600;
    font-family: "Microsoft YaHei", sans-serif; /* 指定字体为微软雅黑 */
}
.mynewbox {
    margin-top: -16%; /* 适当调整间距 */
    width: 100%; /* 适当调整宽度 */
    height: auto; /* 自适应高度 */
    overflow: auto; /* 控制内容溢出 */
    display: flex; /* 使用 Flexbox 布局 */
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
	flex-direction: column; /* 垂直排列子元素 */
}


.newboxxx{
	
	width: 90%;
	height: 100px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.textxx{
	float: left;
	margin-top: 5%;
	margin-left: 5%;
	font-size: 18px;
	font-weight: 600;
}
.textxx1{
	float: left;
	margin-top: 3%;
	margin-left: 5%;
	margin-right: 5%;
	font-size: 18px;
	// font-weight: 600;
}
.buttqr{
	margin-top: 5%;
	width: 100%;
	// height: 60px;
}
.fnbutt{
	float: right;
	margin-right: 5%;
	width: 150px;
	height: 50px;
	background-color: #ffffff; /* 白色背景 */
	border: 2px solid #328aee; /* 蓝色边框 */
	border-radius: 30px; /* 圆角 */
	text-align: center; /* 文本居中 */
	line-height: 50px; /* 垂直居中 */
	color: #2d80d9;
	text-decoration: none;
	font-size: 20px;
	font-weight: 600;
	font-family: "Microsoft YaHei", sans-serif; /* 指定字体为微软雅黑 */
}

.newboxwr{
	margin-top: 5%;
	width: 90%;
	height: 120px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.newboxxz{
	margin-top: 5%;
	width: 90%;
	height: 50px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.word2 {
	right: 3px;
	min-width: 20px;
	max-width: 240px;
	background: rgba(0, 170, 255, 1.0);
	-webkit-border-radius: 5px;
	-moz-border-radius: 5px;
	border-radius: 5px;
	font-size: 18px;
	color: #ffffff;
	word-break: break-word;
	position: relative;
	padding: 10px 14px;
	float: left;
}
.word2::before {
	content: "";
	position: absolute;
	width: 0;
	height: 0;
	right: -12px;
	top: 12px;
	border: 6px solid;
	border-color: transparent transparent transparent rgba(0, 170, 255, 1.0);
}
.dialog2 {
	/* 右边儿的对话框 */
	margin: 5px 3px;
	float: right;
	clear: both;
}
.buttqr1{
	margin-top: 3%;
	margin-right: 10%;
	width: 100%;
	// height: 60px;
}
.buttjbxz {
  margin-top: 5%;
  width: 100%;
  text-align: center; /* 让内联元素在父容器内居中 */
}

.jbright,
.jbleft,
.jbcenter {
  display: inline-block; /* 将按钮设为内联块级元素 */
  width: 120px;
  height: 50px;
  margin: 0 5px; /* 设置按钮之间的间距 */
  background-color: #ffffff;
  border: 2px solid #328aee;
  border-radius: 30px;
  text-align: center;
  line-height: 50px;
  color: #2d80d9;
  text-decoration: none;
  font-size: 16px;
  font-weight: 100;
  font-family: "Microsoft YaHei", sans-serif;
}
.kb{
	margin-top: 5%;
	width: 100%;
	height: 200px;
}
.finallyxz{
	margin-top: 5%;
	width: 90%;
	height: 190px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.userinfo{
	// background-color: #2d80d9;
	margin-top: 15%;
	width: 100%;
	height: 20px;
}
.nameleft{
	float: left;
	margin-left: 5%;
	color: #999999;
}
.nameright{
	float: right;
	margin-right: 5%;
	color: #000000;
}
.userinfo1{
	// background-color: #2d80d9;
	margin-top: 3%;
	width: 100%;
	height: 20px;
}
.newboxwrfinally{
	margin-top: 5%;
	width: 90%;
	height: 180px;
	background-color: #f6fcff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */

}
.fui-toast__custom {
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
}

.fui-toast__txt {
	font-size: 32rpx;
	color: #FFFFFF;
	padding-top: 12rpx;
	display: block;
}

.box1 {
	margin-top: 5rpx;
  width: 100%;
  height: 50rpx;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
}

.progress-bar {
  width: 90%; /* 进度条宽度 */
  height: 17rpx; /* 进度条高度 */
  background-color: #e0f2f1; /* 进度条背景颜色 */
  border-radius: 10px; /* 圆角半径 */
  overflow: hidden; /* 隐藏溢出部分 */
  position: relative; /* 相对定位 */
}

.progress {
  height: 100%;
  background-color: #328aee; /* 进度条颜色 */
  border-radius: 10rpx; /* 圆角半径 */
  transition: width 0.2s ease; /* 渐变效果 */
}

.progress-text {
  position: absolute; /* 绝对定位 */
  top: 50%; /* 上边距50% */
  left: 50%; /* 左边距50% */
  transform: translate(-50%, -50%); /* 居中 */
  color: #fff; /* 文本颜色 */
}
</style>
