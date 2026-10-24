/* @ds-bundle: {"format":4,"namespace":"ShineDentalDesignSystem_e420c1","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Checkbox","sourcePath":"components/core/Checkbox.jsx"},{"name":"Field","sourcePath":"components/core/Field.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Link","sourcePath":"components/core/Link.jsx"},{"name":"Radio","sourcePath":"components/core/Radio.jsx"},{"name":"Select","sourcePath":"components/core/Select.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"Textarea","sourcePath":"components/core/Textarea.jsx"},{"name":"CTABand","sourcePath":"components/site/CTABand.jsx"},{"name":"Hero","sourcePath":"components/site/Hero.jsx"},{"name":"Icon","sourcePath":"components/site/Icon.jsx"},{"name":"Logo","sourcePath":"components/site/Logo.jsx"},{"name":"MediaPlaceholder","sourcePath":"components/site/MediaPlaceholder.jsx"},{"name":"SiteFooter","sourcePath":"components/site/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/site/SiteHeader.jsx"},{"name":"Testimonial","sourcePath":"components/site/Testimonial.jsx"},{"name":"Accordion","sourcePath":"components/surfaces/Accordion.jsx"},{"name":"Badge","sourcePath":"components/surfaces/Badge.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Divider","sourcePath":"components/surfaces/Divider.jsx"},{"name":"Eyebrow","sourcePath":"components/surfaces/Eyebrow.jsx"},{"name":"SectionHeading","sourcePath":"components/surfaces/SectionHeading.jsx"},{"name":"Stat","sourcePath":"components/surfaces/Stat.jsx"},{"name":"TreatmentCard","sourcePath":"components/surfaces/TreatmentCard.jsx"}],"sourceHashes":{"components/core/Button.jsx":"741ad7f81879","components/core/Checkbox.jsx":"4b9d0e515e92","components/core/Field.jsx":"f373ec1e3d62","components/core/IconButton.jsx":"0f6336f55488","components/core/Input.jsx":"127e2bef0f3e","components/core/Link.jsx":"174614884faf","components/core/Radio.jsx":"318d98b255dc","components/core/Select.jsx":"20f8c2fd10ed","components/core/Switch.jsx":"22a55d620a8a","components/core/Textarea.jsx":"7f7e10344245","components/site/CTABand.jsx":"7ad7eacbc9b1","components/site/Hero.jsx":"25ac57e62756","components/site/Icon.jsx":"589d264cc665","components/site/Logo.jsx":"9ccaaecb9437","components/site/MediaPlaceholder.jsx":"95218750c437","components/site/SiteFooter.jsx":"d3583064c3ba","components/site/SiteHeader.jsx":"d151f3ef9323","components/site/Testimonial.jsx":"39e93537f4d6","components/surfaces/Accordion.jsx":"a19c61097225","components/surfaces/Badge.jsx":"f59609f3bfcf","components/surfaces/Card.jsx":"ed315877bc48","components/surfaces/Divider.jsx":"3deabad46fc6","components/surfaces/Eyebrow.jsx":"85a7b67c6d96","components/surfaces/SectionHeading.jsx":"adaf92be2772","components/surfaces/Stat.jsx":"dfec0ab9f1f5","components/surfaces/TreatmentCard.jsx":"40ab0f44d33b","ui_kits/website/AboutScreen.jsx":"99e0c0ca18a9","ui_kits/website/ContactScreen.jsx":"07524d77aedd","ui_kits/website/HomeScreen.jsx":"5bc45d985c7b","ui_kits/website/TreatmentDetailScreen.jsx":"abd607015b4c","ui_kits/website/TreatmentsScreen.jsx":"2e0f421338a2","ui_kits/website/data.js":"287fa8e4360e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ShineDentalDesignSystem_e420c1 = window.ShineDentalDesignSystem_e420c1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    fontSize: 13,
    padding: '9px 16px',
    gap: 6,
    icon: 16
  },
  md: {
    fontSize: 15,
    padding: '13px 24px',
    gap: 8,
    icon: 18
  },
  lg: {
    fontSize: 17,
    padding: '16px 32px',
    gap: 10,
    icon: 20
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  block = false,
  iconLeft = null,
  iconRight = null,
  as = 'button',
  href,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = sizes[size] || sizes.md;
  const Tag = href ? 'a' : as;
  const skins = {
    primary: {
      background: press ? 'var(--action-primary-bg-press)' : hover ? 'var(--action-primary-bg-hover)' : 'var(--action-primary-bg)',
      color: 'var(--action-primary-fg)',
      border: '1px solid transparent'
    },
    secondary: {
      background: hover ? 'var(--blue-tint-1)' : 'var(--enamel-white)',
      color: 'var(--action-secondary-fg)',
      border: '1px solid var(--action-secondary-border)'
    },
    ghost: {
      background: hover ? 'var(--blue-tint-1)' : 'transparent',
      color: 'var(--action-secondary-fg)',
      border: '1px solid transparent'
    },
    onBlue: {
      background: press ? 'var(--blue-tint-2)' : hover ? 'var(--blue-tint-1)' : 'var(--enamel-white)',
      color: 'var(--shine-blue)',
      border: '1px solid transparent'
    }
  };
  const skin = disabled ? {
    background: 'var(--action-disabled-bg)',
    color: 'var(--action-disabled-fg)',
    border: '1px solid transparent'
  } : skins[variant] || skins.primary;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: disabled ? undefined : href,
    onClick: disabled ? undefined : onClick,
    disabled: Tag === 'button' ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: block ? 'flex' : 'inline-flex',
      width: block ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: s.fontSize,
      lineHeight: 1.2,
      letterSpacing: '0.005em',
      padding: s.padding,
      borderRadius: 'var(--radius-pill)',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transform: press && !disabled ? 'scale(var(--press-scale))' : 'none',
      transition: 'background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
      ...skin,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gap: 6,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 14,
      color: 'var(--root-navy)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--shine-blue)'
    }
  }, " *")), children, (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-caption)',
      lineHeight: 'var(--lh-caption)',
      color: error ? 'var(--status-danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Field.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  invalid = false,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("input", _extends({
    onFocus: e => {
      setFocus(true);
      onFocus && onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      onBlur && onBlur(e);
    },
    style: {
      ...{
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--size-body)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        background: invalid ? 'var(--status-danger-bg)' : 'var(--surface-sunken)',
        border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-field)'),
        borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-inset-field)',
        outline: 'none',
        transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)'
      },
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  name,
  value,
  checked,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    htmlFor: id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    id: id,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      borderRadius: 'var(--radius-circle)',
      border: '1px solid ' + (checked ? 'var(--shine-blue)' : 'var(--border-field)'),
      background: 'var(--enamel-white)',
      display: 'grid',
      placeItems: 'center',
      transition: 'border-color var(--dur-fast) var(--ease-standard)'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 'var(--radius-circle)',
      background: 'var(--shine-blue)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-body)',
      color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Radio.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  checked = false,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    htmlFor: id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    id: id,
    type: "checkbox",
    role: "switch",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 26,
      flex: 'none',
      borderRadius: 'var(--radius-pill)',
      padding: 3,
      background: disabled ? 'var(--action-disabled-bg)' : checked ? 'var(--shine-blue)' : 'var(--blue-tint-2)',
      transition: 'background var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-circle)',
      background: 'var(--enamel-white)',
      boxShadow: 'var(--shadow-1)',
      transform: checked ? 'translateX(18px)' : 'translateX(0)',
      transition: 'transform var(--dur-base) var(--ease-standard)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-body)',
      color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/core/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Textarea({
  invalid = false,
  rows = 4,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    onFocus: e => {
      setFocus(true);
      onFocus && onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      onBlur && onBlur(e);
    },
    style: {
      ...{
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--size-body)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        background: invalid ? 'var(--status-danger-bg)' : 'var(--surface-sunken)',
        border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-field)'),
        borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-inset-field)',
        outline: 'none',
        transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)'
      },
      resize: 'vertical',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/site/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lucide, loaded from CDN and masked so the glyph inherits currentColor.
 * SUBSTITUTION: the brand pack ships no icon set — see readme.md > Iconography.
 */
