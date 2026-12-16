<template>
	
	<!-- 弹出层 -->
	<fui-bottom-popup :show="show" @close="closePopup">
		<view class="fui-custom__wrap">
			<view class="fui-popup__container">
				<text class="fui-title">就诊陪护服务内容</text>
	
				<text class="fui-descr">
					1.陪同患者前往医院就诊。
					</text>
				<text class="fui-descr">
					2.协助患者完成挂号、排队等手续。
				</text>
				<text class="fui-descr">
					3.提供必要的情绪支持和安抚。
				</text>
				<text class="fui-descr">
					4.在医疗过程中提供必要的协助，如携带必需品、照顾患者需求等。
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
	
	<!-- 弹窗 -->
	<fui-dialog :show="showDialog" content="请先阅读并同意《用户协议》与 《服务协议》" maskClosable @click="onClick"
				@close="onClose" :buttons="buttons"></fui-dialog>
	
			<!-- <fui-dialog :show="visible" title="提示" content="我是自定义的对话框！" :buttons="buttons" @click="onTap"></fui-dialog> -->
	
	<view>  
        <navbar titleText="填写订单" color="#fffff"/>  
    </view> 
	
	<!-- 渐变效果盒子 -->
	<view>
		<view class="box">
			
		</view>
	
	</view>
	
	<!-- 主盒子 -->
	<view>
	
		
		<view class="boxbigfirst">
			
			<!-- <view class="but111"> -->
				<view class="but111">
				    <view class="step-status">
				      <view class="step-item" :class="{ active: currentStep === 0 }" >
						  <text :style="{ color: currentStep === 1 ? '#5cd384' : '', fontWeight: currentStep === 1 ? 'bold' : '' }">填写订单</text>
					  </view>
				        <view class="step-item" :class="{ active: currentStep === 1 }" >专人服务</view>
				            <view class="step-item" :class="{ active: currentStep === 2 }" >服务完成</view>
				      <!-- <view class="step-item">步骤四</view> -->
				    </view>
				</view>
			<!-- </view> -->
			
