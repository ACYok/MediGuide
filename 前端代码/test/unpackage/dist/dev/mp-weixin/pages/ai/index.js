"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_fui_backdrop2 = common_vendor.resolveComponent("fui-backdrop");
  const _easycom_fui_icon2 = common_vendor.resolveComponent("fui-icon");
  const _easycom_fui_toast2 = common_vendor.resolveComponent("fui-toast");
  (_easycom_navbar2 + _easycom_fui_backdrop2 + _easycom_fui_icon2 + _easycom_fui_toast2)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_fui_backdrop = () => "../../components/firstui/fui-backdrop/fui-backdrop.js";
const _easycom_fui_icon = () => "../../components/firstui/fui-icon/fui-icon.js";
const _easycom_fui_toast = () => "../../components/firstui/fui-toast/fui-toast.js";
if (!Math) {
  (_easycom_navbar + _easycom_fui_backdrop + _easycom_fui_icon + _easycom_fui_toast)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const toast2 = common_vendor.ref(null);
    const selectedWord = common_vendor.ref("");
    const selectedTime = common_vendor.ref("");
    const showNewBox = common_vendor.ref(false);
    const showwr = common_vendor.ref(false);
    const showxz = common_vendor.ref(false);
    const cxsj = common_vendor.ref(false);
    const time = common_vendor.ref(false);
    const ai = common_vendor.ref(false);
    const show = common_vendor.ref(false);
    const true1 = common_vendor.ref(true);
    const show2 = common_vendor.ref(false);
    common_vendor.ref("这是一个弹窗内容");
    const Box1PngTrue = common_vendor.ref(true);
    const Box2PngTrue = common_vendor.ref(true);
    const Box3PngTrue = common_vendor.ref(true);
    const progress = common_vendor.ref(0);
    const loading = common_vendor.ref(false);
    let intervalId;
    const simulateProgress = () => {
      intervalId = setInterval(() => {
        progress.value += 1;
        if (progress.value >= 33 && progress.value < 34) {
          triggerEventBox1Png();
        }
        if (progress.value >= 66 && progress.value < 67) {
          triggerEventBox2Png();
        }
        if (progress.value >= 99 && progress.value < 100) {
          triggerEventBox3Png();
          const options = {};
          toast2.value.show(options);
          setTimeout(() => {
            redirectToPageAndCloseCurrent("/pages/ai/ailist");
          }, 2500);
        }
        if (progress.value >= 100) {
          clearInterval(intervalId);
        }
      }, 50);
    };
    const redirectToPageAndCloseCurrent = (url) => {
      common_vendor.index.reLaunch({
        url
      });
    };
    const triggerEventBox1Png = () => {
      Box1PngTrue.value = false;
    };
    const triggerEventBox2Png = () => {
      Box2PngTrue.value = false;
    };
    const triggerEventBox3Png = () => {
      Box3PngTrue.value = false;
    };
    const handleClick = (word) => {
      cxsj.value = true;
      handleWordClick(word);
    };
    const handleWordClick = (word) => {
      selectedWord.value = word;
    };
    const timeClick = (selectedTimeValue) => {
      time.value = true;
      handletime(selectedTimeValue);
    };
    const handletime = (selectedTimeValue) => {
      selectedTime.value = selectedTimeValue;
    };
    const handlefinally = () => {
      ai.value = true;
      show.value = true;
      show2.value = true;
      loading.value = true;
      progress.value = 0;
      simulateProgress();
    };
    const handleclose = (event) => {
      event.preventDefault();
      show.value = false;
      true1.value = false;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          titleText: "Ai问诊"
        }),
        b: common_assets._imports_0$2,
        c: common_vendor.o(($event) => showNewBox.value = true),
        d: !showNewBox.value,
        e: common_vendor.o(($event) => showwr.value = true),
        f: !showwr.value,
        g: showwr.value,
        h: showwr.value,
        i: showwr.value && !showxz.value,
        j: common_vendor.o(($event) => showxz.value = true),
        k: showwr.value,
        l: showwr.value && showxz.value,
        m: showxz.value,
        n: common_vendor.o(($event) => handleClick("感冒不适")),
        o: common_vendor.o(($event) => handleClick("紫外晒伤")),
        p: common_vendor.o(($event) => handleClick("眼睛干涩")),
        q: showxz.value && !cxsj.value,
        r: common_vendor.o(($event) => handleClick("肠胃消化")),
        s: common_vendor.o(($event) => handleClick("运动损伤")),
        t: common_vendor.o(($event) => handleClick("咽喉不适")),
        v: showxz.value && !cxsj.value,
        w: common_vendor.t(selectedWord.value),
        x: cxsj.value,
        y: cxsj.value,
        z: common_vendor.o(($event) => timeClick("三天内")),
        A: common_vendor.o(($event) => timeClick("一周")),
        B: common_vendor.o(($event) => timeClick("一个月")),
        C: cxsj.value && !time.value,
        D: common_vendor.t(selectedTime.value),
        E: time.value,
        F: common_vendor.t(selectedWord.value),
        G: common_vendor.t(selectedTime.value),
        H: time.value,
        I: time.value,
        J: time.value && !ai.value,
        K: common_vendor.o(handlefinally),
        L: common_vendor.t(progress.value),
        M: loading.value
      }, loading.value ? {
        N: progress.value + "%"
      } : {}, {
        O: Box1PngTrue.value
      }, Box1PngTrue.value ? {
        P: common_assets._imports_1$2
      } : {}, {
        Q: !Box1PngTrue.value
      }, !Box1PngTrue.value ? {
        R: common_assets._imports_2$2
      } : {}, {
        S: Box2PngTrue.value
      }, Box2PngTrue.value ? {
        T: common_assets._imports_1$2
      } : {
        U: common_assets._imports_2$2
      }, {
        V: common_vendor.t(selectedWord.value),
        W: Box3PngTrue.value
      }, Box3PngTrue.value ? {
        X: common_assets._imports_1$2
      } : {
        Y: common_assets._imports_2$2
      }, {
        Z: common_vendor.o(($event) => handleclose($event)),
        aa: common_vendor.p({
          show: show.value,
          closable: true
        }),
        ab: common_vendor.p({
          name: "checkbox",
          color: "#fff"
        }),
        ac: common_vendor.sr(toast2, "79d7217e-2", {
          "k": "toast2"
        }),
        ad: time.value,
        ae: showNewBox.value
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai/index.js.map