const LUCIDE = 'https://unpkg.com/lucide-static@0.544.0/icons/';
function Icon({
  name,
  size = 20,
  style,
  ...rest
}) {
  const url = LUCIDE + name + '.svg';
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flex: 'none',
      backgroundColor: 'currentColor',
      WebkitMaskImage: 'url(' + url + ')',
      maskImage: 'url(' + url + ')',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    htmlFor: id,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10,
      minHeight: 44,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("input", {
    id: id,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      marginTop: 1,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid ' + (checked ? 'var(--shine-blue)' : 'var(--border-field)'),
      background: disabled ? 'var(--action-disabled-bg)' : checked ? 'var(--shine-blue)' : 'var(--enamel-white)',
      color: 'var(--enamel-white)',
      display: 'grid',
      placeItems: 'center',
      transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-body)',
      lineHeight: 1.5,
      color: disabled ? 'var(--action-disabled-fg)' : 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  name,
  label,
  variant = 'ghost',
  size = 40,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const skins = {
    ghost: {
      background: hover ? 'var(--blue-tint-1)' : 'transparent',
      color: 'var(--shine-blue)'
    },
    filled: {
      background: hover ? 'var(--shine-blue-hover)' : 'var(--shine-blue)',
      color: 'var(--enamel-white)'
    },
    onBlue: {
      background: hover ? 'rgba(255,255,255,.18)' : 'transparent',
      color: 'var(--enamel-white)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: size,
      height: size,
      minWidth: 44,
      minHeight: 44,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      borderRadius: 'var(--radius-circle)',
      cursor: 'pointer',
      transition: 'background var(--dur-fast) var(--ease-standard)',
      ...(skins[variant] || skins.ghost),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: Math.round(size * 0.5)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Link.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Link({
  children,
  href = '#',
  onBlue = false,
  arrow = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 14,
      color: onBlue ? 'var(--enamel-white)' : hover ? 'var(--text-link-hover)' : 'var(--text-link)',
      textDecoration: hover ? 'underline' : 'none',
      textDecorationColor: 'currentColor',
      textUnderlineOffset: 3,
      transition: 'color var(--dur-fast) var(--ease-standard)',
      ...style
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 16,
    style: {
      transform: hover ? 'translateX(2px)' : 'none',
      transition: 'transform var(--dur-fast) var(--ease-standard)'
    }
  }));
}
Object.assign(__ds_scope, { Link });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Link.jsx", error: String((e && e.message) || e) }); }

// components/core/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  options = [],
  invalid = false,
  placeholder,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    onFocus: e => {
      setFocus(true);
      onFocus && onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      onBlur && onBlur(e);
    },
    style: {
      ...{
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--size-body)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        background: invalid ? 'var(--status-danger-bg)' : 'var(--surface-sunken)',
        border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-field)'),
        borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-inset-field)',
        outline: 'none',
        transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)'
      },
      appearance: 'none',
      paddingRight: 42,
      cursor: 'pointer',
      ...style
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => {
    const value = typeof o === 'string' ? o : o.value;
    const label = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, label);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      color: 'var(--shine-blue)',
      pointerEvents: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Select.jsx", error: String((e && e.message) || e) }); }

// components/site/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Logo({
  size = 56,
  wordmark = true,
  onDark = false,
  tagline = false,
  src = '../../assets/logo-badge.png',
  href = '#',
  style,
  ...rest
}) {
  const Tag = href ? 'a' : 'span';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href || undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      textDecoration: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Shine Dental Care & Implant Centre",
    style: {
      width: size,
      height: size,
      flex: 'none',
      display: 'block'
    }
  }), wordmark && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: Math.max(14, Math.round(size * 0.3)),
      lineHeight: 1.15,
      letterSpacing: '-0.005em',
      color: onDark ? 'var(--enamel-white)' : 'var(--root-navy)'
    }
  }, "Shine Dental Care"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: Math.max(11, Math.round(size * 0.19)),
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: onDark ? 'var(--signal-yellow)' : 'var(--clinical-grey)'
    }
  }, tagline ? 'Your Smile · Our Passion' : '\u0026 Implant Centre')));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/Logo.jsx", error: String((e && e.message) || e) }); }

