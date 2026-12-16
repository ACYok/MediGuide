<template>
	
	<view class="gg"><uv-notice-bar text="请求量过大的情况下可能会出现数据更新不及时 请耐心等待" mode="closable" ></uv-notice-bar></view>
	
	<uv-sticky bgColor="#fff">
			<uv-tabs :scrollable="false" :list="list" @click="click"></uv-tabs>
		</uv-sticky>
		<view class="isk">
			<uv-empty mode="order" icon="https://cdn.uviewui.com/uview/empty/order.png" text="订单为空"></uv-empty>
		</view>
		
</template>
<script>
	export default {
		data() {
			return {
				list: [{
					name: '全部',
				}, {
					name: '已取消',
				}, {
					name: '进行中'
				}, {
					name: '已完成'
				}
				]
			}
		},
		methods: {
			click(item) {
				console.log('item', item);
			}
		}
	}
</script>

<style lang="scss">
.isk {
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    width: 100%;
    height: 80vh; /* 设置高度为视口高度，使元素占据整个页面 */
}
.gg{
	width: 100%;
	height: auto;
	
}
</style>