<!-- 			<view class="bigfirstbox">
				
			</view> -->
			<!-- 填写订单盒子 -->
			<view class="boxtwotwo" v-show="form1">
				<view class="boxtwo">
					<fui-list-cell  arrow :bottomLeft="0" @click="showPopup" radius="10px">
						<view class="fui-list__item">
							<view class="fui-align__center">
								<image class="fui-list__icon" src="../../static/表单.png" mode="widthFix">
								</image>
								<text style="font-size: 35rpx;font-weight: bold;">陪诊服务</text>
							</view>
							<text class="fui-text__explain1">服务内容</text>
						</view>
					</fui-list-cell>
				</view>
					
				
				<view class="konwbox">
					<view class="boxtwo1">
						
					
						
						<fui-list-cell radius="6px" arrow >
							<view class="fui-list__item" @click="openModal">
								<text>就诊医院</text>
								<text class="fui-text__explain">{{radiovalue}}</text>
							</view>
						</fui-list-cell>
						<fui-list-cell radius="4px" arrow>
							<view class="fui-list__item" @click="open">
								<text>就诊时间</text>
								<text class="fui-text__explain" v-if="!time">请选择就诊时间</text>
								<text class="fui-text__explain" v-else>{{time}}</text>
							</view>
						</fui-list-cell>
						<fui-input  label="姓名" v-model="formData.name" inputBorder text-align="right"  placeholder="请输入您的姓名" ></fui-input>
					
						<fui-input label="联系电话" v-model="formData.phone" text-align="right" inputBorder  placeholder="请输入您的联系电话" @blur="thephone"></fui-input>
					
					
						<fui-input label="接送地址" v-model="formData.address" text-align="right" inputBorder  placeholder="请输入您的接送地址"></fui-input>
					</view>
				</view>
				
				
			</view>
			
						<!-- 填写订单盒子 -->
			
			<!-- 中间盒子 -->
			<view class="boxtwotwo" v-show="!form1">
				<view class="boxtwo">
					<view class="testbox">
						<view class="fui-list__item1">
							<view >
								
								
								<text style="font-size: 35rpx;font-weight: bold;">服务进行中</text>
							</view>
							<text class="fui-text__explain2">已安排服务专员，将在约定时间进行服务</text>
						</view>
					</view>
				</view>
				<view class="konwbox">
					<view class="boxtwo1" >
						<fui-list-cell   :bottomLeft="0"  radius="10px">
							<view class="fui-list__item1">
								<view >
									
									<!-- <image class="fui-list__icon" src="../../static/表单.png" mode="widthFix"> -->
									<!-- </image> -->
									<text style="font-size: 35rpx;font-weight: bold;">服务专员</text>
								</view>
								<!-- <text class="fui-text__explain2">已安排服务专员，将在约定时间进行服务</text> -->
							</view>
						</fui-list-cell>
					</view>
					<view class="boxtwo1">
						<fui-list-cell  arrow :bottomLeft="0" radius="10px" @click="callPhone('12345678')">
							<view class="fui-list__item">
								<view class="fui-align__center">
									<image class="fui-list__icon" src="../../static/企业微信.png" mode="widthFix">
									</image>
									<text style="font-size: 30rpx;">测试陪护师</text>
								</view>
								<text class="fui-text__explain1">联系电话</text>
							</view>
						</fui-list-cell>
					</view>
					
					
					

				</view>
				
				<view class="boxtwo">
					<view class="testbox">
						<view class="fui-list__item1">
							<view >
								
								
								<text style="font-size: 35rpx;font-weight: bold;">订单详情</text>
							</view>
							<view class="container">
							  <view class="left">
							    <text>预约服务</text>
							  </view>
							  <view class="right">
							    <text>就医陪诊</text>
							  </view>
							</view>
							<view class="container">
							  <view class="left">
							    <text>就诊医院</text>
							  </view>
							  <view class="right">
							    <text>{{radiovalue}}</text>
							  </view>
							</view>
							<view class="container">
							  <view class="left">
							    <text>期望就诊时间</text>
							  </view>
							  <view class="right">
							    <text>{{time}}</text>
							  </view>
							</view>
							<view class="container">
							  <view class="left">
							    <text>就诊人</text>
							  </view>
							  <view class="right">
							    <text>{{formData.name}}</text>
							  </view>
							</view>
							<view class="container">
							  <view class="left">
							    <text>联系电话</text>
							  </view>
							  <view class="right">
							    <text>{{formData.phone}}</text>
							  </view>
							</view>
							<view class="container">
							  <view class="left">
							    <text>接送地址</text>
							  </view>
							  <view class="right">
							    <text>{{formData.address}}</text>
							  </view>
							</view>

						</view>
					</view>
				</view>
			</view>
			
			
			<view class="box21" v-show="form1">
				<view class="checkbox-container">
				      <checkbox-group @change="toggleAgreed">
				            <checkbox value="agreed" :checked="agreed"></checkbox>
				          </checkbox-group>
				      <text class="checkbox-label">我已阅读并同意</text>
				      <text class="link-text" @click="navigateToUserAgreement">《用户协议》</text>
				      <text class="text-separator">和</text>
				      <text class="link-text" @click="navigateToServiceAgreement">《隐私条款》</text>
				    </view>
			</view>
			

			
			</view>
			<view class="bottom-button" v-show="form1">
				  
			      <fui-button type="success"  v-if="agreed" @click="changeStep(1)">确认下单</fui-button>
				  <fui-button type="success" @click="showDialog1" background="#83dea7" v-else>确认下单</fui-button>

			</view>
			<!-- 时间选择器 -->
			<view>
				<uv-datetime-picker 
					ref="datetimePicker" 
					v-model="value" 
					mode="datetime" 
					:minDate="1587524800000" 
					:maxDate="1786778555000" 
					@confirm="confirm">
				</uv-datetime-picker>
				
			</view>
			
			<view>
			    <uv-modal ref="modal" title="请选择医院"
			    @confirm="confirm12"
			    >
			    
				 <uv-radio-group 
				 		v-model="radiovalue" 
				 		placement="column" 
				 		iconPlacement="right">
						<view class="radiobox">
							<uv-radio name="张家界市人民医院沙堤院区" label="张家界市人民医院沙堤院区" labelSize="28rpx"></uv-radio>
						</view>
				 		<view class="radiobox">
				 			<uv-radio name="张家界市人民医院古庸院区" label="张家界市人民医院古庸院区" labelSize="28rpx"></uv-radio>
				 		</view>
				 		
				 	</uv-radio-group>
								
			    </uv-modal>
			    
			  </view>
		
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { timeFormat } from '@/uni_modules/uv-ui-tools/libs/function/index.js';
const show = ref(true);
const form1 = ref(true)
const formData = ref({
  name: '',
  phone: '',
  address: ''
});

