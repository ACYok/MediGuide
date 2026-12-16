<template>
	<view class="content">
		<upload-demo type="image"></upload-demo>
	</view>
</template>

<script>
import UploadDemo from '@/components/UploadDemo';

export default {
	components: {
		UploadDemo,
	},
	data() {
		return {
			fileList: [
				{
					"fileName": "shuijiao.jpg",
					"fileKey": "7c524b43bf1ff89aeda1eb439aad3268.jpg",
					"filePath": "https://web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg",
					"url": "https://web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg",
					"name": "shuijiao.jpg",
					"fileType": "image"
				}
			]
		};
	},
	onLoad() {},
	methods: {},
};
</script>

<style>
.content {
	
	padding: 32rpx 0;
}
</style>