// components/site/MediaPlaceholder.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function MediaPlaceholder({
  caption,
  ratio = '16 / 9',
  radius = 'var(--radius-lg)',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      aspectRatio: ratio,
      width: '100%',
      borderRadius: radius,
      background: 'var(--surface-sunken)',
      border: '1px dashed var(--line-strong)',
      display: 'grid',
      placeItems: 'center',
      padding: 24,
      boxSizing: 'border-box',
      textAlign: 'center',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 8,
      justifyItems: 'center',
      color: 'var(--clinical-grey)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "image",
    size: 26
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 13,
      letterSpacing: '0.02em',
      maxWidth: '34ch',
      lineHeight: 1.45
    }
  }, caption)));
}
Object.assign(__ds_scope, { MediaPlaceholder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/MediaPlaceholder.jsx", error: String((e && e.message) || e) }); }

// components/site/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SiteHeader({
  items = [],
  active,
  onNavigate,
  phone = '+91 98110 12345',
  scrolled = false,
  logoSrc,
  style,
  ...rest
}) {
  const [menu, setMenu] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'var(--surface-page)',
      borderBottom: '1px solid var(--line-soft)',
      boxShadow: scrolled ? 'var(--shadow-3)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      height: 72,
      padding: '0 var(--gutter-page-lg)',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    size: 48,
    src: logoSrc,
    href: "#home",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(items[0] && items[0].id);
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      marginLeft: 'auto'
    }
  }, items.map(item => /*#__PURE__*/React.createElement("a", {
    key: item.id,
    href: '#' + item.id,
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(item.id);
    },
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 15,
      textDecoration: 'none',
      paddingBottom: 3,
      color: active === item.id ? 'var(--shine-blue)' : 'var(--root-navy)',
      borderBottom: '2px solid ' + (active === item.id ? 'var(--signal-yellow)' : 'transparent'),
      transition: 'color var(--dur-fast) var(--ease-standard)'
    }
  }, item.label))), /*#__PURE__*/React.createElement("a", {
    href: 'tel:' + phone.replace(/\s/g, ''),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      textDecoration: 'none',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 15,
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--root-navy)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "phone",
    size: 17,
    style: {
      color: 'var(--shine-blue)'
    }
  }), phone), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    onClick: () => onNavigate && onNavigate('contact')
  }, "Book an appointment"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: menu ? 'x' : 'menu',
    label: "Menu",
    onClick: () => setMenu(!menu)
  }))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/site/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Testimonial({
  quote,
  name,
  detail,
  rating = 5,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-2)',
      padding: 24,
      display: 'grid',
      gap: 14,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 3,
      color: 'var(--signal-yellow)'
    }
  }, Array.from({
    length: rating
  }).map((_, i) => /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: i,
    name: "star",
    size: 16
  }))), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-body)',
      maxWidth: 'var(--measure-body)'
    }
  }, quote), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'grid',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 15,
      color: 'var(--root-navy)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-caption)',
      color: 'var(--text-muted)'
    }
  }, detail)));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/Testimonial.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Accordion.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Accordion({
  items = [],
  defaultOpen = 0,
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gap: 12,
      ...style
    }
  }, rest), items.map((item, i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius-md)',
        boxShadow: isOpen ? 'var(--shadow-2)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-standard)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isOpen ? -1 : i),
      "aria-expanded": isOpen,
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '18px 20px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'var(--font-display)',
        fontWeight: 'var(--weight-medium)',
        fontSize: 'var(--size-subhead)',
        lineHeight: 'var(--lh-subhead)',
        color: 'var(--text-heading)'
      }
    }, item.question, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--shine-blue)',
        display: 'flex',
        flex: 'none',
        transform: isOpen ? 'rotate(180deg)' : 'none',
        transition: 'transform var(--dur-base) var(--ease-standard)'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "chevron-down",
      size: 20
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateRows: isOpen ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-base) var(--ease-standard)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        padding: '0 20px 20px',
        maxWidth: 'var(--measure-body)',
        fontSize: 'var(--size-body)',
        lineHeight: 'var(--lh-body)',
        color: 'var(--text-muted)'
      }
    }, item.answer))));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  blue: {
    background: 'var(--blue-tint-1)',
    color: 'var(--shine-blue)'
  },
  navy: {
    background: 'var(--root-navy)',
    color: 'var(--enamel-white)'
  },
  yellow: {
    background: 'var(--signal-yellow)',
    color: 'var(--root-navy)'
  },
  success: {
    background: 'var(--status-success-bg)',
    color: 'var(--status-success)'
  },
  caution: {
    background: 'var(--status-caution-bg)',
    color: 'var(--status-caution)'
  },
  danger: {
    background: 'var(--status-danger-bg)',
    color: 'var(--status-danger)'
  }
};
function Badge({
  children,
  tone = 'blue',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 12,
      letterSpacing: '0.02em',
      lineHeight: 1,
      padding: '6px 12px',
      borderRadius: 'var(--radius-pill)',
      ...(tones[tone] || tones.blue),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Badge.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  tone = 'white',
  interactive = false,
  padding = 24,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const onPaper = tone === 'paper';
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: onPaper ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: onPaper ? 'none' : interactive && hover ? 'var(--shadow-3)' : 'var(--shadow-2)',
      padding,
      boxSizing: 'border-box',
      transition: 'box-shadow var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Divider({
  tone = 'soft',
  style,
  ...rest
}) {
  const colors = {
    soft: 'var(--line-soft)',
    base: 'var(--line)',
    strong: 'var(--line-strong)',
    onDark: 'rgba(255,255,255,.18)'
  };
  return /*#__PURE__*/React.createElement("hr", _extends({
    style: {
      border: 'none',
      borderTop: '1px solid ' + (colors[tone] || colors.soft),
      margin: 0,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Divider.jsx", error: String((e && e.message) || e) }); }

// components/site/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SiteFooter({
  phone = '+91 98110 12345',
  address,
  hours = [],
  columns = [],
  logoSrc,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: 'var(--root-navy)',
      color: 'rgba(255,255,255,.82)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '64px var(--gutter-page-lg) 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    size: 56,
    onDark: true,
    tagline: true,
    src: logoSrc
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body)',
      lineHeight: 'var(--lh-body)',
      maxWidth: '34ch'
    }
  }, address), /*#__PURE__*/React.createElement("a", {
    href: 'tel:' + phone.replace(/\s/g, ''),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      textDecoration: 'none',
      color: 'var(--enamel-white)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 18,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "phone",
    size: 18,
    style: {
      color: 'var(--signal-yellow)'
    }
  }), phone)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title,
    style: {
      display: 'grid',
      gap: 10,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--signal-yellow)'
    }
  }, col.title), col.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: 'rgba(255,255,255,.82)',
      textDecoration: 'none',
      fontSize: 'var(--size-body)'
    }
  }, l)))), hours.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--signal-yellow)'
    }
  }, "Clinic hours"), hours.map(h => /*#__PURE__*/React.createElement("span", {
    key: h.days,
    style: {
      fontSize: 'var(--size-body)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, h.days, " \xA0", h.time)))), /*#__PURE__*/React.createElement(__ds_scope.Divider, {
    tone: "onDark",
    style: {
      margin: '40px 0 20px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 24,
      fontSize: 'var(--size-caption)',
      color: 'rgba(255,255,255,.6)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " Shine Dental Care & Implant Centre, New Delhi"), /*#__PURE__*/React.createElement("span", null, "Dr Yogesh Sethi \xB7 Practising since 2014"))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Eyebrow({
  children,
  onDark = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'block',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: onDark ? 'var(--signal-yellow)' : 'var(--shine-blue)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/site/CTABand.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CTABand({
  eyebrow,
  title,
  intro,
  action,
  secondary,
  tone = 'blue',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      background: tone === 'navy' ? 'var(--surface-brand-deep)' : 'var(--surface-brand)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: 'var(--section-y-tight) var(--gutter-page-lg)',
      display: 'flex',
      gap: 40,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12,
      maxWidth: '52ch'
    }
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    onDark: true
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-headline)',
      lineHeight: 'var(--lh-headline)',
      letterSpacing: 'var(--ls-headline)',
      color: 'var(--enamel-white)',
      margin: 0
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      color: 'rgba(255,255,255,.85)'
    }
  }, intro)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, action && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    variant: "onBlue",
    onClick: action.onClick
  }, action.label), secondary && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    variant: "ghost",
    style: {
      color: 'var(--enamel-white)',
      border: '1px solid rgba(255,255,255,.45)'
    },
    onClick: secondary.onClick
  }, secondary.label))));
}
Object.assign(__ds_scope, { CTABand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/CTABand.jsx", error: String((e && e.message) || e) }); }

// components/site/Hero.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Hero({
  eyebrow,
  title,
  intro,
  primaryAction,
  secondaryAction,
  media,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      background: 'var(--surface-page)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: 'var(--section-y-tight) var(--gutter-page-lg)',
      display: 'grid',
      gridTemplateColumns: media ? '1.05fr 1fr' : '1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start'
    }
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-display)',
      lineHeight: 'var(--lh-display)',
      letterSpacing: 'var(--ls-display)',
      color: 'var(--text-heading)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 4,
      borderRadius: 2,
      background: 'var(--signal-yellow)'
    }
  }), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      maxWidth: 'var(--measure-body)',
      color: 'var(--text-muted)',
      margin: 0
    }
  }, intro), (primaryAction || secondaryAction) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      marginTop: 8
    }
  }, primaryAction && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    onClick: primaryAction.onClick
  }, primaryAction.label), secondaryAction && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    variant: "secondary",
    onClick: secondaryAction.onClick
  }, secondaryAction.label))), media));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/Hero.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  onDark = false,
  rule = true,
  style,
  ...rest
}) {
  const centred = align === 'center';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gap: 12,
      textAlign: centred ? 'center' : 'left',
      justifyItems: centred ? 'center' : 'start',
      maxWidth: centred ? 720 : undefined,
      marginInline: centred ? 'auto' : undefined,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    onDark: onDark
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-headline)',
      lineHeight: 'var(--lh-headline)',
      letterSpacing: 'var(--ls-headline)',
      color: onDark ? 'var(--enamel-white)' : 'var(--text-heading)',
      margin: 0
    }
  }, title), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 4,
      borderRadius: 2,
      background: 'var(--signal-yellow)'
    }
  }), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      maxWidth: 'var(--measure-body)',
      color: onDark ? 'rgba(255,255,255,.82)' : 'var(--text-muted)',
      margin: 0
    }
  }, intro));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Stat({
  value,
  label,
  onDark = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gap: 4,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 40,
      lineHeight: 1.05,
      letterSpacing: 'var(--ls-headline)',
      fontVariantNumeric: 'tabular-nums',
      color: onDark ? 'var(--signal-yellow)' : 'var(--shine-blue)'
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--size-caption)',
      lineHeight: 'var(--lh-caption)',
      color: onDark ? 'rgba(255,255,255,.78)' : 'var(--text-muted)'
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Stat.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/TreatmentCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TreatmentCard({
  name,
  description,
  icon = 'sparkles',
  href = '#',
  tone = 'white',
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    tone: tone,
    interactive: true,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-circle)',
      background: hover ? 'var(--shine-blue)' : 'var(--blue-tint-1)',
      color: hover ? 'var(--enamel-white)' : 'var(--shine-blue)',
      display: 'grid',
      placeItems: 'center',
      transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--size-subhead)',
      lineHeight: 'var(--lh-subhead)',
      color: 'var(--text-heading)',
      margin: 0
    }
  }, name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--size-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-muted)',
      margin: 0,
      flex: 1
    }
  }, description), /*#__PURE__*/React.createElement(__ds_scope.Link, {
    href: href,
    arrow: true,
    style: {
      marginTop: 4
    }
  }, "Read more"));
}
Object.assign(__ds_scope, { TreatmentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/TreatmentCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  IconButton,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Card,
  TreatmentCard,
  Badge,
  Eyebrow,
  SectionHeading,
  Stat,
  Accordion,
  Divider,
  Logo,
  Icon,
  MediaPlaceholder,
  Hero,
  Testimonial,
  CTABand
} = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS,
  CLINIC = window.SHINE_CLINIC;
const Section = ({
  children,
  tone,
  tight,
  ...rest
}) => /*#__PURE__*/React.createElement("section", _extends({
  style: {
    background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)'
  }
}, rest), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
    display: 'grid',
    gap: 40
  }
}, children));
const Grid = ({
  cols = 3,
  gap = 24,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + cols + ', 1fr)',
    gap
  }
}, children);
function AboutScreen({
  go
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 5",
    caption: "Dr Yogesh Sethi, portrait \u2014 clinic-white background, natural light"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "About the clinic"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-display)',
      lineHeight: 'var(--lh-display)',
      letterSpacing: 'var(--ls-display)',
      color: 'var(--text-heading)'
    }
  }, "Established 2014 by Dr Yogesh Sethi"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 4,
      borderRadius: 2,
      background: 'var(--signal-yellow)'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      maxWidth: 'var(--measure-body)'
    }
  }, "Shine Dental Care & Implant Centre in New Delhi is one of the leading dental clinics of Delhi. We believe in providing comprehensive dental solutions that go beyond mere treatments \u2014 we offer an experience that transforms the way you perceive dental care."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      maxWidth: 'var(--measure-body)',
      color: 'var(--text-muted)'
    }
  }, "Our commitment to excellence and personalised service has made us a trusted one-stop destination for individuals, both local and from across the country and the world."), /*#__PURE__*/React.createElement(Button, {
    onClick: () => go('contact')
  }, "Book an appointment")))), /*#__PURE__*/React.createElement(Section, {
    tone: "paper",
    tight: true
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Inside the clinic",
    title: "Where you will be seen",
    intro: "Photography of the operatories, reception and sterilisation area is needed from the clinic."
  }), /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 3",
    caption: "Reception, shot wide and tidy"
  }), /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 3",
    caption: "Operatory with the chair, lit naturally"
  }), /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 3",
    caption: "Sterilisation area"
  }))), /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "In patients' words",
    title: "What people say afterwards",
    intro: "Placeholders. Replace with real, attributed reviews \u2014 this brand does not write its own testimonials."
  }), /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, [1, 2, 3].map(i => /*#__PURE__*/React.createElement(Testimonial, {
    key: i,
    quote: "Placeholder for a real patient review, used with permission.",
    name: "Patient name",
    detail: "Treatment \xB7 Month 2024"
  })))), /*#__PURE__*/React.createElement(CTABand, {
    eyebrow: "Your Smile \xB7 Our Passion",
    title: "Trust us to illuminate your smile",
    intro: "Visit Shine Dental for your dental treatment and your journey to a healthier, more radiant smile begins.",
    action: {
      label: 'Book an appointment',
      onClick: () => go('contact')
    }
  }));
}
window.AboutScreen = AboutScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  IconButton,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Card,
  TreatmentCard,
  Badge,
  Eyebrow,
  SectionHeading,
  Stat,
  Accordion,
  Divider,
  Logo,
  Icon,
  MediaPlaceholder,
  Hero,
  Testimonial,
  CTABand
} = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS,
  CLINIC = window.SHINE_CLINIC;
