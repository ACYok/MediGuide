"use strict";
const common_vendor = require("../../../common/vendor.js");
const uni_modules_xeUpload_tools_tools = require("./tools.js");
const chooseImage = (config) => {
  return uni_modules_xeUpload_tools_tools.awaitWrap(
    new Promise((r, j) => {
      common_vendor.index.chooseImage({
        ...config,
        success: (res) => {
          const tmpFiles = res == null ? void 0 : res.tempFiles.map((e) => ({
            tempFilePath: e.path,
            tempFile: e,
            size: e.size,
            name: e.name,
            type: e.type,
            fileType: "image"
          }));
          return r({ type: "image", ...res, tempFiles: tmpFiles });
        },
        fail: (err) => j({ mode: "chooseImage", data: err })
      });
    })
  );
};
const chooseVideo = (config) => {
  return uni_modules_xeUpload_tools_tools.awaitWrap(
    new Promise((r, j) => {
      common_vendor.index.chooseVideo({
        ...config,
        success: (res) => {
          var _a;
          const tmpFiles = [{
            ...res,
            tempFilePath: res.tempFilePath,
            tempFile: res.tempFile ?? {},
            size: res.size,
            name: res.name,
            type: (_a = res.tempFile) == null ? void 0 : _a.type,
            fileType: "video"
          }];
          return r({ type: "video", tempFiles: tmpFiles });
        },
        fail: (err) => j({ mode: "chooseVideo", data: err })
      });
    })
  );
};
const chooseMedia = (type, config) => {
  if (!type)
    return common_vendor.index.__f__("error", "at uni_modules/xe-upload/tools/apis.js:64", "chooseMedia type cannot be empty");
  if (!common_vendor.index.chooseMedia && type === "image")
    return chooseImage(config);
  if (!common_vendor.index.chooseMedia && type === "video")
    return chooseVideo(config);
  return uni_modules_xeUpload_tools_tools.awaitWrap(
    new Promise((r, j) => {
      common_vendor.index.chooseMedia({
        ...config,
        mediaType: [type],
        success: (res) => r(res),
        fail: (err) => j({ mode: "chooseMedia", data: err })
      });
    })
  );
};
const chooseMessageFile = (config) => {
  return uni_modules_xeUpload_tools_tools.awaitWrap(
    new Promise((r, j) => {
      common_vendor.wx$1.chooseMessageFile({
        ...config,
        success: (res) => {
          const tmpFiles = res == null ? void 0 : res.tempFiles.map((e) => ({
            ...e,
            tempFilePath: e.path,
            fileType: e.type ?? "file"
          }));
          return r({ type: "file", ...res, tempFiles: tmpFiles });
        },
        fail: (err) => j({ mode: "chooseMessageFile", data: err })
      });
    })
  );
};
const uploadFile = (config, exts = {}) => {
  return new Promise((r, j) => {
    common_vendor.index.uploadFile({
      ...config,
      success: (res) => r({ ...exts, response: JSON.parse(res.data) }),
      fail: (err) => j({ mode: "uploadFile", data: err })
    });
  });
};
exports.chooseMedia = chooseMedia;
exports.chooseMessageFile = chooseMessageFile;
exports.uploadFile = uploadFile;
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/uni_modules/xe-upload/tools/apis.js.map
