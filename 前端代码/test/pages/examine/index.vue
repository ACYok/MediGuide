<template>
	<view>
		<navbar titleText="报告分析"></navbar>
	</view>
	<view>
		<view class="box"></view>
	</view>
	<view>
		<view class="boxfirst">
			<view class="boxf">
				
					<fui-button :margin="['24rpx']" type="success" @click="navigateToPage">上传待分析的病例</fui-button>
				
				
			</view>
			
		</view>
		<view class="cardbox">
			<fui-card>
				<view class="fui-list__item" style="overflow: hidden;">
					<image class="fui-cover" src="../../static/test.jpg" mode="widthFix"></image>
				</view>
				<view class="fui-card__title">
					这是一个报告分析案例
				</view>
			</fui-card>
		</view>
		
		
	</view>
</template>

<script>
export default {
  methods: {
    navigateToPage() {
      uni.navigateTo({
        url: '/pages/examine/update'
      });
    }
  }
}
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
		margin-top: -95%;
	width: 100%;
	height: auto;

}
.boxf{

	margin-left: 5%;
	margin-right: 5%;
}
.cardbox{
	margin-top: 3%;
}
.fui-list__item {
    width: 100%;
    height: 385rpx;
    position: relative;
    background: #eee;
    border-bottom: 1px solid #ccc; /* 添加灰色下边框线 */
}


.fui-cover {
	width: 100%;
	height: 385rpx;
	display: block;
}

.fui-card__title {
	width: 100%;
	padding: 32rpx;
	box-sizing: border-box;
	font-weight: 500;
}
</style>
