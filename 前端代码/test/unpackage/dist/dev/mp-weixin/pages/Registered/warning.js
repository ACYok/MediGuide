"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_fui_dialog2 = common_vendor.resolveComponent("fui-dialog");
  (_easycom_navbar2 + _easycom_fui_dialog2)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_fui_dialog = () => "../../components/firstui/fui-dialog/fui-dialog.js";
if (!Math) {
  (_easycom_navbar + _easycom_fui_dialog)();
}
const _sfc_main = {
  __name: "warning",
  setup(__props) {
    const onClick = () => {
      common_vendor.index.redirectTo({
        url: "/pages/Registered/index"
      });
    };
    const onClose = () => {
      common_vendor.index.navigateBack();
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          titleText: "就诊挂号",
          color: "#333"
        }),
        b: common_vendor.o(onClick),
        c: common_vendor.o(onClose),
        d: common_vendor.p({
          show: true,
          content: "即将为您打开医院官方网站\n请注意，本小程序不对网页内容负责"
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-0b3f8059"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Registered/warning.js.map
