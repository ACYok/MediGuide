"use strict";
const uni_modules_xeUpload_tools_apis = require("../../tools/apis.js");
const uni_modules_xeUpload_tools_tools = require("../../tools/tools.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "XeUpload",
  props: {
    options: {
      default: () => ({}),
      type: Object
    }
  },
  data() {
    return {
      id: 0,
      // APP上传框ID
      renderInput: ""
      // APP上传框
    };
  },
  computed: {
    mergeOptions({ options = {} }) {
      const tmpOptions = {
        name: "file"
      };
      return uni_modules_xeUpload_tools_tools.deepMerge(tmpOptions, options);
    },
    mergeProps({ id, renderInput, mergeOptions }) {
      return {
        id,
        renderInput,
        upload: mergeOptions
      };
    }
  },
  methods: {
    // 上传事件
    async upload(type, config = {}) {
      let tmpResult = [];
      if (["image", "video"].includes(type)) {
        const [err, res] = await uni_modules_xeUpload_tools_apis.chooseMedia(type, config);
        if (err)
          return this.handleError(err);
        tmpResult = (res == null ? void 0 : res.tempFiles) || [];
      }
      if (["file"].includes(type)) {
        let tmpFiles = {};
        let tmpErr = null;
        [tmpErr, tmpFiles] = await uni_modules_xeUpload_tools_apis.chooseMessageFile(config);
        if (tmpErr)
          return this.handleError(tmpErr);
        tmpResult = (tmpFiles == null ? void 0 : tmpFiles.tempFiles) || [];
      }
      this.handleUpload(tmpResult);
    },
    // 初始化上传框
    initInput(extension) {
      const { id } = this;
      let accept = extension;
      if (uni_modules_xeUpload_tools_tools.isArray(extension)) {
        accept = extension.join(",");
      }
      this.renderInput = `<input type="file" id="xe-upload-${id}" name="xe-upload" ${accept ? 'accept="' + accept + '"' : ""} />`;
    },
    // 文件上传（没有传入上传url时返回本地链接）
    async handleUpload(files = []) {
      if (files.filter((e) => Boolean(e)).length === 0)
        return;
      const { mergeOptions } = this;
      if (!mergeOptions.url) {
        return this.handleEmits({
          type: "choose",
          data: files
        });
      }
      const tmpUploads = files.map(
        (e) => uni_modules_xeUpload_tools_apis.uploadFile(
          {
            ...mergeOptions,
            filePath: e.tempFilePath
          },
          e
        )
      );
      const [err, res] = await uni_modules_xeUpload_tools_tools.awaitWrap(Promise.all(tmpUploads));
      if (err)
        return this.handleError(err);
      this.handleEmits({
        type: "success",
        data: res
      });
    },
    // 处理失败事件
    handleError(error) {
      this.handleEmits({
        type: "warning",
        data: error
      });
    },
    // 处理响应事件
    async handleEmits(e) {
      this.$emit("callback", e);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {};
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d0fd8334"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/xe-upload/components/xe-upload/xe-upload.js.map
