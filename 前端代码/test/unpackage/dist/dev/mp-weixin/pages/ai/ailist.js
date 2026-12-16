"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_fui_button2 = common_vendor.resolveComponent("fui-button");
  const _easycom_fui_icon2 = common_vendor.resolveComponent("fui-icon");
  const _easycom_fui_bottom_popup2 = common_vendor.resolveComponent("fui-bottom-popup");
  (_easycom_navbar2 + _easycom_fui_button2 + _easycom_fui_icon2 + _easycom_fui_bottom_popup2)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_fui_button = () => "../../components/firstui/fui-button/fui-button.js";
const _easycom_fui_icon = () => "../../components/firstui/fui-icon/fui-icon.js";
const _easycom_fui_bottom_popup = () => "../../components/fui-bottom-popup/fui-bottom-popup.js";
if (!Math) {
  (_easycom_navbar + _easycom_fui_button + _easycom_fui_icon + _easycom_fui_bottom_popup)();
}
const _sfc_main = {
  __name: "ailist",
  setup(__props) {
    const show = common_vendor.ref(false);
    const closePopup = (type) => {
      show.value = false;
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          titleText: "问诊记录"
        }),
        b: common_vendor.f(2, (i, k0, i0) => {
          return {
            a: common_vendor.o(($event) => closePopup(), i),
            b: "473f2bca-2-" + i0 + "," + ("473f2bca-1-" + i0),
            c: "473f2bca-3-" + i0 + "," + ("473f2bca-1-" + i0),
            d: common_vendor.o(($event) => show.value = false, i),
            e: common_vendor.o(closePopup, i),
            f: "473f2bca-1-" + i0,
            g: common_vendor.o(($event) => show.value = true, i),
            h: i
          };
        }),
        c: common_vendor.p({
          type: "success",
          width: "350rpx",
          height: "80rpx",
          text: "我已知晓",
          margin: ["0", "16rpx"]
        }),
        d: common_vendor.p({
          name: "close",
          size: 48
        }),
        e: common_vendor.p({
          show: show.value
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai/ailist.js.map