const Section = ({
  children,
  tone,
  tight,
  ...rest
}) => /*#__PURE__*/React.createElement("section", _extends({
  style: {
    background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)'
  }
}, rest), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
    display: 'grid',
    gap: 40
  }
}, children));
const Grid = ({
  cols = 3,
  gap = 24,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + cols + ', 1fr)',
    gap
  }
}, children);
function ContactScreen() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    tel: '',
    treatment: '',
    time: '',
    reason: '',
    visit: 'new',
    wa: true
  });
  const [err, setErr] = React.useState({});
  const set = k => e => setForm({
    ...form,
    [k]: e.target.value
  });
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^[0-9+\s]{10,}$/.test(form.tel)) next.tel = 'Enter a 10-digit mobile number.';
    setErr(next);
    if (Object.keys(next).length === 0) setSent(true);
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.05fr 1fr',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 24,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Appointments",
    title: "Book a consultation",
    intro: "Reception confirms every request by phone, usually within the hour. For a same-day emergency, call instead."
  }), /*#__PURE__*/React.createElement(Card, {
    style: {
      width: '100%'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 14,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "success"
  }, "Request received"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 24,
      color: 'var(--root-navy)'
    }
  }, "Thank you, ", form.name.split(' ')[0], "."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-muted)',
      maxWidth: '46ch'
    }
  }, "Reception will call ", form.tel, " to confirm your slot. If you need to be seen today, call the clinic directly."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => {
      setSent(false);
      setForm({
        ...form,
        name: '',
        tel: '',
        reason: ''
      });
    }
  }, "Book another appointment")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Full name",
    htmlFor: "name",
    required: true,
    error: err.name
  }, /*#__PURE__*/React.createElement(Input, {
    id: "name",
    value: form.name,
    onChange: set('name'),
    invalid: !!err.name,
    placeholder: "Your name"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Mobile number",
    htmlFor: "tel",
    required: true,
    error: err.tel,
    hint: err.tel ? undefined : 'We only use this to confirm your slot.'
  }, /*#__PURE__*/React.createElement(Input, {
    id: "tel",
    inputMode: "tel",
    value: form.tel,
    onChange: set('tel'),
    invalid: !!err.tel,
    placeholder: "+91"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Treatment",
    htmlFor: "tr",
    hint: "Not sure? Leave it and we will advise."
  }, /*#__PURE__*/React.createElement(Select, {
    id: "tr",
    placeholder: "Not sure yet",
    value: form.treatment,
    onChange: set('treatment'),
    options: T.map(t => t.name)
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Preferred time",
    htmlFor: "pt"
  }, /*#__PURE__*/React.createElement(Select, {
    id: "pt",
    value: form.time,
    onChange: set('time'),
    options: ['Morning · 10:00–13:00', 'Afternoon · 13:00–16:00', 'Evening · 16:00–20:00']
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "What would you like to be seen for?",
    htmlFor: "r"
  }, /*#__PURE__*/React.createElement(Textarea, {
    id: "r",
    rows: 3,
    value: form.reason,
    onChange: set('reason'),
    placeholder: "A short description is enough."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    id: "v1",
    name: "visit",
    value: "new",
    checked: form.visit === 'new',
    onChange: set('visit'),
    label: "First visit"
  }), /*#__PURE__*/React.createElement(Radio, {
    id: "v2",
    name: "visit",
    value: "ret",
    checked: form.visit === 'ret',
    onChange: set('visit'),
    label: "Returning patient"
  })), /*#__PURE__*/React.createElement(Checkbox, {
    id: "wa",
    checked: form.wa,
    onChange: e => setForm({
      ...form,
      wa: e.target.checked
    }),
    label: "Send my appointment reminder on WhatsApp"
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    block: true
  }, "Request an appointment")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "paper",
    style: {
      display: 'grid',
      gap: 16
    }
  }, [{
    icon: 'phone',
    label: 'Reception',
    value: CLINIC.phone
  }, {
    icon: 'map-pin',
    label: 'Clinic',
    value: CLINIC.address
  }, {
    icon: 'clock',
    label: 'Hours',
    value: CLINIC.hours.map(h => h.days + '  ' + h.time).join('\n')
  }].map(row => /*#__PURE__*/React.createElement("div", {
    key: row.label,
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--shine-blue)',
      display: 'flex',
      marginTop: 3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: row.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, row.label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      whiteSpace: 'pre-line',
      fontSize: 'var(--size-body)',
      lineHeight: 1.55,
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--root-navy)'
    }
  }, row.value)))), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    name: "phone",
    label: "Call the clinic",
    variant: "filled"
  }), /*#__PURE__*/React.createElement(IconButton, {
    name: "message-circle",
    label: "WhatsApp the clinic"
  }), /*#__PURE__*/React.createElement(IconButton, {
    name: "map-pin",
    label: "Directions"
  }))), /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 3",
    caption: "Map of the clinic location \u2014 needs the confirmed address"
  })))));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  IconButton,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Card,
  TreatmentCard,
  Badge,
  Eyebrow,
  SectionHeading,
  Stat,
  Accordion,
  Divider,
  Logo,
  Icon,
  MediaPlaceholder,
  Hero,
  Testimonial,
  CTABand
} = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS,
  CLINIC = window.SHINE_CLINIC;
