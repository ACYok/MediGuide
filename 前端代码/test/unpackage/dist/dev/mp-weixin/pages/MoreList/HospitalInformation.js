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
  __name: "HospitalInformation",
  setup(__props) {
    const callPhone = (tel) => {
      common_vendor.index.__f__("log", "at pages/MoreList/HospitalInformation.vue:128", tel);
      common_vendor.index.makePhoneCall({
        phoneNumber: tel
      });
    };
    const showDescription = common_vendor.ref(false);
    const showDescription1 = common_vendor.ref(false);
    const toggleDescription = () => {
      showDescription.value = !showDescription.value;
    };
    const toggleDescription1 = () => {
      showDescription1.value = !showDescription1.value;
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          titleText: "医院介绍"
        }),
        b: common_vendor.o(($event) => callPhone("0744-8288518")),
        c: common_assets._imports_0$5,
        d: showDescription.value ? 1 : "",
        e: common_assets._imports_1$4,
        f: common_vendor.o(toggleDescription),
        g: showDescription.value,
        h: common_vendor.p({
          name: "slide"
        }),
        i: common_vendor.o(($event) => callPhone("0744-8210150")),
        j: common_assets._imports_1$5,
        k: showDescription1.value ? 1 : "",
        l: common_assets._imports_1$4,
        m: common_vendor.o(toggleDescription1),
        n: showDescription1.value,
        o: common_vendor.p({
          name: "slide"
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/MoreList/HospitalInformation.js.map