const ToPage = (url) => {
	uni.navigateTo({
		url:url
	});
}

//步骤选择
const currentStep = ref(0);

const changeStep = (index) => {
  currentStep.value = index;
  form1.value = false;
  
};

//拨打电话
const callPhone = (tel) =>{
	console.log(tel);
		uni.makePhoneCall({
			phoneNumber: tel
	})
}


const formdata1 = () => {
	console.log(formData.value.name);
	console.log(formData.value.phone);
	console.log(formData.value.address);
	
}

const thephone = () => {
	console.log(formData.value.phone);
}

const radiovalue= ref('张家界市人民医院沙堤院区')

//时间
const value = ref(Date.now());
const datetimePicker = ref(null);

const open = () => {
  datetimePicker.value.open();
};

const time = ref('')

const confirm = (e) => {
  console.log('confirm', e);
  time.value = timeFormat(e.value,'yyyy年mm月dd日 hh时MM分')
  
};

//
// const content123 = '<p style="max-height:30px;overflow:auto;">空山新雨后<br>天气晚来秋空山</p>';

const openModal = () => {
  modal.value.open();
};

const confirm12 = () => {
  console.log('点击确认按钮');
};


const modal = ref(null);



const showDialog = ref(false)
const buttons=[{
	//按钮文本
	text: '取消',
	//按钮字体颜色，可选
	color: '#333'
}, {
	//按钮文本
	text: '确定',
	//按钮字体颜色
	color: '#09be4f'
}]

const showDialog1 = () =>{
	if(agreed.value == false){
		showDialog.value = true;
	}
	
} 

const onClick = () => {
	showDialog.value = false;
}

const onClose = () => {
	showDialog.value = false;
}

const onTap = () => {
	showDialog.value = false;
}

const agreed = ref(false); // 默认未同意协议

const toggleAgreed = () => {
  console.log("toggleAgreed method called");
  agreed.value = !agreed.value;
  // console.log(agreed.value); // 打印 agreed 的值
};


const navigateToUserAgreement = () => {
  // 点击用户协议时的跳转逻辑
  ToPage('/pages/Agreement/user');
  
};

const navigateToServiceAgreement = () => {
  // 点击服务协议时的跳转逻辑
  ToPage('/pages/Agreement/article');
};

const showPopup = (type) => {
	show.value = true
};

const closePopup = (type) => {
	show.value = false
};
</script>

<style>
.container {
	margin-top: 20rpx;
  display: flex;
  justify-content: space-between;
}

.left, .right {
  display: flex; /* 将 left 和 right 设置为 flex 布局 */
  align-items: center; /* 垂直居中对齐 */
}
.left text {
  color: #333; /* 左侧文本颜色 */
  font-size: 30rpx; /* 左侧文本字体大小 */
}

.right text {
  color: #333; /* 右侧文本颜色 */
  font-size: 30rpx; /* 右侧文本字体大小 */
  font-weight: bold;
}

.testbox {
	background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20px; /* 设置内边距为 20 像素 */
}


.yyxz {
  /* 样式自行调整 */
}

.hospital-item {
  margin-bottom: 10px;
}

input[type="radio"] {
  margin-right: 5px;
}


.box21{
	margin-top: 5%;
}

.checkbox-container {
  display: flex;
  align-items: center;
  margin-bottom: 20px; /* 与下方内容的间距 */
}