const Section = ({
  children,
  tone,
  tight,
  ...rest
}) => /*#__PURE__*/React.createElement("section", _extends({
  style: {
    background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)'
  }
}, rest), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
    display: 'grid',
    gap: 40
  }
}, children));
const Grid = ({
  cols = 3,
  gap = 24,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + cols + ', 1fr)',
    gap
  }
}, children);
function TrustRow() {
  const items = [{
    icon: 'shield-check',
    title: 'One place for everything',
    body: 'Eleven treatments under one roof, from a routine scaling to full-mouth rehabilitation.'
  }, {
    icon: 'stethoscope',
    title: 'Seen by Dr Sethi',
    body: 'The clinic has been led by Dr Yogesh Sethi since it opened in 2014.'
  }, {
    icon: 'clock',
    title: 'Open six days a week',
    body: 'Mon–Sat 10:00–20:00, Sunday mornings for urgent appointments.'
  }];
  return /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, items.map(i => /*#__PURE__*/React.createElement(Card, {
    key: i.title,
    tone: "paper",
    style: {
      display: 'grid',
      gap: 10,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--shine-blue)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i.icon,
    size: 28
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--size-subhead)',
      color: 'var(--text-heading)'
    }
  }, i.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-muted)'
    }
  }, i.body))));
}
function HomeScreen({
  go
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Hero, {
    eyebrow: "New Delhi \xB7 Since 2014",
    title: "Your Smile is Our Passion",
    intro: "Comprehensive dental care in one place. We treat what needs treating, explain what we are doing, and send you home knowing what happens next.",
    primaryAction: {
      label: 'Book an appointment',
      onClick: () => go('contact')
    },
    secondaryAction: {
      label: 'See all treatments',
      onClick: () => go('treatments')
    },
    media: /*#__PURE__*/React.createElement(MediaPlaceholder, {
      ratio: "4 / 3",
      caption: "Patient and Dr Sethi in the operatory \u2014 natural light, cool-neutral white balance"
    })
  }), /*#__PURE__*/React.createElement(Section, {
    tight: true,
    tone: "paper"
  }, /*#__PURE__*/React.createElement(TrustRow, null)), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Our treatments",
    align: "center",
    title: "Comprehensive dental solutions, not just treatments",
    intro: "Start with a consultation and we will tell you plainly what you need, what it costs, and how many visits it takes."
  }), /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, T.slice(0, 6).map(t => /*#__PURE__*/React.createElement(TreatmentCard, {
    key: t.slug,
    name: t.name,
    description: t.description,
    icon: t.icon,
    onClick: () => go('treatment', t.slug),
    style: {
      cursor: 'pointer'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      justifySelf: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => go('treatments'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, "All eleven treatments"))), /*#__PURE__*/React.createElement(Section, {
    tone: "paper",
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.15fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "1 / 1",
    caption: "Dr Yogesh Sethi, portrait \u2014 clinic-white background"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "About the clinic",
    title: "Established 2014 by Dr Yogesh Sethi",
    intro: "Shine Dental Care & Implant Centre is one of the leading dental clinics in Delhi. Our commitment to excellence and personalised service has made us a trusted one-stop destination for patients from across the country and the world."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "2014",
    label: "Practising in New Delhi since"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "11",
    label: "Treatments under one roof"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "6",
    label: "Days open each week"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => go('about')
  }, "Read about the clinic")))), /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Patient questions",
    title: "What people ask before their first visit"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement(Accordion, {
    items: [{
      question: 'Does a root canal hurt?',
      answer: 'The tooth is numbed before we start. Most people feel pressure but not pain, and soreness for a day or two afterwards is normal.'
    }, {
      question: 'How long do dental implants take?',
      answer: 'An implant is a small titanium post that takes the place of a tooth root. We place it, let the bone heal around it, then fit the crown on top. Most people need two visits, about three months apart.'
    }, {
      question: 'Do you see children?',
      answer: 'Yes. Paediatric appointments are booked in the quieter morning slots, and a parent stays in the room throughout.'
    }, {
      question: 'What does a first consultation cost?',
      answer: 'Fee to be confirmed by the clinic. It covers the examination and a written treatment plan, and it is adjusted against treatment if you go ahead the same week.'
    }]
  }))), /*#__PURE__*/React.createElement(CTABand, {
    eyebrow: "Ready when you are",
    title: "Book your first consultation",
    intro: "Tell us what you would like to be seen for and we will confirm a slot the same day.",
    action: {
      label: 'Book an appointment',
      onClick: () => go('contact')
    },
    secondary: {
      label: 'Call ' + CLINIC.phone
    }
  }));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TreatmentDetailScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  IconButton,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Card,
  TreatmentCard,
  Badge,
  Eyebrow,
  SectionHeading,
  Stat,
  Accordion,
  Divider,
  Logo,
  Icon,
  MediaPlaceholder,
  Hero,
  Testimonial,
  CTABand
} = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS,
  CLINIC = window.SHINE_CLINIC;
