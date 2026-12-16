"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  _easycom_navbar2();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
if (!Math) {
  _easycom_navbar();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const ToPage = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          isHome: true
        }),
        b: common_assets._imports_0,
        c: common_assets._imports_1,
        d: common_vendor.o(($event) => ToPage("/pages/ai/index")),
        e: common_assets._imports_2,
        f: common_vendor.o(($event) => ToPage("/pages/examine/index")),
        g: common_assets._imports_3,
        h: common_vendor.o(($event) => ToPage("/pages/Accompanying/index")),
        i: common_assets._imports_4,
        j: common_vendor.o(($event) => ToPage("/pages/Registered/warning")),
        k: common_vendor.o(($event) => ToPage("/pages/user/login")),
        l: common_assets._imports_5,
        m: common_vendor.o(($event) => ToPage("/pages/MoreList/HospitalInformation")),
        n: common_assets._imports_6,
        o: common_vendor.o(($event) => ToPage("/pages/MoreList/Location")),
        p: common_assets._imports_7,
        q: common_vendor.o(($event) => ToPage("/pages/MoreList/Visualization")),
        r: common_assets._imports_8,
        s: common_vendor.o(($event) => ToPage("/pages/MoreList/Encyclopedia"))
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
