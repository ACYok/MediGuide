"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const uni_modules_uvUiTools_libs_function_index = require("../../uni_modules/uv-ui-tools/libs/function/index.js");
if (!Array) {
  const _easycom_fui_button2 = common_vendor.resolveComponent("fui-button");
  const _easycom_fui_icon2 = common_vendor.resolveComponent("fui-icon");
  const _easycom_fui_bottom_popup2 = common_vendor.resolveComponent("fui-bottom-popup");
  const _easycom_fui_dialog2 = common_vendor.resolveComponent("fui-dialog");
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_fui_list_cell2 = common_vendor.resolveComponent("fui-list-cell");
  const _easycom_fui_input2 = common_vendor.resolveComponent("fui-input");
  const _easycom_uv_datetime_picker2 = common_vendor.resolveComponent("uv-datetime-picker");
  const _easycom_uv_radio2 = common_vendor.resolveComponent("uv-radio");
  const _easycom_uv_radio_group2 = common_vendor.resolveComponent("uv-radio-group");
  const _easycom_uv_modal2 = common_vendor.resolveComponent("uv-modal");
  (_easycom_fui_button2 + _easycom_fui_icon2 + _easycom_fui_bottom_popup2 + _easycom_fui_dialog2 + _easycom_navbar2 + _easycom_fui_list_cell2 + _easycom_fui_input2 + _easycom_uv_datetime_picker2 + _easycom_uv_radio2 + _easycom_uv_radio_group2 + _easycom_uv_modal2)();
}
const _easycom_fui_button = () => "../../components/firstui/fui-button/fui-button.js";
const _easycom_fui_icon = () => "../../components/firstui/fui-icon/fui-icon.js";
const _easycom_fui_bottom_popup = () => "../../components/fui-bottom-popup/fui-bottom-popup.js";
const _easycom_fui_dialog = () => "../../components/firstui/fui-dialog/fui-dialog.js";
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_fui_list_cell = () => "../../components/firstui/fui-list-cell/fui-list-cell.js";
const _easycom_fui_input = () => "../../components/firstui/fui-input/fui-input.js";
const _easycom_uv_datetime_picker = () => "../../uni_modules/uv-datetime-picker/components/uv-datetime-picker/uv-datetime-picker.js";
const _easycom_uv_radio = () => "../../uni_modules/uv-radio/components/uv-radio/uv-radio.js";
const _easycom_uv_radio_group = () => "../../uni_modules/uv-radio/components/uv-radio-group/uv-radio-group.js";
const _easycom_uv_modal = () => "../../uni_modules/uv-modal/components/uv-modal/uv-modal.js";
if (!Math) {
  (_easycom_fui_button + _easycom_fui_icon + _easycom_fui_bottom_popup + _easycom_fui_dialog + _easycom_navbar + _easycom_fui_list_cell + _easycom_fui_input + _easycom_uv_datetime_picker + _easycom_uv_radio + _easycom_uv_radio_group + _easycom_uv_modal)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const show = common_vendor.ref(true);
    const form1 = common_vendor.ref(true);
    const formData = common_vendor.ref({
      name: "",
      phone: "",
      address: ""
    });
    const ToPage = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    const currentStep = common_vendor.ref(0);
    const changeStep = (index) => {
      currentStep.value = index;
      form1.value = false;
    };
    const callPhone = (tel) => {
      common_vendor.index.__f__("log", "at pages/Accompanying/index.vue:318", tel);
      common_vendor.index.makePhoneCall({
        phoneNumber: tel
      });
    };
    const thephone = () => {
      common_vendor.index.__f__("log", "at pages/Accompanying/index.vue:333", formData.value.phone);
    };
    const radiovalue = common_vendor.ref("张家界市人民医院沙堤院区");
    const value = common_vendor.ref(Date.now());
    const datetimePicker = common_vendor.ref(null);
    const open = () => {
      datetimePicker.value.open();
    };
    const time = common_vendor.ref("");
    const confirm = (e) => {
      common_vendor.index.__f__("log", "at pages/Accompanying/index.vue:349", "confirm", e);
      time.value = uni_modules_uvUiTools_libs_function_index.timeFormat(e.value, "yyyy年mm月dd日 hh时MM分");
    };
    const openModal = () => {
      modal.value.open();
    };
    const confirm12 = () => {
      common_vendor.index.__f__("log", "at pages/Accompanying/index.vue:362", "点击确认按钮");
    };
    const modal = common_vendor.ref(null);
    const showDialog = common_vendor.ref(false);
    const buttons = [{
      //按钮文本
      text: "取消",
      //按钮字体颜色，可选
      color: "#333"
    }, {
      //按钮文本
      text: "确定",
      //按钮字体颜色
      color: "#09be4f"
    }];
    const showDialog1 = () => {
      if (agreed.value == false) {
        showDialog.value = true;
      }
    };
    const onClick = () => {
      showDialog.value = false;
    };
    const onClose = () => {
      showDialog.value = false;
    };
    const agreed = common_vendor.ref(false);
    const toggleAgreed = () => {
      common_vendor.index.__f__("log", "at pages/Accompanying/index.vue:405", "toggleAgreed method called");
      agreed.value = !agreed.value;
    };
    const navigateToUserAgreement = () => {
      ToPage("/pages/Agreement/user");
    };
    const navigateToServiceAgreement = () => {
      ToPage("/pages/Agreement/article");
    };
    const showPopup = (type) => {
      show.value = true;
    };
    const closePopup = (type) => {
      show.value = false;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(($event) => closePopup()),
        b: common_vendor.p({
          type: "success",
          width: "350rpx",
          height: "80rpx",
          text: "我已知晓",
          margin: ["0", "16rpx"]
        }),
        c: common_vendor.p({
          name: "close",
          size: 48
        }),
        d: common_vendor.o(($event) => show.value = false),
        e: common_vendor.o(closePopup),
        f: common_vendor.p({
          show: show.value
        }),
        g: common_vendor.o(onClick),
        h: common_vendor.o(onClose),
        i: common_vendor.p({
          show: showDialog.value,
          content: "请先阅读并同意《用户协议》与 《服务协议》",
          maskClosable: true,
          buttons
        }),
        j: common_vendor.p({
          titleText: "填写订单",
          color: "#fffff"
        }),
        k: currentStep.value === 1 ? "#5cd384" : "",
        l: currentStep.value === 1 ? "bold" : "",
        m: currentStep.value === 0 ? 1 : "",
        n: currentStep.value === 1 ? 1 : "",
        o: currentStep.value === 2 ? 1 : "",
        p: common_assets._imports_0$4,
        q: common_vendor.o(showPopup),
        r: common_vendor.p({
          arrow: true,
          bottomLeft: 0,
          radius: "10px"
        }),
        s: common_vendor.t(radiovalue.value),
        t: common_vendor.o(openModal),
        v: common_vendor.p({
          radius: "6px",
          arrow: true
        }),
        w: !time.value
      }, !time.value ? {} : {
        x: common_vendor.t(time.value)
      }, {
        y: common_vendor.o(open),
        z: common_vendor.p({
          radius: "4px",
          arrow: true
        }),
        A: common_vendor.o(($event) => formData.value.name = $event),
        B: common_vendor.p({
          label: "姓名",
          inputBorder: true,
          ["text-align"]: "right",
          placeholder: "请输入您的姓名",
          modelValue: formData.value.name
        }),
        C: common_vendor.o(thephone),
        D: common_vendor.o(($event) => formData.value.phone = $event),
        E: common_vendor.p({
          label: "联系电话",
          ["text-align"]: "right",
          inputBorder: true,
          placeholder: "请输入您的联系电话",
          modelValue: formData.value.phone
        }),
        F: common_vendor.o(($event) => formData.value.address = $event),
        G: common_vendor.p({
          label: "接送地址",
          ["text-align"]: "right",
          inputBorder: true,
          placeholder: "请输入您的接送地址",
          modelValue: formData.value.address
        }),
        H: form1.value,
        I: common_vendor.p({
          bottomLeft: 0,
          radius: "10px"
        }),
        J: common_assets._imports_1$3,
        K: common_vendor.o(($event) => callPhone("12345678")),
        L: common_vendor.p({
          arrow: true,
          bottomLeft: 0,
          radius: "10px"
        }),
        M: common_vendor.t(radiovalue.value),
        N: common_vendor.t(time.value),
        O: common_vendor.t(formData.value.name),
        P: common_vendor.t(formData.value.phone),
        Q: common_vendor.t(formData.value.address),
        R: !form1.value,
        S: agreed.value,
        T: common_vendor.o(toggleAgreed),
        U: common_vendor.o(navigateToUserAgreement),
        V: common_vendor.o(navigateToServiceAgreement),
        W: form1.value,
        X: agreed.value
      }, agreed.value ? {
        Y: common_vendor.o(($event) => changeStep(1)),
        Z: common_vendor.p({
          type: "success"
        })
      } : {
        aa: common_vendor.o(showDialog1),
        ab: common_vendor.p({
          type: "success",
          background: "#83dea7"
        })
      }, {
        ac: form1.value,
        ad: common_vendor.sr(datetimePicker, "f351ee46-15", {
          "k": "datetimePicker"
        }),
        ae: common_vendor.o(confirm),
        af: common_vendor.o(($event) => value.value = $event),
        ag: common_vendor.p({
          mode: "datetime",
          minDate: 15875248e5,
          maxDate: 1786778555e3,
          modelValue: value.value
        }),
        ah: common_vendor.p({
          name: "张家界市人民医院沙堤院区",
          label: "张家界市人民医院沙堤院区",
          labelSize: "28rpx"
        }),
        ai: common_vendor.p({
          name: "张家界市人民医院古庸院区",
          label: "张家界市人民医院古庸院区",
          labelSize: "28rpx"
        }),
        aj: common_vendor.o(($event) => radiovalue.value = $event),
        ak: common_vendor.p({
          placement: "column",
          iconPlacement: "right",
          modelValue: radiovalue.value
        }),
        al: common_vendor.sr(modal, "f351ee46-16", {
          "k": "modal"
        }),
        am: common_vendor.o(confirm12),
        an: common_vendor.p({
          title: "请选择医院"
        })
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Accompanying/index.js.map