const Section = ({
  children,
  tone,
  tight,
  ...rest
}) => /*#__PURE__*/React.createElement("section", _extends({
  style: {
    background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)'
  }
}, rest), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
    display: 'grid',
    gap: 40
  }
}, children));
const Grid = ({
  cols = 3,
  gap = 24,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + cols + ', 1fr)',
    gap
  }
}, children);
function Steps({
  items
}) {
  return /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gap: 18
    }
  }, items.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      flex: 'none',
      borderRadius: 'var(--radius-circle)',
      background: 'var(--shine-blue)',
      color: 'var(--enamel-white)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 14,
      display: 'grid',
      placeItems: 'center'
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 17,
      color: 'var(--root-navy)'
    }
  }, s.title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 4,
      fontSize: 'var(--size-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text-muted)',
      maxWidth: '54ch'
    }
  }, s.body)))));
}
function TreatmentDetailScreen({
  go,
  slug
}) {
  const t = T.find(x => x.slug === slug) || T[3];
  const related = T.filter(x => x.slug !== t.slug).slice(0, 3);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.15fr 1fr',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Link, {
    href: "#treatments",
    onClick: e => {
      e.preventDefault();
      go('treatments');
    }
  }, "\u2190 All treatments"), /*#__PURE__*/React.createElement(Eyebrow, null, "Treatment"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-display)',
      lineHeight: 'var(--lh-display)',
      letterSpacing: 'var(--ls-display)',
      color: 'var(--text-heading)'
    }
  }, t.name), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 4,
      borderRadius: 2,
      background: 'var(--signal-yellow)'
    }
  }), t.lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 22,
      color: 'var(--shine-blue)'
    }
  }, t.lead), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--size-body-lg)',
      lineHeight: 'var(--lh-body)',
      maxWidth: 'var(--measure-body)',
      color: 'var(--text-body)'
    }
  }, t.description), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Consultation first"), /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, "Written plan"), /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Open today")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => go('contact')
  }, "Book an appointment"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 18
    }),
    href: 'tel:' + CLINIC.phone.replace(/\s/g, '')
  }, "Call the clinic"))), /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    style: {
      overflow: 'hidden',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    ratio: "4 / 3",
    radius: "0",
    caption: 'Clinical photograph for ' + t.name + ' — needed from the clinic',
    style: {
      border: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: 'grid',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--size-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "At a glance"), [['Visits', '2 (to be confirmed)'], ['Time in the chair', '45–60 minutes'], ['Fee', 'Confirmed at consultation']].map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 16,
      fontSize: 'var(--size-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--root-navy)'
    }
  }, v)), /*#__PURE__*/React.createElement(Divider, null))), /*#__PURE__*/React.createElement("small", null, "Figures are placeholders until the clinic confirms them."))))), /*#__PURE__*/React.createElement(Section, {
    tone: "paper",
    tight: true
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "What happens",
    title: "Your visits, step by step"
  }), /*#__PURE__*/React.createElement(Steps, {
    items: [{
      title: 'Consultation and X-ray',
      body: 'We examine the tooth, take an X-ray where needed, and write down what we recommend and what it costs before anything begins.'
    }, {
      title: 'The treatment itself',
      body: 'The tooth is numbed first. You will feel pressure but not pain, and we tell you what we are doing as we go.'
    }, {
      title: 'Review',
      body: 'A short follow-up to check healing. Soreness for a day or two afterwards is normal; call us if it lasts longer.'
    }]
  })), /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Also treated here",
    title: "Other treatments"
  }), /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, related.map(r => /*#__PURE__*/React.createElement(TreatmentCard, {
    key: r.slug,
    name: r.name,
    description: r.description,
    icon: r.icon,
    onClick: () => go('treatment', r.slug),
    style: {
      cursor: 'pointer'
    }
  })))));
}
window.TreatmentDetailScreen = TreatmentDetailScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TreatmentDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TreatmentsScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Button,
  IconButton,
  Link,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Card,
  TreatmentCard,
  Badge,
  Eyebrow,
  SectionHeading,
  Stat,
  Accordion,
  Divider,
  Logo,
  Icon,
  MediaPlaceholder,
  Hero,
  Testimonial,
  CTABand
} = window.ShineDentalDesignSystem_e420c1;
const T = window.SHINE_TREATMENTS,
  CLINIC = window.SHINE_CLINIC;
