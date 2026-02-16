"use strict";
"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _link = _interopRequireDefault(require("next/link"));
var _NavLinks = _interopRequireDefault(require("../NavLinks"));
var _MobileMenu = _interopRequireDefault(require("../MobileMenu"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var Header = function Header(_ref) {
  var handleOpen = _ref.handleOpen,
    handleRemove = _ref.handleRemove,
    handleRemove2 = _ref.handleRemove2,
    scroll = _ref.scroll;
  var _useState = (0, _react.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    isSearchActive = _useState2[0],
    setIsSearchActive = _useState2[1];
  var handleToggle = function handleToggle() {
    setIsSearchActive(!isSearchActive);
  };
  return /*#__PURE__*/_react.default.createElement("header", {
    className: "main-header header-style-two ".concat(scroll ? "fixed-header" : "")
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "header-top"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "auto-container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "inner-container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "top-left"
  }, /*#__PURE__*/_react.default.createElement("ul", {
    className: "list-style-one"
  }, /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement("i", {
    className: "fa fa-phone"
  }), " ", /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("strong", null, "+1 222 56 78 90"), " or Request for a ", /*#__PURE__*/_react.default.createElement("span", null, "call back"))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "top-right"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "inner"
  }, /*#__PURE__*/_react.default.createElement("ul", {
    className: "nav-list"
  }, /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, "Trading Guide")), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, "Support")), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, "English")))))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "header-lower"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "auto-container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "main-box"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "nav-outer"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "logo-box"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "logo"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: "/assets/images/logo.png",
    alt: "Logo"
  })))), /*#__PURE__*/_react.default.createElement("nav", {
    className: "nav main-menu"
  }, /*#__PURE__*/_react.default.createElement(_NavLinks.default, null))), /*#__PURE__*/_react.default.createElement("div", {
    className: "outer-box"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "ui-btn-box d-none d-md-flex"
  }, /*#__PURE__*/_react.default.createElement("button", {
    className: "ui-btn search-btn",
    onClick: handleToggle
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "icon lnr lnr-icon-search"
  }))), /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "/news-contact",
    className: "theme-btn btn-style-six text-color d-none d-md-flex"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon-left fa fa-arrow-right"
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "btn-title"
  }, "Client Portal"), /*#__PURE__*/_react.default.createElement("i", {
    className: "icon-right fa fa-arrow-right"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "btn-box d-none d-xl-block"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "/page-contact",
    className: "theme-btn btn-style-one"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon-left fa fa-arrow-right"
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "btn-title"
  }, "Open an a/c"), /*#__PURE__*/_react.default.createElement("i", {
    className: "icon-right fa fa-arrow-right"
  }))), /*#__PURE__*/_react.default.createElement("div", {
    className: "mobile-nav-toggler",
    onClick: handleOpen
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "icon lnr-icon-bars"
  })))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "mobile-menu"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "menu-backdrop",
    onClick: function onClick() {
      handleRemove();
      handleRemove2();
    }
  }), /*#__PURE__*/_react.default.createElement("nav", {
    className: "menu-box"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "upper-box"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "nav-logo"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: "/assets/images/logo-2.png",
    alt: "",
    title: ""
  }))), /*#__PURE__*/_react.default.createElement("div", {
    className: "close-btn",
    onClick: function onClick() {
      handleRemove();
      handleRemove2();
    }
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon fa fa-times"
  }))), /*#__PURE__*/_react.default.createElement("ul", {
    className: "navigation clearfix"
  }, /*#__PURE__*/_react.default.createElement(_MobileMenu.default, null)), /*#__PURE__*/_react.default.createElement("ul", {
    className: "contact-list-one"
  }, /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon lnr-icon-phone-handset"
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "title"
  }, "Call Now"), /*#__PURE__*/_react.default.createElement("div", {
    className: "text"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, "+92 (8800) - 98670"))), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon lnr-icon-envelope1"
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "title"
  }, "Send Email"), /*#__PURE__*/_react.default.createElement("div", {
    className: "text"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, "help@company.com"))), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement("i", {
    className: "icon lnr-icon-map-marker"
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "title"
  }, "Address"), /*#__PURE__*/_react.default.createElement("div", {
    className: "text"
  }, "66 Broklyant, New York India 3269"))), /*#__PURE__*/_react.default.createElement("ul", {
    className: "social-links"
  }, /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fa-brands fa-x-twitter"
  }))), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fab fa-facebook-f"
  }))), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fab fa-pinterest"
  }))), /*#__PURE__*/_react.default.createElement("li", null, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fab fa-instagram"
  })))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "search-popup ".concat(isSearchActive ? "active" : "")
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "search-back-drop",
    onClick: handleToggle
  }), /*#__PURE__*/_react.default.createElement("button", {
    className: "close-search",
    onClick: handleToggle
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "fa fa-times"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "search-inner"
  }, /*#__PURE__*/_react.default.createElement("form", {
    method: "post",
    action: "#"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/_react.default.createElement("input", {
    type: "search",
    name: "search-field",
    placeholder: "Search..."
  }), /*#__PURE__*/_react.default.createElement("button", {
    type: "submit"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fa fa-search"
  })))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "sticky-header ".concat(scroll ? "fixed-header animated slideInDown" : "")
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "auto-container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "inner-container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "logo"
  }, /*#__PURE__*/_react.default.createElement(_link.default, {
    href: "#",
    title: ""
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: "/assets/images/logo-2.png",
    alt: "",
    title: ""
  }))), /*#__PURE__*/_react.default.createElement("div", {
    className: "nav-outer"
  }, /*#__PURE__*/_react.default.createElement("nav", {
    className: "main-menu"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "navbar-collapse show collapse clearfix"
  }, /*#__PURE__*/_react.default.createElement("ul", {
    className: "navigation clearfix"
  }, /*#__PURE__*/_react.default.createElement(_NavLinks.default, null)))), /*#__PURE__*/_react.default.createElement("div", {
    className: "mobile-nav-toggler",
    onClick: handleOpen
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "icon lnr-icon-bars"
  })))))));
};
var _default = exports.default = Header;