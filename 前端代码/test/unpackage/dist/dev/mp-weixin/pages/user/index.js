"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      paddingBottomHeight: 40
    };
  },
  methods: {},
  created() {
    let that = this;
    common_vendor.index.getSystemInfo({
      success: function(res) {
        let model = ["X", "XR", "XS", "11", "12", "13", "14", "15"];
        model.forEach((item) => {
          if (res.model.indexOf(item) != -1 && res.model.indexOf("iPhone") != -1) {
            that.paddingBottomHeight = 100;
          }
        });
      }
    });
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: "40rpx",
    c: common_assets._imports_1$1,
    d: common_assets._imports_2$1,
    e: common_assets._imports_3$1,
    f: common_assets._imports_4$1,
    g: common_assets._imports_5$1
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/index.js.map