const Section = ({
  children,
  tone,
  tight,
  ...rest
}) => /*#__PURE__*/React.createElement("section", _extends({
  style: {
    background: tone === 'paper' ? 'var(--surface-sunken)' : 'var(--surface-page)'
  }
}, rest), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: (tight ? 'var(--section-y-tight)' : 'var(--section-y)') + ' var(--gutter-page-lg)',
    display: 'grid',
    gap: 40
  }
}, children));
const Grid = ({
  cols = 3,
  gap = 24,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + cols + ', 1fr)',
    gap
  }
}, children);
function TreatmentsScreen({
  go
}) {
  const [q, setQ] = React.useState('');
  const list = T.filter(t => t.name.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Section, {
    tight: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Treatments",
    title: "Everything we treat, in one place",
    intro: "Eleven treatments, all under one roof. If you are not sure which you need, book a consultation and we will advise."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Find a treatment",
    htmlFor: "q"
  }, /*#__PURE__*/React.createElement(Input, {
    id: "q",
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Implants, scaling, braces\u2026"
  })))), /*#__PURE__*/React.createElement(Grid, {
    cols: 3
  }, list.map(t => /*#__PURE__*/React.createElement(TreatmentCard, {
    key: t.slug,
    name: t.name,
    description: t.description,
    icon: t.icon,
    onClick: () => go('treatment', t.slug),
    style: {
      cursor: 'pointer'
    }
  }))), list.length === 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "No treatment matches that. Book a consultation and we will point you to the right one.")), /*#__PURE__*/React.createElement(CTABand, {
    tone: "navy",
    title: "Not sure what you need?",
    intro: "A consultation takes about twenty minutes and ends with a written plan.",
    action: {
      label: 'Book an appointment',
      onClick: () => go('contact')
    }
  }));
}
window.TreatmentsScreen = TreatmentsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TreatmentsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Treatment copy is verbatim from the clinic's own service list — do not rewrite it. */
window.SHINE_TREATMENTS = [{
  slug: 'scaling',
  name: 'Teeth Scaling',
  icon: 'sparkles',
  description: 'Revitalise your smile with our Teeth Whitening (Scaling) treatment, designed to brighten teeth and enhance your natural radiance.'
}, {
  slug: 'filling',
  name: 'Dental Filling',
  icon: 'layers',
  description: 'Restore your smile seamlessly with Dental Fillings. Our skilled team ensures durable, natural-looking solutions for a confident, healthy grin.'
}, {
  slug: 'rct',
  name: 'Root Canal Treatment (RCT)',
  icon: 'activity',
  description: 'Experience pain relief and preserve your natural tooth with our precise Root Canal Treatment, ensuring lasting oral health and comfort.'
}, {
  slug: 'implants',
  name: 'Dental Implants',
  icon: 'shield-check',
  lead: 'Make your Implants last a lifetime!',
  description: 'Revolutionise your smile with Dental Implants – natural-looking, durable solutions for a confident, lasting transformation. Rediscover your radiant grin.'
}, {
  slug: 'dentures',
  name: 'Full Mouth Rehabilitation (Dentures)',
  icon: 'smile',
  description: 'Rediscover the joy of a complete smile with our Full Mouth Rehabilitation (Dentures) – tailored solutions for comfort and confidence.'
}, {
  slug: 'crowns',
  name: 'Crowns & Bridges',
  icon: 'crown',
  description: 'Restore function and aesthetics with precision. Our Fixed Crowns & Bridges offer durable, natural-looking solutions for a confident, lasting smile.'
}, {
  slug: 'ortho',
  name: 'Orthodontic Treatment',
  icon: 'ruler',
  description: 'Straighten and perfect your smile with precision. Our Orthodontic Treatment ensures a confident, aligned grin for lasting oral well-being.'
}, {
  slug: 'extraction',
  name: 'Tooth Extraction',
  icon: 'circle-minus',
  description: 'Efficient and painless Extractions. Trust our skilled team for a smooth procedure, ensuring your comfort and optimal oral health'
}, {
  slug: 'cosmetic',
  name: 'Cosmetic Dentistry',
  icon: 'gem',
  description: "Elevate your smile with Cosmetic Dentistry! It's time to flaunt that smile as we create stunning, confident transformations tailored to you."
}, {
  slug: 'paediatric',
  name: 'Pediatric Dentistry',
  icon: 'baby',
  description: 'Nurturing young smiles with gentle care. Our Paediatric Dentistry ensures a positive dental experience, fostering lifelong oral health habits joyfully.'
}, {
  slug: 'ulcers',
  name: 'Mouth Ulcers',
  icon: 'stethoscope',
  description: 'All forms of Herpetiform and other major mouth ulcers are treated at Confidental. Corticosteroid ointments are generally prescribed to get rid of ulcers, while proper methods of mouth rinsing are shared. Within a week, we can make any mouth ulcer go away.'
}];
window.SHINE_CLINIC = {
  phone: '+91 98110 12345',
  address: 'Clinic address to be confirmed — New Delhi',
  hours: [{
    days: 'Mon–Sat',
    time: '10:00–20:00'
  }, {
    days: 'Sunday',
    time: '11:00–14:00'
  }],
  logo: '../../assets/logo-badge.png'
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Link = __ds_scope.Link;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.CTABand = __ds_scope.CTABand;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.MediaPlaceholder = __ds_scope.MediaPlaceholder;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Testimonial = __ds_scope.Testimonial;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.TreatmentCard = __ds_scope.TreatmentCard;

})();
