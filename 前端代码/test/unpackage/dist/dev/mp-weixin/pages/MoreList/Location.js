"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _component_transition = common_vendor.resolveComponent("transition");
  (_easycom_navbar2 + _component_transition)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
if (!Math) {
  _easycom_navbar();
}
const _sfc_main = {
  __name: "Location",
  setup(__props) {
    const openLocation = () => {
      common_vendor.index.openLocation({
        latitude: 29.128683,
        longitude: 110.483473,
        name: "张家界市人民医院",
        address: "湖南省张家界市永定区古庸路192号门诊楼5楼"
      });
    };
    const openLocation1 = () => {
      common_vendor.index.openLocation({
        latitude: 29.182824,
        longitude: 110.460351,
        name: "张家界市人民医院(新)",
        address: "湖南省张家界市永定区大庸桥道"
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          titleText: "医院导航"
        }),
        b: common_vendor.o(openLocation1),
        c: common_assets._imports_0$5,
        d: common_vendor.o((...args) => _ctx.toggleDescription && _ctx.toggleDescription(...args)),
        e: common_vendor.p({
          name: "slide"
        }),
        f: common_vendor.o(openLocation),
        g: common_assets._imports_1$5,
        h: common_vendor.o((...args) => _ctx.toggleDescription1 && _ctx.toggleDescription1(...args)),
        i: common_vendor.p({
          name: "slide"
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/MoreList/Location.js.map
