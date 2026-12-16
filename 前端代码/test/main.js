import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif
// import wybButton from '@/components/wyb-button/wyb-button.vue' // 引入

// Vue.component('wyb-button', wybButton) // 全局注册，即所有.vue页面都可以不用声明直接使用
// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif