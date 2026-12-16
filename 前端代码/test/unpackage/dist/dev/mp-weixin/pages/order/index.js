"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      list: [
        {
          name: "全部"
        },
        {
          name: "已取消"
        },
        {
          name: "进行中"
        },
        {
          name: "已完成"
        }
      ]
    };
  },
  methods: {
    click(item) {
      common_vendor.index.__f__("log", "at pages/order/index.vue:31", "item", item);
    }
  }
};
if (!Array) {
  const _easycom_uv_notice_bar2 = common_vendor.resolveComponent("uv-notice-bar");
  const _easycom_uv_tabs2 = common_vendor.resolveComponent("uv-tabs");
  const _easycom_uv_sticky2 = common_vendor.resolveComponent("uv-sticky");
  const _easycom_uv_empty2 = common_vendor.resolveComponent("uv-empty");
  (_easycom_uv_notice_bar2 + _easycom_uv_tabs2 + _easycom_uv_sticky2 + _easycom_uv_empty2)();
}
const _easycom_uv_notice_bar = () => "../../uni_modules/uv-notice-bar/components/uv-notice-bar/uv-notice-bar.js";
const _easycom_uv_tabs = () => "../../uni_modules/uv-tabs/components/uv-tabs/uv-tabs.js";
const _easycom_uv_sticky = () => "../../uni_modules/uv-sticky/components/uv-sticky/uv-sticky.js";
const _easycom_uv_empty = () => "../../uni_modules/uv-empty/components/uv-empty/uv-empty.js";
if (!Math) {
  (_easycom_uv_notice_bar + _easycom_uv_tabs + _easycom_uv_sticky + _easycom_uv_empty)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      text: "请求量过大的情况下可能会出现数据更新不及时 请耐心等待",
      mode: "closable"
    }),
    b: common_vendor.o($options.click),
    c: common_vendor.p({
      scrollable: false,
      list: $data.list
    }),
    d: common_vendor.p({
      bgColor: "#fff"
    }),
    e: common_vendor.p({
      mode: "order",
      icon: "https://cdn.uviewui.com/uview/empty/order.png",
      text: "订单为空"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/index.js.map
