"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  methods: {
    navigateToPage() {
      common_vendor.index.navigateTo({
        url: "/pages/examine/update"
      });
    }
  }
};
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_fui_button2 = common_vendor.resolveComponent("fui-button");
  const _easycom_fui_card2 = common_vendor.resolveComponent("fui-card");
  (_easycom_navbar2 + _easycom_fui_button2 + _easycom_fui_card2)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_fui_button = () => "../../components/firstui/fui-button/fui-button.js";
const _easycom_fui_card = () => "../../components/firstui/fui-card/fui-card.js";
if (!Math) {
  (_easycom_navbar + _easycom_fui_button + _easycom_fui_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      titleText: "报告分析"
    }),
    b: common_vendor.o($options.navigateToPage),
    c: common_vendor.p({
      margin: ["24rpx"],
      type: "success"
    }),
    d: common_assets._imports_0$3
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/examine/index.js.map
