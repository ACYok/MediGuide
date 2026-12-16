"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "enroll",
  setup(__props) {
    const name = common_vendor.ref("");
    const phone = common_vendor.ref("");
    const code = common_vendor.ref("");
    common_vendor.ref("");
    const array = ["男", "女"];
    const index = common_vendor.ref(3);
    const bindPickerChange = (e) => {
      common_vendor.index.__f__("log", "at pages/user/enroll.vue:71", "picker发送选择改变，携带值为", e.detail.value);
      index.value = e.detail.value;
    };
    const date = common_vendor.ref("");
    const currentDate = /* @__PURE__ */ new Date();
    let year = currentDate.getFullYear();
    let month = currentDate.getMonth() + 1;
    let day = currentDate.getDate();
    const showdata = common_vendor.ref(false);
    const bindDateChange = (e) => {
      common_vendor.index.__f__("log", "at pages/user/enroll.vue:89", "选择的日期为：", e.detail.value);
      date.value = e.detail.value;
      showdata.value = true;
    };
    if (month < 10) {
      month = `0${month}`;
    }
    if (day < 10) {
      day = `0${day}`;
    }
    date.value = `${year}-${month}-${day}`;
    const getDate = (type) => {
      const date2 = /* @__PURE__ */ new Date();
      let year2 = date2.getFullYear();
      let month2 = date2.getMonth() + 1;
      let day2 = date2.getDate();
      if (type === "start") {
        year2 = year2 - 60;
      } else if (type === "end") {
        year2 = year2;
        month2 = month2 < 10 ? "0" + month2 : month2;
        day2 = day2 < 10 ? "0" + day2 : day2;
        return `${year2}-${month2}-${day2}`;
      }
      month2 = month2 < 10 ? "0" + month2 : month2;
      day2 = day2 < 10 ? "0" + day2 : day2;
      return `${year2}-${month2}-${day2}`;
    };
    const startDate = getDate("start");
    const endDate = getDate("end");
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0$6,
        b: name.value,
        c: common_vendor.o(($event) => name.value = $event.detail.value),
        d: common_assets._imports_0$6,
        e: phone.value,
        f: common_vendor.o(($event) => phone.value = $event.detail.value),
        g: common_assets._imports_1$6,
        h: code.value,
        i: common_vendor.o(($event) => code.value = $event.detail.value),
        j: common_assets._imports_1$6,
        k: code.value,
        l: common_vendor.o(($event) => code.value = $event.detail.value),
        m: common_assets._imports_0$6,
        n: !showdata.value
      }, !showdata.value ? {} : {
        o: common_vendor.t(date.value)
      }, {
        p: date.value,
        q: common_vendor.unref(startDate),
        r: common_vendor.unref(endDate),
        s: common_vendor.o(bindDateChange),
        t: common_assets._imports_0$6,
        v: index.value == 3
      }, index.value == 3 ? {} : {
        w: common_vendor.t(array[index.value])
      }, {
        x: common_vendor.o(bindPickerChange),
        y: index.value,
        z: array
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/enroll.js.map
