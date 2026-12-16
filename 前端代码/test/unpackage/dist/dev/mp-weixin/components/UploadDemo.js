"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = {
  name: "UploadDemo",
  components: {},
  props: {
    type: {
      default: "image",
      // image, video, file
      type: String
    },
    list: {
      default: () => [],
      type: Array
    },
    disabled: {
      default: false,
      type: Boolean
    }
  },
  data() {
    return {
      // uploadOptions 参数跟uni.uploadFile的参数是一样的（除了类型为Function的属性）
      uploadOptions: {
        // url: 'http://192.168.31.185:3000/api/upload', // 不传入上传地址则返回本地链接
      },
      fileList: [],
      title: {
        image: "图片",
        video: "视频",
        file: "文件"
      },
      icons: {
        upload: "/static/icon_upload.png",
        close: "/static/icon_close.png",
        image: "/static/icon_image.png",
        video: "/static/icon_video.png",
        file: "/static/icon_file.png"
      }
    };
  },
  watch: {
    list: {
      handler(val) {
        this.fileList = val || [];
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    handleUploadClick() {
      this.$refs.XeUpload.upload(this.type);
    },
    handleUploadCallback(e) {
      common_vendor.index.__f__("log", "at components/UploadDemo.vue:101", "UploadCallback", e);
      if (["choose", "success"].includes(e.type)) {
        const tmpFiles = (e.data || []).map(({ response, tempFilePath, name, fileType }) => {
          const res = (response == null ? void 0 : response.result) || {};
          const tmpUrl = res.filePath ?? tempFilePath;
          const tmpName = res.fileName ?? name;
          return {
            ...res,
            url: tmpUrl,
            name: tmpName,
            fileType
          };
        });
        this.fileList.push(...tmpFiles);
      }
    },
    // 自定义上传
    handleUploadFile({ url }) {
      common_vendor.index.__f__("log", "at components/UploadDemo.vue:128", "UploadFile", url);
      common_vendor.index.uploadFile({
        url: "http://192.168.31.185:3000/api/upload",
        filePath: url,
        name: "file",
        success: (res) => {
          common_vendor.index.__f__("log", "at components/UploadDemo.vue:134", "handleUpload success", res);
          const tmpData = JSON.parse(res.data);
          common_vendor.index.showToast({ title: tmpData.success ? "上传成功" : "上传失败", icon: "none" });
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at components/UploadDemo.vue:139", "handleUpload fail", err);
          common_vendor.index.showToast({ title: "出错啦", icon: "none" });
        }
      });
    },
    // 预览
    handlePreview({ url }) {
      common_vendor.index.__f__("log", "at components/UploadDemo.vue:146", "PreviewFile", url);
      const fileType = this.getFileType(url);
      if (fileType === "image") {
        return common_vendor.index.previewImage({
          current: url,
          urls: [url]
        });
      }
      if (fileType === "office") {
        return common_vendor.index.openDocument({
          filePath: url,
          fail: (err) => {
            common_vendor.index.__f__("log", "at components/UploadDemo.vue:159", err);
            common_vendor.index.showToast({ icon: "none", title: "文件预览失败" });
          }
        });
      }
      common_vendor.index.showModal({
        title: "提示",
        content: url,
        showCancel: false
      });
    },
    handleDeleteFile(index) {
      this.fileList.splice(index, 1);
    },
    /**
     * 获取文件类型
     * @param {String} fileName 文件链接
     * @returns {String} fileType => '', image, video, audio, office, unknown
     */
    getFileType(fileName = "") {
      const flieArr = fileName.split(".");
      let suffix = flieArr[flieArr.length - 1];
      if (!suffix)
        return "";
      suffix = suffix.toLocaleLowerCase();
      const image = ["png", "jpg", "jpeg", "bmp", "gif", "webp"];
      if (image.includes(suffix))
        return "image";
      const video = ["mp4", "m4v"];
      if (video.includes(suffix))
        return "video";
      const audio = ["mp3", "m4a", "wav", "aac"];
      if (audio.includes(suffix))
        return "audio";
      const office = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "plain"];
      if (office.includes(suffix))
        return "office";
      return "unknown";
    }
  }
};
if (!Array) {
  const _easycom_xe_upload2 = common_vendor.resolveComponent("xe-upload");
  _easycom_xe_upload2();
}
const _easycom_xe_upload = () => "../uni_modules/xe-upload/components/xe-upload/xe-upload.js";
if (!Math) {
  _easycom_xe_upload();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.icons.upload,
    b: common_vendor.t($data.title[$props.type]),
    c: common_vendor.o((...args) => $options.handleUploadClick && $options.handleUploadClick(...args)),
    d: !$props.disabled,
    e: common_vendor.f($data.fileList, (item, index, i0) => {
      return common_vendor.e({
        a: $data.icons[item.fileType || "file"],
        b: common_vendor.t(item.name || $data.title[$props.type])
      }, !$props.disabled ? {
        c: $data.icons.close,
        d: common_vendor.o(($event) => $options.handleDeleteFile(index), index)
      } : {}, {
        e: common_vendor.o(($event) => $options.handlePreview(item), index),
        f: index
      });
    }),
    f: !$props.disabled,
    g: $data.fileList.length === 0 && $props.disabled
  }, $data.fileList.length === 0 && $props.disabled ? {} : {}, {
    h: common_vendor.sr("XeUpload", "9cd97220-0"),
    i: common_vendor.o($options.handleUploadCallback),
    j: common_vendor.p({
      options: $data.uploadOptions
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9cd97220"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/UploadDemo.js.map
