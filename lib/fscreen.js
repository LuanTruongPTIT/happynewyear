"use client";

const fscreen = (() => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {
      requestFullscreen: () => { },
      get exitFullscreen() { return () => { }; },
      addEventListener: () => { },
      removeEventListener: () => { },
      get fullscreenEnabled() { return false; },
      set fullscreenEnabled(val) { },
      get fullscreenElement() { return null; },
      set fullscreenElement(val) { },
      get onfullscreenchange() { return null; },
      set onfullscreenchange(handler) { },
      get onfullscreenerror() { return null; },
      set onfullscreenerror(handler) { },
    };
  }

  var key = {
    fullscreenEnabled: 0,
    fullscreenElement: 1,
    requestFullscreen: 2,
    exitFullscreen: 3,
    fullscreenchange: 4,
    fullscreenerror: 5,
  };

  var webkit = ["webkitFullscreenEnabled", "webkitFullscreenElement", "webkitRequestFullscreen", "webkitExitFullscreen", "webkitfullscreenchange", "webkitfullscreenerror"];
  var moz = ["mozFullScreenEnabled", "mozFullScreenElement", "mozRequestFullScreen", "mozCancelFullScreen", "mozfullscreenchange", "mozfullscreenerror"];
  var ms = ["msFullscreenEnabled", "msFullscreenElement", "msRequestFullscreen", "msExitFullscreen", "MSFullscreenChange", "MSFullscreenError"];

  var doc = document;
  var vendor = ("fullscreenEnabled" in doc && Object.keys(key)) || (webkit[0] in doc && webkit) || (moz[0] in doc && moz) || (ms[0] in doc && ms) || [];

  return {
    requestFullscreen: function requestFullscreen(element) {
      return element[vendor[key.requestFullscreen]]();
    },
    requestFullscreenFunction: function requestFullscreenFunction(element) {
      return element[vendor[key.requestFullscreen]];
    },
    get exitFullscreen() {
      return doc[vendor[key.exitFullscreen]].bind(doc);
    },
    addEventListener: function addEventListener(type, handler, options) {
      return doc.addEventListener(vendor[key[type]], handler, options);
    },
    removeEventListener: function removeEventListener(type, handler) {
      return doc.removeEventListener(vendor[key[type]], handler);
    },
    get fullscreenEnabled() {
      return Boolean(doc[vendor[key.fullscreenEnabled]]);
    },
    set fullscreenEnabled(val) { },
    get fullscreenElement() {
      return doc[vendor[key.fullscreenElement]];
    },
    set fullscreenElement(val) { },
    get onfullscreenchange() {
      return doc[("on" + vendor[key.fullscreenchange]).toLowerCase()];
    },
    set onfullscreenchange(handler) {
      return (doc[("on" + vendor[key.fullscreenchange]).toLowerCase()] = handler);
    },
    get onfullscreenerror() {
      return doc[("on" + vendor[key.fullscreenerror]).toLowerCase()];
    },
    set onfullscreenerror(handler) {
      return (doc[("on" + vendor[key.fullscreenerror]).toLowerCase()] = handler);
    },
  };
})();

export default fscreen;
