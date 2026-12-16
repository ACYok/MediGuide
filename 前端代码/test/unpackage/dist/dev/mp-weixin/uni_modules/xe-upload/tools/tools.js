"use strict";
const isObject = (obj) => {
  return obj ? Object.prototype.toString.call(obj) === "[object Object]" : false;
};
const isArray = (arr) => {
  return arr ? Array.isArray(arr) : false;
};
const awaitWrap = (promise) => promise.then((res) => [null, res]).catch((err) => [err, {}]);
const deepClone = (source) => {
  if (!isObject(source) && !isArray(source))
    return source;
  const targetObj = isArray(source) ? [] : {};
  for (let keys in source) {
    if (source.hasOwnProperty(keys)) {
      if (source[keys] && typeof source[keys] === "object") {
        targetObj[keys] = isArray(source[keys]) ? [] : {};
        targetObj[keys] = deepClone(source[keys]);
      } else {
        targetObj[keys] = source[keys];
      }
    }
  }
  return targetObj;
};
const deepMerge = (target = {}, source = {}) => {
  target = deepClone(target);
  if (typeof target !== "object" || typeof source !== "object")
    return false;
  for (const prop in source) {
    if (!source.hasOwnProperty(prop))
      continue;
    if (prop in target) {
      if (typeof target[prop] !== "object") {
        target[prop] = source[prop];
      } else if (typeof source[prop] !== "object") {
        target[prop] = source[prop];
      } else if (target[prop].concat && source[prop].concat) {
        target[prop] = target[prop].concat(source[prop]);
      } else {
        target[prop] = deepMerge(target[prop], source[prop]);
      }
    } else {
      target[prop] = source[prop];
    }
  }
  return target;
};
exports.awaitWrap = awaitWrap;
exports.deepMerge = deepMerge;
exports.isArray = isArray;
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/uni_modules/xe-upload/tools/tools.js.map
