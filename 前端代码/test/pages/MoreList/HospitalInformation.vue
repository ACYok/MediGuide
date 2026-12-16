<template>
	<view>
		<navbar titleText="医院介绍" ></navbar>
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
	        <text class="phone">电话：
			<text class="phonecolor" @click="callPhone('0744-8288518')">0744-8288518</text>
			</text>
	        <!-- 第二行地址信息 -->
	        <text class="address">地址：张家界市永定区沙堤大道东侧</text>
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
	              <text class="subtitle">简介</text>
	              <image :class="{ 'arrow-icon': true, 'rotate': showDescription }" src="../../static/images/ic_arrow_p.png"></image>
	            </div>
	    
	        <!-- 简介展开内容 -->
			<transition name="slide">
			  <view v-show="showDescription" class="description">
				张家界市人民医院是本市唯一一所集医疗、教学、科研及预防保健为一体的三级甲等综合医院，是全国百姓放心示范医院、湖南省爱婴医院、湖南师范大学附属医院，医院占地总面积507.9亩，分为新院区、古庸路院区、东院区一院三区。
				      <br>
				      医院编制床位1490张，设内设机构20个，群团组织4个，临床医疗医技科室71个，其中呼吸与危重症医学科为湖南省级临床重点专科，心血管内科、儿科为省级市州临床重点专科。有呼吸与危重症医学国家临床重点专科建设项目1个，心血管内科省级省临床重点专科建设项目1个，泌尿外科、肝胆外科、神经外科、胃肠外科、骨科、麻醉科、重症医学科、神经内科、医学检验科等省级市州临床重点专科建设项目9个，胸痛、卒中、创伤、危重孕产妇和危重新生儿儿童救治中心“五大中心”等一批实力雄厚的优势学科。在职职工1699人，其中专技人员1588人，具备高级职称人员335人；硕士研究生及以上学历212人；硕导28人；享受国务院特殊津贴1人；省政府特殊津贴1人；有省级专技二级岗位专家、湖南省新世纪121人才工程第二层次人才、湖南省卫生健康高层次 “225”工程学科骨干人才、省卫生健康高层次医学学科青年骨干人才、全国卫生计生系统先进工作者、省级劳动模范等10余人；市级名医11人，市级学科带头人16人。
				      <br>
				      医院是国家住院医师规范化培训基地和全科医生转岗培训基地，是湖南师范大学附属医院，是湖南师范大学吉首大学硕士研究生培养点；承担了基层卫生骨干培训、继续教育等培训和湖南师范大学等12所医学院校的临床教学任务。
				    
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
		          <text class="phone">电话：
				  <text class="phonecolor" @click="callPhone('0744-8210150')">0744-8210150</text></text>
		          <!-- 第二行地址信息 -->
		          <text class="address">地址：张家界市永定区古庸路192号</text>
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
		                <text class="subtitle">简介</text>
		                <image :class="{ 'arrow-icon': true, 'rotate': showDescription1 }" src="../../static/images/ic_arrow_p.png"></image>
		              </div>
		      
		          <!-- 简介展开内容 -->
		  		<transition name="slide">
		  		  <view v-show="showDescription1" class="description">
		  			张家界市人民医院是本市唯一一所集医疗、教学、科研及预防保健为一体的三级甲等综合医院，是全国百姓放心示范医院、湖南省爱婴医院、湖南师范大学附属医院，医院占地总面积507.9亩，分为新院区、古庸路院区、东院区一院三区。
		  			      <br>
		  			      医院编制床位1490张，设内设机构20个，群团组织4个，临床医疗医技科室71个，其中呼吸与危重症医学科为湖南省级临床重点专科，心血管内科、儿科为省级市州临床重点专科。有呼吸与危重症医学国家临床重点专科建设项目1个，心血管内科省级省临床重点专科建设项目1个，泌尿外科、肝胆外科、神经外科、胃肠外科、骨科、麻醉科、重症医学科、神经内科、医学检验科等省级市州临床重点专科建设项目9个，胸痛、卒中、创伤、危重孕产妇和危重新生儿儿童救治中心“五大中心”等一批实力雄厚的优势学科。在职职工1699人，其中专技人员1588人，具备高级职称人员335人；硕士研究生及以上学历212人；硕导28人；享受国务院特殊津贴1人；省政府特殊津贴1人；有省级专技二级岗位专家、湖南省新世纪121人才工程第二层次人才、湖南省卫生健康高层次 “225”工程学科骨干人才、省卫生健康高层次医学学科青年骨干人才、全国卫生计生系统先进工作者、省级劳动模范等10余人；市级名医11人，市级学科带头人16人。
		  			      <br>
		  			      医院是国家住院医师规范化培训基地和全科医生转岗培训基地，是湖南师范大学附属医院，是湖南师范大学吉首大学硕士研究生培养点；承担了基层卫生骨干培训、继续教育等培训和湖南师范大学等12所医学院校的临床教学任务。
		  			    
		  		  </view>
		  		</transition>
		  
		  	  </view>
		  
</template>

<script setup>
import { ref } from 'vue';

const callPhone = (tel) =>{
	console.log(tel);
		uni.makePhoneCall({
			phoneNumber: tel
	})
}

const showDescription = ref(false);
const showDescription1 = ref(false);

const toggleDescription = () => {
  showDescription.value = !showDescription.value;
};

const toggleDescription1 = () => {
  showDescription1.value = !showDescription1.value;
};
</script>

<style lang="scss">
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
	text-indent: 2em; /* 设置首行缩进为2个字符的宽度 */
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
