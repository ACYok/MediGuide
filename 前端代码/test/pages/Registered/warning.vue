<template>
	
	<view>
	    <navbar titleText="就诊挂号" color="#333"/>  
	</view>
	
	<view>
		<view class="box">
			
		</view>
	
	</view>
	
  <view>
    <fui-dialog :show="true" :content="'即将为您打开医院官方网站\n请注意，本小程序不对网页内容负责'" @click="onClick" @close="onClose"></fui-dialog>
  </view>
</template>

<script setup>


const onClick = () => {

  uni.redirectTo({
    url: '/pages/Registered/index'
  });
};

const onClose = () => {
  // 回到上一页的逻辑
  uni.navigateBack();
};
</script>

<style scoped>
.box {
  display: flex;
  flex-direction: column; /* 垂直排列子元素 */
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  /* align-items: flex-start; /* 顶部对齐 */ 
  height: 500px;
  background: linear-gradient(to bottom, #ffcc64, #ffffff);
}
</style>