.checkbox {
	width: 200rpx;
	height: 200rpx;
  margin-right: 10px; /* 单选框与文本之间的间距 */
}

.checkbox-label {
  font-size: 14px;
  color: #333;
}

.link-text {
  font-size: 14px;
  color: #59e18b; /* 绿色 */
  text-decoration: underline; /* 添加下划线效果 */
  cursor: pointer; /* 设置鼠标样式为手型 */
}

.text-separator {
  margin: 0 5px; /* 分隔文本的间距 */
}
	
.bottom-button {
  position: fixed; /* 固定定位 */
  left: 5%; /* 按钮左侧与屏幕左侧对齐 */
  right: 5%;
  bottom: 20px; /* 按钮底部与屏幕底部相距50px */

}

.radiobox{
	margin-top: 10rpx;
	margin-bottom: 10rpx;
}
	
.bignamebox{
	display: flex;
	flex-direction:space-between;
	height: 90rpx;
	width: 100%;
	background-color: #03e1a0;
}
.namebox{
	height: 30rpx;
	width: auto;
	background-color: #7F7F7F;
}
.bigfirstbox{
	margin-top: 20rpx;
	width: 90%;
	height: 100px;
	background-color: #ffffff; /* 白色背景 */
	border-radius: 10px; /* 圆角 */
}
.box {
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  /* align-items: flex-start; /* 顶部对齐 */ 
  height: 500px;
  background: linear-gradient(to bottom, #5cd384, #ffffff);
}
.boxbigfirst{
	margin-top: -730rpx;
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
	width: 100%;
	height: auto;
	/* background-color: #272727; */
}
.but111 {
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
	width: 90%;
/*    width: 90%; 
    height: 150rpx;
    border-radius: 20px;
    background-color: #ffffff; */
}
.step-status {
	/* margin: 0 auto; */
  width: 100%;
  height: 40px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-around;
  /* padding: 0 10px; */
}

.step-item {
  font-size: 14px;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background-color 0.3s, color 0.3s;
}

.step-item.active {
  background-color: #03e1a0;
  color: #ffffff;
}

.step-status uni-icons {
  color: #03e1a0;
}

.boxtwo{
	margin-top: 20rpx;
	width: 90%;
	height: auto;

}
.boxtwo1{
	/* margin-top: 20rpx; */
	width: 100%;
	height: auto;

}
.boxtwotwo{
	display: flex;
	flex-direction: column; /* 垂直排列子元素 */
	align-items: center; /* 垂直居中 */
	justify-content: center; /* 水平居中 */
	width: 100%;
	height: auto;
}
.konwbox{
	margin-top: 20rpx;
	width: 90%;
	height: auto;
	border-radius: 10px;
	background-color: #ffffff;
}
.fui-section__title {
		margin-left: 32rpx;
}
.fui-align__center{
	display: flex;
	
	justify-content: center;
}

.fui-left__icon {
	padding-right: 24rpx;
}
.fui-list__item {
		flex: 1;
		width: 100%;
		display: flex;
		align-items: center;
		
		justify-content: space-between;
	}
.fui-list__item1 {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  justify-content: flex-end; /* 子元素靠右对齐 */
}

.fui-text__explain {
	font-size: 32rpx;
	color: #7F7F7F;
	flex-shrink: 0;
	font-weight: bold;
}

.fui-text__explain1 {
	font-size: 28rpx;
	color: #7F7F7F;
	flex-shrink: 0;
	font-weight: bold;
}
.fui-text__explain2 {
	margin-top: 10rpx;
	font-size: 28rpx;
	color: #7F7F7F;
	flex-shrink: 0;
	font-weight: bold;
}
.fui-text__explain3 {
	display: flex; /* 将容器设置为 Flex 容器 */
    justify-content: space-between; /* 将内部元素平均分配到容器内 */
}
.fui-list__icon {
		width: 48rpx;
		height: 48rpx;
		margin-right: 24rpx;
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
		/* justify-content: center; */
		/* align-items: center; */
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
		font-size: 18px;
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

</style>
