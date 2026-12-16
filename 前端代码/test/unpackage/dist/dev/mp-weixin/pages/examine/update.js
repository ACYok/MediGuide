"use strict";
const common_vendor = require("../../common/vendor.js");
const UploadDemo = () => "../../components/UploadDemo.js";
const _sfc_main = {
  components: {
    UploadDemo
  },
  data() {
    return {
      fileList: [
        {
          "fileName": "shuijiao.jpg",
          "fileKey": "7c524b43bf1ff89aeda1eb439aad3268.jpg",
          "filePath": "https://web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg",
          "url": "https://web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg",
          "name": "shuijiao.jpg",
          "fileType": "image"
        }
      ]
    };
  },
  onLoad() {
  },
  methods: {}
};
if (!Array) {
  const _component_upload_demo = common_vendor.resolveComponent("upload-demo");
  _component_upload_demo();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      type: "image"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/examine/update.js.map
