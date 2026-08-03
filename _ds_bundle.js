/* @ds-bundle: {"format":4,"namespace":"TubbyTanksDesignSystem_4bde00","components":[{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"}],"sourceHashes":{"components/core/Card.jsx":"fb35cc01f9c3","components/feedback/Badge.jsx":"1dd20aae2260","components/feedback/Tag.jsx":"ea2acdc9ad2d","components/feedback/Toast.jsx":"508c309c7553","components/feedback/Tooltip.jsx":"4a9a8a5ecda5","components/forms/Button.jsx":"1487832520ab","components/forms/Checkbox.jsx":"c5d18956819b","components/forms/IconButton.jsx":"06c049a4c1eb","components/forms/Input.jsx":"3d08ca7c4b73","components/forms/Select.jsx":"1a9dc9fdd95e","components/forms/Switch.jsx":"adf4f247b12f","components/navigation/Tabs.jsx":"a6568cd40c1d","components/overlay/Dialog.jsx":"8cff507289cc","image-slot.js":"d797f41b7d66","ui_kits/tank-shop/cart.js":"f9325ad918dc","ui_kits/tank-shop/products-data.js":"6fa1f0c1ace1","ui_kits/website/Footer.jsx":"8088f582eff6","ui_kits/website/Hero.jsx":"ab05b929cc59","ui_kits/website/Nav.jsx":"ce926a405578","ui_kits/website/TrustStrip.jsx":"3457869b192b","ui_kits/website/WhyUsCard.jsx":"69562f27454f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TubbyTanksDesignSystem_4bde00 = window.TubbyTanksDesignSystem_4bde00 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Card.jsx
try { (() => {
function Card({
  title,
  children,
  image,
  hover = true
}) {
  const [h, setH] = React.useState(false);
  return React.createElement('div', {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: 'var(--surface-container-low)',
      border: `1px solid ${h && hover ? 'var(--tubby-blue)' : 'var(--card-border)'}`,
      borderRadius: 'var(--radius-card)',
      padding: 24,
      transition: 'transform .15s ease, border-color .15s ease, box-shadow .15s ease',
      transform: h && hover ? 'translateY(-4px)' : 'none',
      boxShadow: h && hover ? 'var(--shadow-card-hover)' : 'var(--shadow-card)'
    }
  }, image && React.createElement('div', {
    style: {
      width: '100%',
      height: 140,
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      marginBottom: 16,
      background: 'var(--surface-container-high)'
    }
  }, React.createElement('img', {
    src: image,
    alt: '',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), title && React.createElement('h3', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-card-h3-size)',
      fontWeight: 600,
      color: 'var(--ink)',
      margin: '0 0 8px'
    }
  }, title), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-body-md-size)',
      color: 'var(--on-surface-variant)',
      lineHeight: 'var(--lh-relaxed)'
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function Badge({
  children,
  tone = 'primary'
}) {
  const tones = {
    primary: {
      background: 'var(--tubby-blue)',
      color: 'var(--on-primary)'
    },
    sun: {
      background: 'var(--sun-yellow)',
      color: 'var(--ink)'
    },
    navy: {
      background: 'var(--ink)',
      color: '#fff'
    }
  };
  return React.createElement('span', {
    style: {
      ...tones[tone],
      borderRadius: 'var(--radius-full)',
      padding: '6px 16px',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-label-caps-size)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      display: 'inline-block'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  active,
  onClick
}) {
  return React.createElement('button', {
    onClick,
    style: {
      background: active ? 'var(--tubby-blue)' : 'var(--surface-container)',
      color: active ? '#fff' : 'var(--on-surface-variant)',
      border: 'none',
      borderRadius: 'var(--radius-full)',
      padding: '8px 18px',
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 14,
      cursor: 'pointer'
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  message,
  tone = 'primary',
  onClose
}) {
  const tones = {
    primary: {
      background: 'var(--ink)',
      color: '#fff'
    },
    error: {
      background: 'var(--error)',
      color: '#fff'
    }
  };
  return React.createElement('div', {
    style: {
      ...tones[tone],
      borderRadius: 'var(--radius-lg)',
      padding: '14px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: 'var(--shadow-float)',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      maxWidth: 360
    }
  }, React.createElement('span', {
    style: {
      flex: 1
    }
  }, message), onClose && React.createElement('button', {
    onClick: onClose,
    style: {
      background: 'none',
      border: 'none',
      color: 'inherit',
      cursor: 'pointer',
      fontSize: 16
    }
  }, '×'));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = React.useState(false);
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-block'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute',
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--ink)',
      color: '#fff',
      padding: '6px 12px',
      borderRadius: 'var(--radius-sm)',
      fontSize: 12,
      fontFamily: 'var(--font-body)',
      whiteSpace: 'nowrap',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  size = 'md',
  children,
  disabled,
  onClick,
  type = 'button'
}) {
  const pad = {
    sm: '8px 18px',
    md: '12px 24px',
    lg: '16px 32px'
  }[size];
  const fontSize = {
    sm: '13px',
    md: 'var(--text-button-size)',
    lg: '17px'
  }[size];
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize,
    borderRadius: 'var(--radius-full)',
    padding: pad,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'transform .15s ease, box-shadow .15s ease, background .15s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'center'
  };
  const variants = {
    primary: {
      background: 'var(--sun-yellow)',
      color: 'var(--ink)',
      boxShadow: 'var(--shadow-sun-glow)'
    },
    secondary: {
      background: 'var(--tubby-blue)',
      color: 'var(--on-primary)',
      boxShadow: 'none'
    },
    outline: {
      background: 'transparent',
      color: 'var(--tubby-blue)',
      border: '2px solid var(--tubby-blue)',
      boxShadow: 'none'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--on-surface-variant)',
      boxShadow: 'none'
    }
  };
  return React.createElement('button', {
    type,
    disabled,
    onClick,
    style: {
      ...base,
      ...variants[variant]
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.transform = 'translateY(-2px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'translateY(0)';
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--on-surface)',
      cursor: 'pointer'
    }
  }, React.createElement('input', {
    type: 'checkbox',
    checked,
    onChange,
    style: {
      width: 20,
      height: 20,
      accentColor: 'var(--tubby-blue)',
      borderRadius: 'var(--radius-sm)'
    }
  }), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  label,
  variant = 'ghost',
  onClick
}) {
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--on-surface)'
    },
    filled: {
      background: 'var(--tubby-blue)',
      color: 'var(--on-primary)'
    },
    subtle: {
      background: 'var(--surface-container)',
      color: 'var(--tubby-blue)'
    }
  };
  return React.createElement('button', {
    onClick,
    'aria-label': label,
    title: label,
    style: {
      ...variants[variant],
      width: 42,
      height: 42,
      borderRadius: 'var(--radius-full)',
      border: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background .15s ease'
    }
  }, React.createElement('i', {
    className: `lucide lucide-${icon}`,
    style: {
      width: 20,
      height: 20
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  type = 'text',
  error
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--on-surface-variant)',
      width: '100%'
    }
  }, label && React.createElement('span', null, label), React.createElement('input', {
    type,
    placeholder,
    style: {
      background: 'var(--surface-container-low)',
      border: `1px solid ${error ? 'var(--error)' : 'var(--card-border)'}`,
      borderRadius: 'var(--radius-input)',
      padding: '12px 16px',
      fontSize: 15,
      fontFamily: 'var(--font-body)',
      color: 'var(--on-surface)',
      outline: 'none'
    }
  }), error && React.createElement('span', {
    style: {
      color: 'var(--error)',
      fontSize: 12
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--on-surface-variant)',
      width: '100%'
    }
  }, label && React.createElement('span', null, label), React.createElement('select', {
    defaultValue: value,
    style: {
      background: 'var(--surface-container-low)',
      border: '1px solid var(--card-border)',
      borderRadius: 'var(--radius-input)',
      padding: '12px 16px',
      fontSize: 15,
      fontFamily: 'var(--font-body)',
      color: 'var(--on-surface)'
    }
  }, options.map(o => React.createElement('option', {
    key: o,
    value: o
  }, o))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  onLabel = 'Sales',
  offLabel = 'Rental'
}) {
  return React.createElement('button', {
    onClick: onChange,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: 'var(--surface-container)',
      borderRadius: 'var(--radius-full)',
      padding: 4,
      border: 'none',
      cursor: 'pointer',
      width: 200,
      position: 'relative',
      height: 44
    }
  }, React.createElement('div', {
    style: {
      position: 'absolute',
      top: 4,
      left: checked ? 4 : '50%',
      width: 'calc(50% - 4px)',
      height: 36,
      background: 'var(--tubby-blue)',
      borderRadius: 'var(--radius-full)',
      transition: 'left .2s ease'
    }
  }), React.createElement('span', {
    style: {
      flex: 1,
      zIndex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 13,
      color: checked ? 'var(--on-primary)' : 'var(--on-surface-variant)'
    }
  }, onLabel), React.createElement('span', {
    style: {
      flex: 1,
      zIndex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 13,
      color: !checked ? 'var(--on-primary)' : 'var(--on-surface-variant)'
    }
  }, offLabel));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs,
  active,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 4,
      background: 'var(--surface-container)',
      borderRadius: 'var(--radius-full)',
      padding: 4,
      width: 'fit-content'
    }
  }, tabs.map(t => React.createElement('button', {
    key: t,
    onClick: () => onChange(t),
    style: {
      border: 'none',
      cursor: 'pointer',
      padding: '10px 20px',
      borderRadius: 'var(--radius-full)',
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 14,
      background: active === t ? 'var(--tubby-blue)' : 'transparent',
      color: active === t ? '#fff' : 'var(--on-surface-variant)',
      transition: 'background .15s ease'
    }
  }, t)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(13,27,46,0.5)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }
  }, React.createElement('div', {
    style: {
      background: 'var(--surface-container-lowest)',
      borderRadius: 'var(--radius-xl)',
      padding: 32,
      maxWidth: 440,
      width: '90%',
      boxShadow: 'var(--shadow-float)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16
    }
  }, React.createElement('h3', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-card-h3-size)',
      color: 'var(--ink)',
      margin: 0
    }
  }, title), React.createElement('button', {
    onClick: onClose,
    style: {
      background: 'none',
      border: 'none',
      fontSize: 22,
      cursor: 'pointer',
      color: 'var(--on-surface-variant)'
    }
  }, '×')), children));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// image-slot.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever a design needs an image.
 * You control the slot's shape; it sizes to its container by default. When the search_stock_photos tool
 * is available, prefill the slot by default — write the photo's URL into
 * src (with credit/credit-href); the user can still fill or replace it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The sidecar is a SIBLING of the HTML file that uses this component: the
 * read is a document-relative fetch, and the host resolves the bridge's
 * sidecar writes into the previewed file's directory to match (same
 * contract as design_canvas.jsx). Pages in the same directory share one
 * sidecar; keep slot ids distinct across them.
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          Initial framing baseline: cover | contain.   (default 'cover')
 *                cover starts the image filling the frame (overflow cropped);
 *                contain starts it fully visible (letterboxed). Either way the
 *                user can always pan/scale from there — double-click, or the
 *                Edit control, enters reframe mode (drag to move, scroll or
 *                corner-handles to scale; Escape / click-out commits). The
 *                crop persists alongside the image in the sidecar.
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. Prefill it with a real
 *                photo via search_stock_photos when that tool is available
 *                (set credit/credit-href from the result). A user drop
 *                overrides it; clearing the drop reveals src again.
 *   credit       Attribution text shown as a small overlay at the
 *                bottom-left of the filled slot. REQUIRED whenever src
 *                points at any Unsplash host (images.unsplash.com,
 *                plus.unsplash.com, …): an Unsplash src with no credit
 *                renders an error tile INSTEAD of the photo (Unsplash
 *                terms forbid showing their photos unattributed). Use the
 *                exact form 'Photo by {photographer name} on Unsplash' —
 *                the overlay then links the name to credit-href and
 *                'Unsplash' to the Unsplash homepage, and links back to
 *                unsplash.com automatically get the required utm referral
 *                params appended at render time. The credit belongs to
 *                the src image, so it only shows while src is what's
 *                displayed — a user-dropped image hides it.
 *   credit-href  Link for the photographer's name in the credit overlay
 *                (their Unsplash profile URL from the stock-photo search
 *                results). http(s) URLs only — anything else renders the
 *                name as plain text.
 *
 * Sizing: the slot fills its container by default (width/height 100%).
 * Put it in a sized wrapper — absolutely positioned, a grid cell, a fixed
 * frame — and it takes exactly that box. When the parent's height is
 * indefinite (ordinary flow), it falls back to full width at a 3:2 aspect
 * ratio instead of collapsing. In a shrink-to-fit parent (a float,
 * width:max-content, an unsized absolute wrapper), percentages have
 * nothing to resolve against — size the slot or its wrapper explicitly
 * there. For a fixed-size slot, set
 * width/height on the element itself (inline style), which overrides the
 * default. When
 * layering content above a slot (full-bleed layouts), make the overlay
 * click-through — pointer-events: none on scrims/text plates, re-enabled
 * on interactive children — so the slot's hover controls stay reachable.
 * Keep the slot's bottom-left corner visually clear as well: the credit
 * overlay renders there, and a dark fade or text plate covering it hides
 * the attribution Unsplash's terms require — end the fade above that
 * corner, or keep it nearly transparent where the credit sits.
 *
 * Usage:
 *   <div style="position:relative;width:100%;height:100%">      <!-- full-bleed: -->
 *     <image-slot id="bg" shape="rect"></image-slot>            <!-- fills the wrapper -->
 *   </div>
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */
/* END USAGE */

(() => {
  const STATE_FILE = '.image-slots.state.json';

  // Unsplash terms require visible attribution wherever their photos
  // display, and every link back to unsplash.com must carry utm referral
  // params. Two render-time rules enforce that here:
  //  - an Unsplash-src slot with NO credit attribute renders an error
  //    tile INSTEAD of the photo (an uncredited Unsplash photo on screen
  //    is itself the terms violation, so it never renders bare);
  //  - rendered credit links pointing at unsplash.com get the referral
  //    params appended when absent (credit-href values live in page
  //    content that can't be edited after the fact).
  // Keep the utm_source value in sync with UTM_SOURCE in
  // platform/web-agent/unsplash.ts — this file is a project-local
  // artifact and cannot import it (equality is pinned by tests).
  const UNSPLASH_HOMEPAGE_HREF = 'https://unsplash.com/?utm_source=claude_design&utm_medium=referral';
  // Host rule mirrors the hotlink validator that admits Unsplash srcs into
  // pages in the first place (cdn$ in unsplash.ts: apex or any subdomain)
  // — Unsplash+ results serve from plus.unsplash.com, not just images.*,
  // and an admitted-but-uncredited photo must error whatever unsplash
  // host it rides on.
  // Trailing-dot FQDNs (images.unsplash.com.) are the same host to the
  // browser but would miss the regex — strip one dot so the check fails
  // CLOSED (unrecognized-but-real Unsplash srcs must error, not render).
  const isUnsplashHost = u => {
    try {
      return /(^|\.)unsplash\.com$/.test(new URL(u, document.baseURI).hostname.replace(/\.$/, ''));
    } catch {
      return false;
    }
  };
  // Render-time referral normalization for links back to Unsplash:
  // appends utm_source/utm_medium when absent, preserves every existing
  // query param, never overwrites an existing utm_source, and passes
  // non-Unsplash URLs through untouched. Input is an ABSOLUTE validated
  // http(s) URL (the credit render funnel resolves + validates first).
  const withReferral = href => {
    try {
      const u = new URL(href);
      if (!/(^|\.)unsplash\.com$/.test(u.hostname.replace(/\.$/, ''))) {
        return href;
      }
      if (!u.searchParams.has('utm_source')) {
        u.searchParams.set('utm_source', 'claude_design');
      }
      if (!u.searchParams.has('utm_medium')) {
        u.searchParams.set('utm_medium', 'referral');
      }
      return u.toString();
    } catch (e) {
      return href;
    }
  };
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  // Unload-time flush: save()'s serialization defers a mid-RTT re-fire to a
  // .then that never runs in an unloading document, silently dropping a
  // pagehide commit. Post the current slots immediately instead — content
  // is a superset snapshot of any in-flight save's, the write is a
  // whole-file last-writer-wins replace, and postMessage FIFO delivers it
  // to the host after the in-flight one, so a backend-side reorder at
  // worst reproduces the dropped-commit outcome this flush improves on.
  // Guarded on the initial sidecar read: pre-hydration slots can miss
  // other slots' persisted entries, and flushing it would clobber them —
  // that narrow case stays best-effort (the in-memory merge in load()
  // cannot happen in an unloading document anyway).
  function flushNow() {
    if (!loaded) return;
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    try {
      Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {});
    } catch (e) {}
  }
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet =
  // Fill the container by default: slots are usually placed inside a
  // sized wrapper (a hero frame, a grid cell, an inset:0 layer) and are
  // expected to take that box — a fixed intrinsic size would render as
  // a small tile in the corner of a full-bleed wrapper instead.
  // aspect-ratio is the companion fallback that keeps a bare slot
  // visible when the parent's height is indefinite: height:100%
  // resolves to auto there, and the ratio then derives height from
  // width instead of letting the slot collapse to zero height.
  // Explicit width/height on the element override all of this.
  // color:inherit (not a fixed near-black): the placeholder chrome —
  // empty-state icon/caption (currentColor) and the dashed ring — must
  // read on dark decks too, and the slide's own text color is the one
  // color guaranteed to contrast with the slide background. The soft
  // look comes from opacity on those parts, not from a baked-in alpha.
  ':host{display:block;position:relative;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;' + '  width:100%;height:100%;aspect-ratio:3/2}' + '.empty .cap,.empty .sub{opacity:.75}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(127,127,127,.08)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  // popover=manual promotes the spill to the top layer on reframe, so it is
  // not clipped by any overflow:hidden / clip-path / scroll-container
  // ancestor (a plain z-index can't escape overflow clipping). UA popover
  // defaults (inset:0;margin:auto) are reset; _applyView sets viewport px.
  '.spill{position:fixed;margin:0;inset:auto;border:0;padding:0;background:transparent;' + '  overflow:visible;transform:translate(-50%,-50%);z-index:1;cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px}' + '.empty:hover .sub{opacity:1}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed currentColor;' + '  opacity:.35;transition:border-color .12s,opacity .12s}' + ':host([data-over]) .ring{border-color:#c96442;opacity:1}' + ':host([data-filled]) .ring{display:none}' +
  // Controls overlay INSIDE the frame, pinned to the top-right corner, so
  // a full-bleed slot in an overflow:hidden container still shows them
  // (the old below-mask placement got clipped). Credit sits bottom-left,
  // so top-right avoids collision. The blurred pill background keeps them
  // legible over the image.
  // The UA [popover] base rule styles the element in EVERY state (only
  // display:none is gated on :not(:popover-open), and the display:flex
  // below overrides that) — so the UA resets live HERE, like .spill's,
  // or the ordinary hover-state strip renders as a bordered Canvas box
  // centered by margin:auto. inset:auto precedes top/right (shorthand).
  '.ctl{position:absolute;inset:auto;top:8px;right:8px;margin:0;border:0;padding:0;' + '  background:transparent;overflow:visible;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' +
  // While reframing, the spill owns the top layer and would swallow every
  // click on the in-frame controls. Promoting .ctl into the top layer
  // ABOVE the spill (shown after it — later popovers stack higher) keeps
  // Edit-as-toggle and Replace clickable mid-reframe. _applyView pins it
  // to the frame's top-right in viewport px (translateX(-100%)
  // right-aligns against the computed left edge); inset:auto clears the
  // base rule's top/right so the inline left/top position it alone.
  '.ctl:popover-open{position:fixed;inset:auto;transform:translateX(-100%)}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}' +
  // Replacement in flight: after a src swap the browser keeps painting
  // the PREVIOUS image until the new one decodes, so a Replace would
  // flash the old photo and then pop. Hide the stale frame (visibility,
  // not display — _applyView geometry still applies) and spin until the
  // new image reports in (load/error clears data-swapping).
  ':host([data-swapping]) .frame img{visibility:hidden}' + '.loading{position:absolute;inset:0;display:none;align-items:center;' + '  justify-content:center;pointer-events:none}' + ':host([data-swapping]) .loading{display:flex}' + '.loading::after{content:"";width:22px;height:22px;border-radius:50%;' + '  border:2px solid rgba(127,127,127,.25);border-top-color:currentColor;' + '  animation:om-slot-spin .7s linear infinite}' + '@keyframes om-slot-spin{to{transform:rotate(360deg)}}' +
  // Reduced motion: the static two-tone ring still reads as "working".
  '@media (prefers-reduced-motion:reduce){.loading::after{animation:none}}' + '.credit{position:absolute;left:6px;bottom:6px;max-width:calc(100% - 12px);display:none;' + '  padding:3px 7px;border-radius:5px;background:rgba(0,0,0,.55);color:#fff;' + '  font:10px/1.2 system-ui,-apple-system,sans-serif;text-decoration:none;' + '  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;backdrop-filter:blur(6px)}' +
  // The credit is a SPAN holding one or two <a>s (Unsplash's prescribed
  // form links the photographer AND Unsplash) — anchors style inline so
  // the overlay reads as one line of text.
  '.credit a{color:inherit;text-decoration:none}' + '.credit a:hover,.credit a:focus-visible{text-decoration:underline}' + ':host([data-filled][data-credit]) .credit{display:block}' +
  // Exports must ship JUST the image — no hover controls, no credit chip
  // (the host marks <html data-om-exporting> for the capture window; the
  // page-level hide script can't reach shadow DOM, this rule can).
  ':host-context([data-om-exporting]) .ctl,' + ':host-context([data-om-exporting]) .credit{display:none !important}' +
  // Print must ship just the image too: the hover-gated controls can be
  // mid-hover when print() fires, and the credit chip is screen chrome —
  // the same rule the capture window gets, keyed on print media instead
  // of the host's data-om-exporting mark (the print path sets no mark).
  '@media print{.ctl,.credit{display:none !important}}' +
  // No export-window mask rules here on purpose: the export capture
  // releases the replacement mask by REMOVING data-swapping (the
  // shadow-root pass in pages/export/shared.ts HIDE_EXPORT_CHROME_SCRIPT)
  // — attribute removal works in every engine (:host-context is
  // Chromium-only), is scoped by construction to slots actually
  // mid-swap, and hides the spinner through the same gate. A masked img
  // would otherwise be silently dropped from PPTX decks (the capture
  // walk skips visibility:hidden imgs).
  // Attribution error tile: REPLACES the photo when an Unsplash src has
  // no credit attribute — rendering the photo uncredited is the terms
  // violation, so the photo must not appear at all.
  // Calm and neutral on purpose (review feedback): the tile informs the
  // user; the fix instructions are machine-facing (usage docblock, tool
  // description, and the turn-end scan's bounce copy name the attributes
  // for the agent).
  '.attr-error{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  background:#f2f1ef;color:#6e6c66;user-select:none;' + '  font:13px/1.45 system-ui,-apple-system,sans-serif}' + '.attr-error svg{opacity:.55}' + '.attr-error .cap{max-width:92%;font-weight:500;letter-spacing:.01em}' + ':host([data-attribution-error]) .attr-error{display:flex}' + ':host([data-attribution-error]) .ring{display:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  const warnIcon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/>' + '<path d="M12 9v4"/><path d="M12 17h.01"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'placeholder', 'src', 'id', 'credit', 'credit-href'];
    }

    /** Duplicate-slide hook (called by deck-stage, see its
     *  _remintDuplicateIds): copy this id's stored image, if any, under a
     *  freshly minted key and return that key — so a duplicated slide's
     *  slot keeps its dropped photo instead of reverting to the
     *  placeholder. 'isFree' is the caller's uniqueness check (document
     *  ids); candidates must ALSO be unused in the sidecar, which can
     *  hold keys from other pages sharing the project root. (An EMPTY
     *  slot on another page leaves no sidecar entry, so its id is not
     *  detectable here — a minted key can collide with it and that slot
     *  would show this photo. Same blast radius as two pages reusing an
     *  id by hand, which the shared sidecar already permits.) Returns null
     *  when no id could be minted (caller strips the id, today's
     *  behavior). */
    static cloneSlot(fromId, isFree) {
      if (typeof fromId !== 'string' || !fromId) return null;
      // Pre-hydration the store can't veto candidates or source the copy
      // — degrade to the strip (today's behavior) rather than mint
      // against keys we can't see yet. Any rendered (= droppable) slot
      // means load() has already settled.
      if (!loaded) return null;
      const stem = fromId.replace(/-\d+$/, '') || fromId;
      for (let n = 2; n < 100; n++) {
        const toId = stem + '-' + n;
        if (toId === fromId) continue;
        if (slots[toId] !== undefined) {
          // Reuse a key holding this exact value (bytes AND crop) if no
          // live element here owns it — a duplicate op the host refused
          // after minting leaves such a key behind, and reusing keeps
          // refused retries from accumulating one orphaned copy per
          // attempt. Full equality (not just bytes) so a byte-identical
          // key another PAGE owns with its own crop is stepped past, not
          // adopted or rewritten. (Entries without .u never match.)
          const prev = getSlot(toId);
          const cur = getSlot(fromId);
          if (!(prev && cur && prev.u && prev.u === cur.u && prev.s === cur.s && prev.x === cur.x && prev.y === cur.y && (typeof isFree !== 'function' || isFree(toId)))) continue;
          return toId;
        }
        if (typeof isFree === 'function' && !isFree(toId)) continue;
        const v = getSlot(fromId);
        if (v) setSlot(toId, Object.assign({}, v));
        return toId;
      }
      return null;
    }
    constructor() {
      super();
      // clonable: rail thumbnails deep-clone slides and carry this shadow
      // along; reuse an already-cloned root so upgrade-after-clone works.
      // (Deliberately NOT serializable — a getHTML consumer would embed
      // multi-MB sidecar data-URLs into serialized page HTML.)
      const root = this.shadowRoot || this.attachShadow({
        mode: 'open',
        clonable: true
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="attr-error" part="attribution-error">' + warnIcon + '    <div class="cap">This photo needs attribution</div></div>' + '  <div class="loading" part="loading"></div>' + '  <div class="ring" part="ring"></div>' + '</div>' +
      // Outside .frame, like .spill/.ctl — the frame's overflow:hidden +
      // border-radius/clip-path would cut the credit off on circle/pill/mask.
      // A SPAN, not an <a>: the prescribed Unsplash credit holds two links
      // (photographer + Unsplash), built per-render in _render().
      '<span class="credit" part="credit"></span>' + '<div class="spill" popover="manual" data-dc-edit-transparent>' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' +
      // data-dc-edit-transparent: the DC editor's edit-mode picker lets
      // clicks through for chrome marked with it (EDIT_TRANSPARENT_SEL)
      // — without it, Replace/Edit clicks in Edit mode are swallowed by
      // element selection and the controls look dead.
      '<div class="ctl" popover="manual" data-dc-edit-transparent><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="edit" title="Reframe image">Edit</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ctl = root.querySelector('.ctl');
      this._credit = root.querySelector('.credit');
      this._attrError = root.querySelector('.attr-error');
      // Credit clicks open the link, not browse/reframe.
      this._credit.addEventListener('click', e => e.stopPropagation());
      this._credit.addEventListener('dblclick', e => e.stopPropagation());
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      // Encode-in-flight marker (the owning _ingest generation): while set,
      // the same-src "nothing in flight" clear in _render must not fire —
      // the stored value still points at the OLD image until the encode
      // lands, so that clear would unmask the stale image mid-replace.
      this._swapGen = 0;
      // Render-owned swap in flight: set when _render assigns a new src,
      // cleared only by the img's own load/error (or the empty branch).
      // img.complete CANNOT stand in for this — setting src only QUEUES
      // the current-request swap (a microtask), so synchronously after an
      // assignment, complete still reports the OLD settled request. The
      // pick path does exactly that: the host sets src, credit, and
      // credit-href back-to-back in one task, and renders #2/#3 would
      // read the stale complete === true and drop the mask one render
      // after it was set.
      this._loadPending = false;
      // See _render's empty branch: a transient attribution-error wipe of a
      // showing image must make the follow-up render a replacement (spinner),
      // not a first fill (blank frame).
      this._hidShowing = false;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        // The hidden controls are opacity-0 but still tabbable — without
        // this gate a keyboard user could drive them on a read-only share
        // link (mirrors the dblclick handler's editable gate).
        if (!this.hasAttribute('data-editable')) return;
        if (act === 'replace') {
          this._exitReframe(true);
          // Host-owned picker (Unsplash modal; it also offers local import).
          this.dispatchEvent(new CustomEvent('image-slot:pick', {
            bubbles: true,
            composed: true,
            detail: {
              id: this.id || null
            }
          }));
        }
        if (act === 'edit') {
          if (!this._reframes()) return;
          if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      // load/error also release the replacement-in-flight mask (via the
      // single discipline in _releaseMask): the swap is only revealed once
      // the new image can actually paint (on error the frame shows its
      // background, same as a fresh slot with a broken src).
      this._img.addEventListener('load', () => {
        this._loadPending = false;
        this._releaseMask(true);
        this._applyView();
      });
      this._img.addEventListener('error', () => {
        this._loadPending = false;
        this._releaseMask(true);
      });
      // Gated only on editable — any filled slot can be repositioned/scaled,
      // regardless of fit. Share links (no writeFile) stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
          const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // The host may inject window.omelette.writeFile AFTER the first render;
      // re-render on hover so the editable-gated controls reliably appear.
      this.addEventListener('pointerenter', this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('pointerenter', this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      // commit=false: a disconnect is not a user intent — committing here
      // would persist whatever half-finished drag a React remount or DOM
      // splice happened to interrupt. Deliberate exits commit on their own
      // paths (Escape/click-out/toggle), and unloads commit via pagehide.
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._signalReframe(true);
      // Best-effort commit when the document unloads mid-reframe (a host
      // navigation racing the enter signal, a manual reload, tab close):
      // the sidecar write rides the host bridge, which outlives this
      // document, so the crop survives even though the mode dies with the
      // DOM. Held on the instance so _exitReframe detaches exactly what
      // was attached.
      this._pagehide = () => {
        this._exitReframe(true);
        flushNow();
      };
      window.addEventListener('pagehide', this._pagehide);
      // Promote spill to the top layer, then keep it pinned over the frame:
      // scroll/resize cover the common cases, and a per-frame rect check
      // catches layout shifts that fire neither (an image above finishing
      // load, streamed DOM pushing the slot down, an ancestor transform
      // change) so the overlay can't detach from the frame.
      try {
        this._spill.showPopover();
      } catch {}
      // After the spill, so the controls stack above it in the top layer.
      try {
        this._ctl.showPopover();
      } catch {}
      this._reposition = () => {
        if (this.hasAttribute('data-reframe')) this._applyView();
      };
      window.addEventListener('scroll', this._reposition, true);
      window.addEventListener('resize', this._reposition);
      this._lastRect = '';
      this._watch = () => {
        if (!this.hasAttribute('data-reframe')) return;
        const r = this.getBoundingClientRect();
        const key = r.left + ',' + r.top + ',' + r.width + ',' + r.height;
        if (key !== this._lastRect) {
          this._lastRect = key;
          this._applyView();
        }
        this._watchId = requestAnimationFrame(this._watch);
      };
      this._watchId = requestAnimationFrame(this._watch);
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (this._reposition) {
        window.removeEventListener('scroll', this._reposition, true);
        window.removeEventListener('resize', this._reposition);
        this._reposition = null;
      }
      if (this._watchId) {
        cancelAnimationFrame(this._watchId);
        this._watchId = 0;
      }
      if (this._pagehide) {
        window.removeEventListener('pagehide', this._pagehide);
        this._pagehide = null;
      }
      try {
        this._spill.hidePopover();
      } catch {}
      try {
        this._ctl.hidePopover();
      } catch {}
      this._ctl.style.left = '';
      this._ctl.style.top = '';
      if (commit) this._commitView();
      this._signalReframe(false);
    }

    // Reframe state lives only in this DOM until commit, invisible to the
    // host's dirty signals — announce enter/exit so the host can hold
    // auto-reloads for exactly the gesture (the guest bundle forwards
    // image-slot:reframe to the host as imageSlotReframe). Dispatched on
    // the element (composed, so it escapes shadow roots) while connected;
    // a disconnected exit (disconnectedCallback) falls back to document so
    // the host still hears it.
    _signalReframe(active) {
      const target = this.isConnected ? this : document;
      target.dispatchEvent(new CustomEvent('image-slot:reframe', {
        bubbles: true,
        composed: true,
        detail: {
          active: active,
          id: this.id || null
        }
      }));
    }

    // Public: host's "Import from computer" calls this to run local browse.
    openFilePicker() {
      this._exitReframe(true);
      this._input.click();
    }
    attributeChangedCallback() {
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      // Replacing a shown image: surface the swap through the encode too,
      // not just the decode — otherwise the old photo sits there with no
      // feedback while the canvas re-encode runs. An empty slot keeps its
      // placeholder (no spinner) until the encode lands, as before.
      // _swapGen guards the mask against re-renders DURING the encode
      // (pointerenter, ResizeObserver, another slot's store write): the
      // stored value still resolves to the old image there, so _render's
      // same-src clear would otherwise unmask it mid-replace.
      if (this.hasAttribute('data-filled')) {
        this.setAttribute('data-swapping', '');
        this._swapGen = gen;
      }
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        // Clear BEFORE setSlot: its synchronous re-render must see no
        // pending encode, so a byte-identical re-upload (same data URL, no
        // load event coming) still clears the mask via the complete branch.
        this._swapGen = 0;
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._swapGen = 0;
        // Reveal the kept old image — unless another replacement (a
        // remote pick's src swap) is still in flight, in which case the
        // mask stays until THAT image settles (its load/error releases).
        this._releaseMask();
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is available on any filled slot — the user can
    // always reposition/scale. `fit` only sets the initial baseline (see
    // _geom): contain starts fully-visible, cover starts frame-filling.
    _reframes() {
      return this.hasAttribute('data-filled');
    }

    // The single release discipline for the replacement-in-flight mask
    // (data-swapping). The mask comes off only when BOTH hold:
    //  - no encode is pending (_swapGen) — mid-encode the stored value
    //    still resolves to the old image, so any reveal paints it;
    //  - the frame img has settled on its current src — an unsettled src
    //    means some replacement is still in flight (e.g. a remote pick),
    //    whoever started it, and revealing would paint the previous
    //    frame. The load/error listeners pass settled=true (the event IS
    //    the settlement signal, per spec complete is true by then);
    //    other callers rely on the complete flag (covers loaded AND
    //    failed).
    // Every release path funnels through here EXCEPT _render's empty
    // branch (the img is being cleared — nothing will ever settle).
    _releaseMask(settled) {
      if (!this._swapGen && !this._loadPending && (settled || this._img.complete)) {
        this.removeAttribute('data-swapping');
      }
    }

    // Baseline geometry, shared by clamp/apply/resize. `base` is the scale at
    // view-scale s=1: cover = fill the frame (overflow on the looser axis),
    // contain = fit fully inside (letterboxed). Zooming a contain image past
    // s where it overflows naturally becomes a crop. Null until the img has
    // loaded (naturalWidth is 0 before that) or when the slot has no layout
    // box — ResizeObserver fires with a 0×0 rect under display:none, and
    // clamping against a degenerate 1×1 frame would silently pull the stored
    // pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
      const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
      return {
        iw,
        ih,
        fw,
        fh,
        base
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      // Top-layer controls: pin to the frame's top-right in viewport px
      // (the same 8px inset as the in-frame layout; unscaled — top-layer UI
      // reads as chrome, not page content). BEFORE the geometry branch:
      // placement needs only the frame rect, and a not-yet-loaded or broken
      // src must not leave the promoted strip floating unpositioned. Gated
      // on the popover actually being open: without the Popover API,
      // showPopover() threw (swallowed in _enterReframe), .ctl stays in
      // its in-frame absolute layout, and viewport-px coordinates would
      // shove it off-frame — and matches(':popover-open') itself throws
      // there (unknown pseudo-class), hence the try/catch.
      if (this.hasAttribute('data-reframe')) {
        let onTop = false;
        try {
          onTop = this._ctl.matches(':popover-open');
        } catch {}
        if (onTop) {
          const r = this.getBoundingClientRect();
          this._ctl.style.left = r.right - 8 + 'px';
          this._ctl.style.top = r.top + 8 + 'px';
        }
      }
      if (!g) {
        // Dimensions not known yet (before img load) — centered fit so there
        // is no flash of an unpositioned image before the geometry lands.
        const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = contain ? 'contain' : 'cover';
        return;
      }
      // Baseline (cover-fill or contain-fit) × view scale. Width/height and
      // left/top are all frame-% — depends only on the frame aspect ratio, so
      // a responsive resize keeps the same crop. The spill layer mirrors the
      // same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      if (this.hasAttribute('data-reframe')) {
        // Top-layer spill: position in viewport px over the frame. The top
        // layer escapes ancestor transforms entirely, so EVERY term must be
        // in viewport units: getBoundingClientRect gives the frame's scaled
        // origin AND size, and the rect/layout ratio rescales the ghost —
        // sizing from layout px alone renders it 1/scale too large under a
        // scaled deck slide. Inner ghost + handles stay box-relative.
        const r = this.getBoundingClientRect();
        const sx = g.fw ? r.width / g.fw : 1;
        const sy = g.fh ? r.height / g.fh : 1;
        this._spill.style.width = g.iw * k * sx + 'px';
        this._spill.style.height = g.ih * k * sy + 'px';
        this._spill.style.left = r.left + (50 + this._view.x) / 100 * r.width + 'px';
        this._spill.style.top = r.top + (50 + this._view.y) / 100 * r.height + 'px';
      }
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      // An Unsplash src with no credit attribute must NOT render — showing
      // the photo uncredited is the Unsplash-terms violation itself. The
      // error tile replaces the photo until the credit is written. A
      // user-dropped image is the user's own content and always renders.
      // Trimmed: credit is agent/user-editable content, and a whitespace-
      // only value must count as missing — otherwise it would suppress the
      // error tile AND render an empty credit box (no text, no links),
      // exactly the unattributed state this gate exists to prevent.
      const credit = (this.getAttribute('credit') || '').trim();
      const attrError = !!(!credit && !this._userUrl && srcAttr && isUnsplashHost(srcAttr));
      this.toggleAttribute('data-attribution-error', attrError);
      if (url && !attrError) {
        const prev = this._img.getAttribute('src');
        if (prev !== url) {
          // Replacing an already-shown image: mark the swap BEFORE setting
          // src so the stale frame is never revealed (see the data-swapping
          // stylesheet rules). First fill (prev empty) keeps the existing
          // placeholder-until-load behavior — no spinner. _hidShowing
          // covers the pick path's transient attribution-error wipe: prev
          // is gone, but an image WAS showing, so this is a replacement.
          if (prev || this._hidShowing) this.setAttribute('data-swapping', '');
          // Mark the swap BEFORE assigning src: complete keeps reporting
          // the old settled request until the browser's
          // update-the-image-data microtask runs, so same-task re-renders
          // (the pick path's credit/credit-href setAttributes) need this
          // flag, not complete, to know a load is in flight.
          this._loadPending = true;
          this._img.src = url;
          this._ghost.src = url;
        } else {
          // Same-src re-render — release if settled, so an ingest-set
          // spinner can't stick after a byte-identical re-upload (same
          // data URL, no further load event ever fires).
          this._releaseMask();
        }
        this._hidShowing = false;
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this.removeAttribute('data-swapping');
        // The src is being removed — no load/error will ever fire for it.
        this._loadPending = false;
        // A transient attribution-error wipe of a showing image happens on
        // the pick path: the host sets src one setAttribute before credit,
        // so render N hides the old image (attrError) and render N+1
        // restores a URL. Remember the wipe so that restore renders as a
        // replacement (spinner), not a first fill (blank frame).
        this._hidShowing = attrError && !!this._img.getAttribute('src');
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        // The error tile owns the blocked-photo state; .empty stays for
        // the genuinely-empty slot.
        this._empty.style.display = attrError ? 'none' : 'flex';
        this.removeAttribute('data-filled');
      }

      // Credit belongs to the author src, so a user drop hides it.
      // textContent + the http(s)-only funnel keep external strings inert.
      const showCredit = !!(url && credit && !this._userUrl && !attrError);
      this._credit.textContent = '';
      if (showCredit) {
        // Validate once (resolved against the document, http(s) only),
        // then append the terms-required utm referral params to links
        // that point back at unsplash.com.
        let href = '';
        const rawHref = this.getAttribute('credit-href') || '';
        if (rawHref) {
          try {
            const u = new URL(rawHref, document.baseURI);
            if (u.protocol === 'http:' || u.protocol === 'https:') {
              href = withReferral(u.href);
            }
          } catch {}
        }
        const mkLink = (text, linkHref) => {
          const a = document.createElement('a');
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
          a.setAttribute('href', linkHref);
          a.textContent = text;
          return a;
        };
        // Unsplash's prescribed credit is TWO links — the photographer's
        // name to their profile (credit-href) and 'Unsplash' to the
        // homepage. Render that split whenever the text has the canonical
        // shape; other text keeps the legacy single-link rendering.
        const m = /^Photo by (.+) on Unsplash$/.exec(credit);
        if (m) {
          this._credit.appendChild(document.createTextNode('Photo by '));
          this._credit.appendChild(href ? mkLink(m[1], href) : document.createTextNode(m[1]));
          this._credit.appendChild(document.createTextNode(' on '));
          this._credit.appendChild(mkLink('Unsplash', UNSPLASH_HOMEPAGE_HREF));
        } else if (href) {
          this._credit.appendChild(mkLink(credit, href));
        } else {
          this._credit.textContent = credit;
        }
      }
      this.toggleAttribute('data-credit', showCredit);
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "image-slot.js", error: String((e && e.message) || e) }); }

// ui_kits/tank-shop/cart.js
try { (() => {
(function () {
  var WHATSAPP_NUMBER = '27826706724';
  var STORAGE_KEY = 'tt_quote_cart';
  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }
  function writeCart(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
  var css = '' + '.ttc-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:999px;background:var(--surface-container-low,#F0F4F3);border:1px solid var(--card-border,#E2E8F0);cursor:pointer;flex-shrink:0;}' + '.ttc-icon svg{width:20px;height:20px;}' + '.ttc-badge{position:absolute;top:-4px;right:-4px;background:var(--tubby-blue,#1F6FEB);color:#fff;font-size:11px;font-weight:700;min-width:18px;height:18px;border-radius:999px;display:flex;align-items:center;justify-content:center;padding:0 4px;font-family:inherit;}' + '.ttc-overlay{position:fixed;inset:0;background:rgba(10,20,40,.5);z-index:200;opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s linear .25s;}' + '.ttc-overlay.open{opacity:1;visibility:visible;transition:opacity .25s ease;}' + '.ttc-panel{position:fixed;top:0;right:0;height:100%;width:100%;max-width:380px;background:#fff;box-shadow:-16px 0 50px rgba(0,0,0,.25);transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column;font-family:var(--font-body,inherit);}' + '.ttc-overlay.open .ttc-panel{transform:translateX(0);}' + '.ttc-panel-head{padding:20px 20px 16px;border-bottom:1px solid var(--card-border,#E2E8F0);display:flex;align-items:center;justify-content:space-between;}' + '.ttc-panel-head h3{font-family:var(--font-display,inherit);font-size:18px;margin:0;}' + '.ttc-close{width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-container-low,#F0F4F3);cursor:pointer;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;}' + '.ttc-go{margin:0 20px 16px;padding:13px;border:none;border-radius:999px;background:var(--sun-yellow,#FFC93C);color:var(--ink,#0D1B2E);font-weight:700;font-size:14px;cursor:pointer;}' + '.ttc-go:disabled{opacity:.5;cursor:not-allowed;}' + '.ttc-list{flex:1;overflow-y:auto;padding:4px 20px 20px;}' + '.ttc-empty{padding:40px 0;text-align:center;color:var(--on-surface-variant,#5B6472);font-size:14px;}' + '.ttc-item{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--card-border,#E2E8F0);}' + '.ttc-item img{width:64px;height:64px;object-fit:contain;background:var(--surface-container-low,#F0F4F3);border-radius:8px;mix-blend-mode:multiply;}' + '.ttc-item-info{flex:1;min-width:0;}' + '.ttc-item-info h4{font-size:13.5px;margin:0 0 4px;line-height:1.3;}' + '.ttc-item-price-removed{display:none}' + '.ttc-qty{display:flex;align-items:center;gap:8px;margin-top:8px;}' + '.ttc-qty button{width:24px;height:24px;border-radius:50%;border:1px solid var(--card-border,#E2E8F0);background:#fff;cursor:pointer;font-size:14px;line-height:1;display:flex;align-items:center;justify-content:center;}' + '.ttc-qty span{font-size:13px;min-width:16px;text-align:center;}' + '.ttc-remove{background:none;border:none;color:var(--on-surface-variant,#5B6472);cursor:pointer;font-size:12px;text-decoration:underline;padding:0;margin-top:6px;}' + '.ttc-modal-overlay{position:fixed;inset:0;background:rgba(10,20,40,.55);z-index:210;opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s linear .25s;display:flex;align-items:center;justify-content:center;padding:20px;}' + '.ttc-modal-overlay.open{opacity:1;visibility:visible;transition:opacity .25s ease;}' + '.ttc-modal{background:#fff;border-radius:16px;max-width:440px;width:100%;max-height:88vh;overflow-y:auto;padding:26px;}' + '.ttc-modal h3{font-family:var(--font-display,inherit);font-size:20px;margin:0 0 6px;}' + '.ttc-modal .sub{color:var(--on-surface-variant,#5B6472);font-size:13.5px;margin-bottom:18px;line-height:1.5;}' + '.ttc-modal-items{background:var(--surface-container-low,#F0F4F3);border-radius:10px;padding:12px 14px;margin-bottom:18px;font-size:13px;}' + '.ttc-modal-items div{display:flex;justify-content:space-between;padding:4px 0;}' + '.ttc-fg{margin-bottom:14px;}' + '.ttc-fg label{display:block;font-size:12px;font-weight:700;margin-bottom:6px;}' + '.ttc-fg input,.ttc-fg select,.ttc-fg textarea{width:100%;border:1px solid var(--card-border,#E2E8F0);border-radius:10px;padding:11px 12px;font-family:inherit;font-size:14px;background:var(--surface-container-low,#F0F4F3);}' + '.ttc-fg textarea{resize:vertical;min-height:60px;}' + '.ttc-radios{display:flex;gap:8px;}' + '.ttc-radios label{flex:1;text-align:center;border:1px solid var(--card-border,#E2E8F0);border-radius:10px;padding:9px 6px;font-size:13px;font-weight:700;cursor:pointer;background:var(--surface-container-low,#F0F4F3);}' + '.ttc-radios input{display:none;}' + '.ttc-radios label.active{background:var(--tubby-blue,#1F6FEB);border-color:var(--tubby-blue,#1F6FEB);color:#fff;}' + '.ttc-submit{width:100%;padding:13px;border:none;border-radius:999px;background:var(--sun-yellow,#FFC93C);color:var(--ink,#0D1B2E);font-weight:700;font-size:14px;cursor:pointer;margin-top:4px;}' + '.ttc-note{font-size:11.5px;color:var(--on-surface-variant,#5B6472);text-align:center;margin-top:10px;}';
  var svgCart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';
  function fmt(n) {
    return 'R' + Number(n).toLocaleString('en-ZA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }
  function ensureUI() {
    if (document.getElementById('ttcStyle')) return;
    var style = document.createElement('style');
    style.id = 'ttcStyle';
    style.textContent = css;
    document.head.appendChild(style);
    var overlay = document.createElement('div');
    overlay.className = 'ttc-overlay';
    overlay.id = 'ttcOverlay';
    overlay.innerHTML = '<div class="ttc-panel">' + '<div class="ttc-panel-head"><h3>Your quote list</h3><button type="button" class="ttc-close" id="ttcClose" aria-label="Close">&times;</button></div>' + '<button type="button" class="ttc-go" id="ttcGo">Send for quote via WhatsApp</button>' + '<div class="ttc-list" id="ttcList"></div>' + '</div>';
    document.body.appendChild(overlay);
    var modalOverlay = document.createElement('div');
    modalOverlay.className = 'ttc-modal-overlay';
    modalOverlay.id = 'ttcModalOverlay';
    modalOverlay.innerHTML = '<div class="ttc-modal">' + '<h3>Get your quote</h3>' + '<p class="sub">Confirm your details and we\'ll open WhatsApp with your items ready to send to Cor.</p>' + '<div class="ttc-modal-items" id="ttcModalItems"></div>' + '<form id="ttcForm">' + '<div class="ttc-fg"><label for="ttcName">Name</label><input type="text" id="ttcName" required placeholder="Your name"></div>' + '<div class="ttc-fg"><label for="ttcPhone">Phone (optional)</label><input type="tel" id="ttcPhone" placeholder="082 000 0000"></div>' + '<div class="ttc-fg"><label>Buy or rent</label><div class="ttc-radios" id="ttcModeGroup">' + '<label class="active" data-v="Buy"><input type="radio" name="ttcMode" value="Buy" checked>Buy</label>' + '<label data-v="Rent"><input type="radio" name="ttcMode" value="Rent">Rent</label>' + '<label data-v="Not sure"><input type="radio" name="ttcMode" value="Not sure">Not sure</label>' + '</div></div>' + '<div class="ttc-fg"><label for="ttcDetails">Any details? (optional)</label><textarea id="ttcDetails" placeholder="Delivery area, timing, etc."></textarea></div>' + '<button type="submit" class="ttc-submit">Send via WhatsApp</button>' + '<div class="ttc-note">Opens WhatsApp with your quote request pre-filled, you just hit send.</div>' + '</form></div>';
    document.body.appendChild(modalOverlay);
    document.getElementById('ttcClose').addEventListener('click', closePanel);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closePanel();
    });
    document.getElementById('ttcGo').addEventListener('click', openQuoteModal);
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeQuoteModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeQuoteModal();
        closePanel();
      }
    });
    document.getElementById('ttcModeGroup').querySelectorAll('label').forEach(function (l) {
      l.addEventListener('click', function () {
        document.getElementById('ttcModeGroup').querySelectorAll('label').forEach(function (x) {
          x.classList.remove('active');
        });
        l.classList.add('active');
        l.querySelector('input').checked = true;
      });
    });
    document.getElementById('ttcForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var cart = readCart();
      var name = document.getElementById('ttcName').value.trim();
      var phone = document.getElementById('ttcPhone').value.trim();
      var mode = document.querySelector('input[name="ttcMode"]:checked').value;
      var details = document.getElementById('ttcDetails').value.trim();
      var lines = ["Hi, I'd like a quote:", 'Name: ' + name];
      if (phone) lines.push('Phone: ' + phone);
      lines.push('Items:');
      cart.forEach(function (it) {
        lines.push('- ' + it.qty + ' x ' + it.title);
      });
      lines.push('Buy or rent: ' + mode);
      if (details) lines.push('Details: ' + details);
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank');
      writeCart([]);
      renderAll();
      closeQuoteModal();
      closePanel();
      document.getElementById('ttcForm').reset();
    });
  }
  function subtotal(cart) {
    return cart.reduce(function (s, it) {
      return s + it.price * it.qty;
    }, 0);
  }
  function renderAll() {
    var cart = readCart();
    var count = cart.reduce(function (s, it) {
      return s + it.qty;
    }, 0);
    document.querySelectorAll('.ttc-badge').forEach(function (b) {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
    var goBtn = document.getElementById('ttcGo');
    if (goBtn) goBtn.disabled = cart.length === 0;
    var listEl = document.getElementById('ttcList');
    if (listEl) {
      if (cart.length === 0) {
        listEl.innerHTML = '<div class="ttc-empty">Your quote list is empty.<br>Add products to get started.</div>';
      } else {
        listEl.innerHTML = cart.map(function (it, idx) {
          return '<div class="ttc-item">' + '<img src="' + it.img + '" alt="' + it.title + '">' + '<div class="ttc-item-info">' + '<h4>' + it.title + '</h4>' + '<div class="ttc-qty"><button type="button" data-act="dec" data-idx="' + idx + '">−</button><span>' + it.qty + '</span><button type="button" data-act="inc" data-idx="' + idx + '">+</button></div>' + '<button type="button" class="ttc-remove" data-act="rm" data-idx="' + idx + '">Remove</button>' + '</div></div>';
        }).join('');
      }
    }
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.act) {
      var cart = readCart();
      var idx = Number(t.dataset.idx);
      if (t.dataset.act === 'inc') cart[idx].qty++;else if (t.dataset.act === 'dec') {
        cart[idx].qty--;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      } else if (t.dataset.act === 'rm') cart.splice(idx, 1);
      writeCart(cart);
      renderAll();
    }
  });
  function openPanel() {
    ensureUI();
    renderAll();
    document.getElementById('ttcOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closePanel() {
    var o = document.getElementById('ttcOverlay');
    if (o) {
      o.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  function openQuoteModal() {
    var cart = readCart();
    if (cart.length === 0) return;
    document.getElementById('ttcModalItems').innerHTML = cart.map(function (it) {
      return '<div><span>' + it.qty + ' &times; ' + it.title + '</span></div>';
    }).join('');
    document.getElementById('ttcModalOverlay').classList.add('open');
  }
  function closeQuoteModal() {
    var o = document.getElementById('ttcModalOverlay');
    if (o) o.classList.remove('open');
  }
  function add(product) {
    ensureUI();
    var cart = readCart();
    var existing = cart.find(function (it) {
      return it.slug === product.slug;
    });
    if (existing) existing.qty++;else cart.push({
      slug: product.slug,
      title: product.title,
      price: Number(String(product.price).replace(/,/g, '')),
      img: product.img,
      qty: 1
    });
    writeCart(cart);
    openPanel();
  }
  window.TTCart = {
    add: add,
    open: openPanel,
    init: function () {
      ensureUI();
      renderAll();
    }
  };
  document.addEventListener('DOMContentLoaded', function () {
    window.TTCart.init();
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tank-shop/cart.js", error: String((e && e.message) || e) }); }

// ui_kits/tank-shop/products-data.js
try { (() => {
window.TANK_PRODUCTS = [{
  "slug": "10000l-vertical-water-tank",
  "title": "10 000L Vertical Water Tank",
  "price": "14,350.00",
  "originalPrice": "16,999.00",
  "short": "\"The LIN 10 000L Vertical Water Tank is built for bulk water storage—strong, reliable, and UV-protected to withstand Africa's toughest conditions.\"",
  "info": "The LIN 10 000L Vertical Water Tank is engineered for high-capacity water storage with long-lasting durability and performance. Proudly manufactured in South Africa, this tank is made from virgin, food-grade LLDPE (Linear Low-Density Polyethylene) to ensure your stored water remains safe, clean, and free from contamination.\n\nIts vertical design offers maximum volume efficiency while maintaining a compact footprint, making it suitable for agricultural, commercial, and residential use. The black inner layer prevents sunlight penetration, reducing algae growth and keeping your water fresher for longer.\n\nWith UV stabilizers built into the material, this tank is made to withstand extreme sun exposure and harsh outdoor environments. Like all LIN products, it's built to meet ARMSA standards for quality and safety, giving you dependable performance for years to come.",
  "feats": [],
  "uses": "",
  "cat": "Water tanks",
  "img": "../../uploads/tank-zone-products/images/10000l-vertical-water-tank.png"
}, {
  "slug": "1000l-space-saver-water-tank",
  "title": "1000L Space-Saver Water Tank",
  "price": "1,850.00",
  "originalPrice": null,
  "short": "The LIN 1000L Space-Saver Water Tank is perfect for tight spaces, offering reliable water storage with a black inner layer that protects against algae growth.",
  "info": "The LIN 1000L Space-Saver Water Tank is designed for strength, longevity, and efficiency. Manufactured in South Africa from virgin food-grade LLDPE (Linear Low-Density Polyethylene), it ensures your stored water stays safe, clean, and free from harmful contaminants.\n\nIts slim, vertical design saves valuable ground space, making it ideal for homes, gardens, and small businesses. The black inner layer blocks sunlight penetration, helping to prevent algae growth and keep water fresher for longer.\n\nBuilt to withstand harsh African weather and UV exposure, this tank comes with LIN's industry-leading 10-year manufacturer's guarantee for complete peace of mind.",
  "feats": ["Capacity: 1000 litres – perfect for smaller applications", "Material: Virgin food-grade LLDPE for safe water storage", "Black Inner Layer: Prevents sunlight penetration to reduce algae growth", "Durability: UV-resistant, corrosion-free, and impact-resistant", "Design: Space-saving vertical build for easy installation in tight spaces", "Colours Available: Green, Beige, Grey, Bronze Olive and Blue", "Warranty: 10-year manufacturer's guarantee"],
  "uses": "Rainwater harvesting systems, Backup municipal water storage, Garden and irrigation supply, and Light commercial water storage needs.",
  "cat": "Water tanks",
  "img": "../../uploads/tank-zone-products/images/1000l-space-saver-water-tank.png"
}, {
  "slug": "1000l-transportation-tank",
  "title": "1000L Transportation Tank (Heavy Duty)",
  "price": "3,999.00",
  "originalPrice": null,
  "short": "The LIN 1000L Transportation Tank is a compact, SG-rated transport tank for water and chemicals, designed to fit bakkies and trailers. Optional black inner layer and baffle kit available on special order.",
  "info": "The LIN 1000L Transportation Tank offers a reliable and efficient solution for transporting water and compatible chemicals. Rotationally moulded in South Africa from virgin food-grade LLDPE, it can be built to your required Specific Gravity (SG) rating, making it suitable for both light- and heavy-density liquids.\n\nWith a compact yet stable design, it fits easily onto most bakkies, trailers and small flatbeds and is easy to secure for transport. Although supplied without baffle balls as standard, the internal structure assists in reducing liquid surge during transportation. Baffle kits are available on special order if required.\n\nThis model does not include a black inner layer as standard (as it is intended for transportation), but a UV-blocking inner layer can be specified on request for applications involving longer-term water storage or algae-sensitive liquids.",
  "feats": ["Capacity: 1000 litres – ideal for light commercial water/chemical transport", "Material: Virgin food-grade LLDPE for safe liquid handling", "SG Rating: Manufactured to match required SG (e.g. 1.0 / 1.4 / 1.6 / 1.9)", "Design: Compact, stable footprint for mounting on bakkies, trailers and flatbeds", "Application: Suitable for both water and chemical transport", "Customisation: Optional black inner layer and baffle kit available on special order", "Durability: UV-resistant, corrosion-free and impact-resistant construction"],
  "uses": "Agricultural spraying, Water delivery, Chemical distribution, Site-based liquid supply (construction & farming).",
  "cat": "Transport tanks",
  "img": "../../uploads/tank-zone-products/images/1000l-transportation-tank.png"
}, {
  "slug": "1500l-septic-tank",
  "title": "1500L Septic Tank",
  "price": "4,850.00",
  "originalPrice": null,
  "short": "The LIN 1500L Septic Tank is a compact, heavy-duty underground tank engineered for safe wastewater containment — ideal for small homes and off-grid applications.",
  "info": "The LIN 1500L Septic Tank is a compact and reliable underground waste management solution designed for smaller residential and off-grid applications. Manufactured in South Africa using a rotomoulded one-piece construction engineered to withstand underground conditions, it offers superior strength without joints or weak points — reducing the risk of leakage or structural failure.\n\nWith its space-saving horizontal design, it is easy to install in confined areas while still providing effective separation and containment of household wastewater. The tank is corrosion-free, chemical-resistant, and completely maintenance-free, delivering long-term hygienic performance in harsh soil and weather environments.",
  "feats": ["Capacity: 1500 litres – ideal for smaller homes and off-grid installations", "Construction: One-piece rotationally moulded design (no joints or seams)", "Engineering: Designed specifically to withstand underground conditions", "Installation: Compact horizontal shape for easy underground placement", "Performance: Efficient separation and safe containment of wastewater", "Durability: Corrosion-resistant, chemical-resistant and maintenance-free"],
  "uses": "Small residential sewage systems, Off-grid and rural sanitation solutions, Smallholding and cottage wastewater containment.\n\n## Note\nOn the live site, this product's image is identical to the 2500L Septic Tank's image (both use the same photo).",
  "cat": "Septic tanks",
  "img": "../../uploads/tank-zone-products/images/1500l-septic-tank.png"
}, {
  "slug": "2500l-septic-tank",
  "title": "2500L Septic Tank",
  "price": "6,999.00",
  "originalPrice": null,
  "short": "The LIN 2500L Septic Tank is a heavy-duty, one-piece underground tank engineered to safely contain and separate wastewater. Ideal for residential, agricultural and light-commercial sanitation systems.",
  "info": "The LIN 2500L Septic Tank provides a reliable, long-lasting underground waste management solution for residential, agricultural and light-commercial properties. Manufactured in South Africa using a rotomoulded one-piece construction specifically engineered to withstand underground conditions, this tank offers superior strength with no joints or weak points – significantly reducing the risk of leakage.\n\nThe compact horizontal design allows for easy installation in restricted spaces while still providing generous capacity for effective separation and treatment of wastewater. The tank is corrosion-free, chemical-resistant, and maintenance-free.",
  "feats": ["Construction: One-piece rotationally moulded design (no joints or seams)", "Engineering: Designed specifically to withstand underground conditions", "Installation: Compact horizontal shape for easier underground placement", "Performance: Efficient separation and safe containment of wastewater", "Durability: Corrosion-resistant, chemical-resistant and maintenance-free"],
  "uses": "Residential sewage systems, Farm and smallholding wastewater containment, Off-grid and rural sanitation solutions, Light-commercial septic applications.\n\n## Note\nOn the live site, this product's image is identical to the 1500L Septic Tank's image (both use the same photo).",
  "cat": "Septic tanks",
  "img": "../../uploads/tank-zone-products/images/2500l-septic-tank.png"
}, {
  "slug": "2500l-transportation-tank",
  "title": "2500L Transportation Tank",
  "price": "7,250.00",
  "originalPrice": null,
  "short": "The LIN 2500L Transportation Tank is a high-capacity, SG-rated mobile tank for water and chemicals, designed to fit trailers and trucks. Optional black inner layer and baffle kit available on special order.",
  "info": "The LIN 2500L Transportation Tank is designed for the safe, high-volume transport of water and compatible chemicals. Manufactured in South Africa using virgin food-grade LLDPE, it can be built to your required Specific Gravity (SG) rating, making it ideal for both light- and heavy-density liquids.\n\nIts robust, low-profile design allows for secure installation on trailers, flatbeds and trucks, ensuring stability during transport even over rough terrain. While baffle balls are not supplied as standard, the internal design helps minimise liquid surge, and baffles or anti-slosh kits can be fitted on special order.\n\nA black inner layer is not included by default (as this tank is primarily intended for transport applications), but can be specified on request for water or chemical storage applications where algae growth or UV exposure is a concern.",
  "feats": ["Capacity: 2500 litres – suited for bulk water and chemical transport", "Material: Virgin food-grade LLDPE for safe liquid handling", "SG Rating: Manufactured to match required SG (e.g. 1.0 / 1.4 / 1.6 / 1.9)", "Design: Low-profile, stable build for use on trailers, trucks and flatbeds", "Application: Suitable for both water and chemical transportation", "Customisation: Optional black inner layer and baffle kit available on special order", "Durability: UV-resistant, corrosion-free and impact resistant", "Warranty: 10-year manufacturer's guarantee"],
  "uses": "Bulk water delivery, Agricultural spraying, Chemical transport, Construction and mining site liquid supply.",
  "cat": "Transport tanks",
  "img": "../../uploads/tank-zone-products/images/2500l-transportation-tank.png"
}, {
  "slug": "2500l-vertical-water-tank",
  "title": "2500L Vertical Water Tank",
  "price": "2,250.00",
  "originalPrice": null,
  "short": "The LIN 2500L Vertical Water Tank offers high-capacity water storage in a space-efficient design, with a black inner layer that prevents algae growth and keeps stored water clean and safe.",
  "info": "The LIN 2500L Vertical Water Tank offers robust, high-volume water storage for homes, farms and light-industrial applications. Rotationally moulded in South Africa from virgin food-grade LLDPE (Linear Low-Density Polyethylene), it provides safe, clean and hygienic storage of potable water without the risk of contamination.\n\nIts efficient vertical design allows you to maximise ground space while benefiting from higher storage capacity. The black inner layer blocks sunlight penetration, helping prevent algae build-up and keeping stored water fresher for longer periods.\n\nTested for durability and engineered to withstand South Africa's harsh climate and UV conditions, this tank is backed by LIN's 10-year manufacturer's guarantee for absolute peace of mind.",
  "feats": ["Capacity: 2500 litres – ideal for larger households, farms and commercial use", "Material: Virgin food-grade LLDPE for safe and hygienic water storage", "Black Inner Layer: Blocks sunlight to reduce algae growth", "Durability: UV-resistant, corrosion-free, impact-resistant construction", "Design: Space-efficient vertical build for straightforward installation", "Colours Available: Green, Beige, Grey, Bronze Olive and Blue", "Warranty: 10-year manufacturer's guarantee"],
  "uses": "Rainwater harvesting systems, Backup municipal water supply, Large garden and agricultural irrigation needs, Light commercial and small-industrial water storage.",
  "cat": "Water tanks",
  "img": "../../uploads/tank-zone-products/images/2500l-vertical-water-tank.png"
}, {
  "slug": "5000l-vertical-water-tank",
  "title": "5000L Vertical Water Tank",
  "price": "4,600.00",
  "originalPrice": null,
  "short": "The LIN 5000L Vertical Water Tank delivers large-capacity water storage in a durable, space-efficient design and features a black inner layer to prevent algae growth and keep water clean.",
  "info": "The LIN 5000L Vertical Water Tank delivers maximum-capacity water storage for agricultural, residential and commercial applications. Manufactured in South Africa using virgin food-grade LLDPE, it safely stores large volumes of potable water while preventing contamination and chemical leaching.\n\nIts sturdy vertical design optimises ground space and is ideal for properties that require high-volume water reserves. A black inner layer blocks sunlight and inhibits algae growth, ensuring cleaner, fresher water over long periods.\n\nEngineered to endure the harsh African climate, the LIN 5000L tank is UV-resistant and backed by a 10-year manufacturer's guarantee.",
  "feats": ["Capacity: 5000 litres – ideal for larger farms, industrial sites and high-water-usage properties", "Material: Virgin food-grade LLDPE for safe and hygienic water storage", "Black Inner Layer: Blocks sunlight and reduces algae growth", "Durability: UV-resistant, corrosion-free and built to withstand harsh environments", "Design: Space-efficient vertical build for easy installation", "Colours Available: Green, Beige, Grey, Bronze Olive and Blue", "Warranty: 10-year manufacturer's guarantee"],
  "uses": "Rainwater harvesting systems, Backup municipal and borehole water supply, Agricultural and irrigation systems, Commercial and industrial water storage requirements.",
  "cat": "Water tanks",
  "img": "../../uploads/tank-zone-products/images/5000l-vertical-water-tank.png"
}, {
  "slug": "500l-transportation-tank",
  "title": "500L Transportation Tank (Heavy Duty)",
  "price": "3,599.00",
  "originalPrice": null,
  "short": "The LIN 500L Transportation Tank is a compact, high-strength mobile tank (SG-rated for water and chemicals) designed to fit most bakkies and trailers. Optional black inner layer and baffle kit available on special order.",
  "info": "The LIN 500L Transportation Tank is purpose-built for the safe and efficient transport of water and compatible chemicals. Rotationally moulded in South Africa from virgin food-grade LLDPE, it is engineered to meet your required Specific Gravity (SG) rating, ensuring reliable performance even when transporting higher-density liquids.\n\nDesigned to fit most trailers and bakkies, the tank features a stable, compact profile that makes it easy to secure for transport. While it does not include baffle balls as standard, the internal shape minimises liquid movement during transport, and optional baffles can be fitted if required.\n\nAlthough this model does not include a black inner layer (as it is intended for transportation use rather than long term storage), a black/UV-blocking inner layer can be supplied on special order for use with sun-exposed water or algae-sensitive liquids.",
  "feats": ["Capacity: 500 litres – ideal for mobile water / chemical delivery", "Material: Virgin food-grade LLDPE", "SG Rating: Manufactured to match required SG (e.g. 1.0 / 1.4 / 1.6 / 1.9)", "Design: Compact, stable form to fit standard bakkie and trailer beds", "Application: Suitable for both water and chemicals", "Customisation: Optional black inner layer or baffle kit available on special order", "Durability: UV-resistant, corrosion-free, impact-resistant construction"],
  "uses": "Agricultural spraying and transport, Water delivery, Chemical distribution, Construction and site-based liquid supply.",
  "cat": "Transport tanks",
  "img": "../../uploads/tank-zone-products/images/500l-transportation-tank.png"
}, {
  "slug": "lin-hexagonal-flower-pot",
  "title": "LIN Hexagonal Flower Pot",
  "price": "320.00",
  "originalPrice": null,
  "short": "The LIN Hexagonal Flower Pot combines durability and style with its unique geometric design—perfect for enhancing any garden, patio, or indoor space.",
  "info": "The LIN Hexagonal Flower Pot brings a touch of modern design to your planting spaces. Crafted from high-quality, UV-resistant polyethylene, it's built to last in both indoor and outdoor environments without cracking, fading, or weathering.\n\nIts hexagonal shape creates a striking look while offering generous planting space, making it ideal for flowers, shrubs, succulents, herbs, or small trees. Lightweight yet strong, it's easy to move and maintain, giving you both style and practicality in one.",
  "feats": [],
  "uses": "",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/lin-hexagonal-flower-pot.png"
}, {
  "slug": "lin-rectangular-flower-pot",
  "title": "LIN Rectangular Flower Pot",
  "price": "285.00",
  "originalPrice": null,
  "short": "The LIN Rectangular Flower Pot is a durable, stylish planter perfect for gardens, patios, or indoor spaces, designed to showcase your plants beautifully.",
  "info": "The LIN Rectangular Flower Pot combines durability, functionality, and modern design to enhance any garden, patio, or indoor space. Manufactured from high-quality, UV-resistant polyethylene, it is lightweight yet strong, ensuring long-lasting performance without cracking or fading.\n\nIts rectangular shape provides ample space for flowers, herbs, or small shrubs, while the smooth finish allows for easy cleaning and maintenance. Designed to withstand outdoor conditions, it's ideal for homeowners, landscapers, or commercial applications looking for reliable and attractive planters.",
  "feats": [],
  "uses": "",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/lin-rectangular-flower-pot.png"
}, {
  "slug": "lin-square-flower-pot",
  "title": "LIN Square Flower Pot",
  "price": "360.00",
  "originalPrice": null,
  "short": "The LIN Square Flower Pot is a durable, stylish planter designed to add elegance and functionality to gardens, patios, and indoor spaces.",
  "info": "The LIN Square Flower Pot is built to combine strength, style, and practicality, making it a versatile choice for any planting project. Manufactured from high-quality, UV-resistant polyethylene, it is tough enough to withstand outdoor conditions while remaining lightweight and easy to move.\n\nIts square design offers a timeless, modern look that suits both residential and commercial settings. Perfect for flowers, small shrubs, herbs, or decorative plants, this pot provides ample growing space while maintaining a sleek appearance.",
  "feats": [],
  "uses": "",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/lin-square-flower-pot.png"
}, {
  "slug": "sunbed-lounger",
  "title": "Sunbed Lounger",
  "price": "1,650.00",
  "originalPrice": null,
  "short": "The LIN Sunbed Lounger combines comfort, durability, and modern design — perfect for relaxing by the pool, garden, or patio.",
  "info": "The LIN Comfortable Sunbed Lounger is designed to bring relaxation and style to any outdoor setting. With its ergonomic shape and smooth, contoured design, it provides excellent comfort and support, allowing you to stretch out and unwind whether you're by the pool, at the beach, or on your patio.\n\nManufactured from durable, weather-resistant polyethylene, the lounger is built to withstand harsh sun, rain, and outdoor conditions without cracking, fading, or rusting. Its lightweight yet robust construction makes it easy to move around, while the modern design blends seamlessly into both residential and commercial spaces.",
  "feats": ["Comfort: Ergonomic, contoured shape for full-body support", "Material: UV-resistant, weatherproof polyethylene – no rust, rot, or corrosion", "Durability: Strong, impact-resistant construction designed for outdoor use", "Maintenance: Easy to clean – simply hose down or wipe with a cloth", "Design: Sleek, modern look ideal for homes, lodges, hotels, and poolsides", "Portability: Lightweight yet stable – easy to reposition"],
  "uses": "Poolside relaxation, Garden and patio lounging, Resorts, hotels, lodges, Beaches and outdoor entertainment areas.",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/sunbed-lounger.png"
}, {
  "slug": "tiny-pool-splash-pool",
  "title": "Tiny Pool (Splash Pool)",
  "price": "4,500.00",
  "originalPrice": null,
  "short": "Enjoy swimming the TankZone way! The Tiny Pool is built with the same tough, UV-resistant materials as our water tanks, giving you a durable, safe, and fun pool for the whole family.",
  "info": "Meet the LIN Tiny Pool – small in size, big on fun!\n\nMade with the same virgin food-grade LLDPE material as our trusted water tanks, this pool is built to handle the African sun while keeping your water safe and clean. The UV-stabilised material ensures long-lasting strength and colour.\n\nWith a 2.1m diameter and 600mm depth, it holds around 1,800 litres of water – just right for the kids to splash around in, or for adults to sit back and relax on hot summer days.\n\nWhether it's family fun, weekend braais, or just cooling off in the garden, the LIN Tiny Pool brings affordable, low-maintenance swimming right to your backyard.",
  "feats": ["Capacity: ±1,800L", "Dimensions: 2.1m wide x 600mm deep", "Material: Virgin food-grade LLDPE with UV stabilisers", "Durable & Weather-Resistant: Built tough like our LIN water tanks", "Portable & Easy to Set Up: No complex installation required", "Colours Available: Blue, Charcoal"],
  "uses": "",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/tiny-pool-splash-pool.png"
}, {
  "slug": "wheelbarrow-liners",
  "title": "Wheelbarrow Liners",
  "price": "350.00",
  "originalPrice": null,
  "short": "The LIN Wheelbarrow Liner can be used as a protective insert for your existing wheelbarrow tray or as a full replacement bucket, offering durability and long-lasting performance.",
  "info": "The LIN Wheelbarrow Liner is a versatile and durable solution designed to extend the life of your wheelbarrow. It can be used either as a protective insert inside your current wheelbarrow tray to prevent rust, dents, and wear, or as a complete replacement bucket, eliminating the need to buy an entirely new wheelbarrow.\n\nManufactured from heavy-duty, impact- and weather-resistant polyethylene, the liner is lightweight yet extremely strong, making it suitable for heavy loads, construction work, gardening, farming, and general use. Unlike traditional steel buckets, the polyethylene construction will not rust or corrode, ensuring long-term, maintenance-free performance.",
  "feats": ["Dual Use: Functions as a protective insert or a full replacement tray", "Material: Durable, UV-stable, corrosion-free polyethylene", "Protection: Prevents rust, dents, and damage to existing wheelbarrows", "Durability: Impact- and weather-resistant for long service life", "Ease of Use: Lightweight for handling, yet tough enough for heavy-duty loads", "Application: Suitable for construction, agriculture, gardening, and general use"],
  "uses": "Construction sites, Farming and agriculture, Gardening and landscaping, DIY and general household use.",
  "cat": "Garden & leisure",
  "img": "../../uploads/tank-zone-products/images/wheelbarrow-liners.png"
}, {
  "slug": "blaze-double-seater-fishing-kayak",
  "title": "Blaze Double Seater Fishing Kayak",
  "price": "8,999.00",
  "originalPrice": null,
  "short": "Built for two anglers or a family adventure — the Blaze Double Fishing Kayak combines stability, capacity, and comfort with 260kg load space and versatile storage. Basic with no extras.",
  "info": "The Blaze Double Fishing Kayak is made for anglers and adventurers who want to share the experience. With its 260kg capacity, it comfortably carries two paddlers plus fishing gear, making it ideal for fishing duos, couples, or family outings.\n\nDespite its larger size, the Blaze Double is surprisingly light at 39kg, making transport and launching hassle-free. Its wide hull (0.9m) offers unmatched stability for fishing, while the streamlined design ensures smooth paddling and reliable tracking.\n\nConstructed from UV-stabilized virgin LLDPE polymer with a seamless rotomolded hull, this kayak is tough, impact-resistant, and built to last. It includes front and rear storage hatches, a center dry hatch, and removable aluminum seats for comfort and versatility on long trips.",
  "feats": ["Length: 4.25 m", "Width: 0.9 m", "Height: 0.3 m", "Weight: 39 kg", "Capacity: 260 kg"],
  "uses": "Two-person fishing trips, recreational paddling, or family water adventures.",
  "cat": "Kayaks",
  "img": "../../uploads/blaze-double-seater-fishing-kayak.png"
}, {
  "slug": "blaze-single-seater-fishing-kayak",
  "title": "Blaze Single Seater Fishing Kayak Basic",
  "price": "6,999.00",
  "originalPrice": null,
  "short": "Lightweight, stable, and built tough — the Blaze Single Fishing Kayak is perfect for solo anglers and explorers, offering 170kg capacity, ample storage, and all-day comfort. Basic with no extras.",
  "info": "The Blaze Single Fishing Kayak is designed for anglers and solo adventurers who need performance, comfort, and reliability on the water. Weighing only 25kg, it's easy to transport and launch, yet durable enough to carry up to 170kg of paddler and gear.\n\nCrafted using rotational molding with virgin LLDPE polymer, the Blaze is seamless, UV-stabilized, and impact-resistant — built for lakes, rivers, estuaries, and coastal fishing trips. Its streamlined hull balances speed and tracking with the stability you need for casting and reeling.\n\nAnglers will appreciate the front and rear hatches for tackle and gear storage, a center dry hatch for electronics, and a removable aluminum seat that doubles as a camp chair. Molded footrests and reinforced scupper holes ensure all-day comfort and functionality.",
  "feats": ["Length: 3.65 m", "Width: 0.65 m", "Height: 0.3 m", "Weight: 25 kg", "Capacity: 170 kg"],
  "uses": "Solo fishing, touring, and light expeditions.",
  "cat": "Kayaks",
  "img": "../../uploads/blaze-single-seater-fishing-kayak-v2.png"
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tank-shop/products-data.js", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function Footer() {
  return React.createElement('footer', {
    style: {
      background: 'var(--ink)',
      color: '#e8f2fd',
      padding: '56px 40px 32px',
      marginTop: 96
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 32,
      maxWidth: 'var(--container-max)',
      margin: '0 auto'
    }
  }, React.createElement('img', {
    src: '../../assets/logo-horizontal.png',
    style: {
      height: 36,
      filter: 'brightness(0) invert(1)'
    }
  }), ['Products', 'Rentals', 'Support', 'Contact'].map(c => React.createElement('div', {
    key: c,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14
    }
  }, React.createElement('div', {
    style: {
      fontWeight: 700,
      marginBottom: 10
    }
  }, c), ['Overview', 'FAQ', 'Pricing'].map(i => React.createElement('div', {
    key: i,
    style: {
      opacity: 0.7,
      marginBottom: 6
    }
  }, i))))), React.createElement('div', {
    style: {
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      opacity: 0.5,
      marginTop: 40
    }
  }, '© 2026 Tubby Tanks. All rights reserved.'));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
function Hero({
  mode
}) {
  return React.createElement('section', {
    style: {
      position: 'relative',
      padding: '80px 40px 120px',
      textAlign: 'center',
      background: 'linear-gradient(180deg,var(--surface) 0%,var(--surface-container-low) 100%)',
      overflow: 'hidden'
    }
  }, React.createElement('span', {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-label-caps-size)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--tubby-blue)'
    }
  }, mode === 'sales' ? 'Sales' : 'Rental · Flexible Terms'), React.createElement('h1', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-hero-h1-size)',
      fontWeight: 700,
      lineHeight: 'var(--lh-tight)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--ink)',
      margin: '12px 0 16px'
    }
  }, mode === 'sales' ? 'Water tanks that just work.' : 'Rent a tank, skip the hassle.'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-body-lg-size)',
      color: 'var(--on-surface-variant)',
      maxWidth: 560,
      margin: '0 auto 28px',
      lineHeight: 'var(--lh-loose)'
    }
  }, 'Reliable, friendly, industrial-grade water storage — sized for homes, farms and job sites.'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center'
    }
  }, React.createElement('button', {
    style: {
      background: 'var(--sun-yellow)',
      color: 'var(--ink)',
      fontWeight: 700,
      border: 'none',
      borderRadius: 'var(--radius-full)',
      padding: '16px 32px',
      boxShadow: 'var(--shadow-sun-glow)',
      cursor: 'pointer',
      fontSize: 15
    }
  }, 'Get a Quote'), React.createElement('button', {
    style: {
      background: 'transparent',
      color: 'var(--tubby-blue)',
      fontWeight: 700,
      border: '2px solid var(--tubby-blue)',
      borderRadius: 'var(--radius-full)',
      padding: '14px 30px',
      cursor: 'pointer',
      fontSize: 15
    }
  }, 'View Tank Sizes')), React.createElement('img', {
    src: '../../assets/logo-badge.png',
    style: {
      width: 180,
      marginTop: 48,
      filter: 'drop-shadow(0 20px 40px rgba(11,79,158,0.25))'
    }
  }), React.createElement('svg', {
    viewBox: '0 0 1440 120',
    style: {
      position: 'absolute',
      bottom: -2,
      left: 0,
      width: '100%',
      height: 80
    },
    preserveAspectRatio: 'none'
  }, React.createElement('path', {
    d: 'M0,64 C360,120 1080,0 1440,64 L1440,120 L0,120 Z',
    fill: 'var(--surface-container-low)'
  })));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
function Nav() {
  return React.createElement('nav', {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 40px',
      background: 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--card-border)'
    }
  }, React.createElement('img', {
    src: '../../assets/logo-horizontal.png',
    style: {
      height: 40
    }
  }), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 32,
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 15,
      color: 'var(--ink)'
    }
  }, ['Products', 'Rentals', 'Why Us', 'Contact'].map(l => React.createElement('a', {
    key: l,
    href: '#',
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, l))), React.createElement('button', {
    style: {
      background: 'var(--sun-yellow)',
      color: 'var(--ink)',
      fontWeight: 700,
      border: 'none',
      borderRadius: 'var(--radius-full)',
      padding: '10px 22px',
      boxShadow: 'var(--shadow-sun-glow)',
      cursor: 'pointer'
    }
  }, 'Get a Quote'));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TrustStrip.jsx
try { (() => {
function TrustStrip() {
  const items = [['10 Year Warranty', 'shield-check'], ['5,000+ Installs', 'trophy'], ['Same-Week Delivery', 'truck'], ['24/7 Support', 'headset']];
  return React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 16,
      margin: '-56px 40px 0',
      position: 'relative',
      zIndex: 5,
      flexWrap: 'wrap'
    }
  }, items.map(([label, icon]) => React.createElement('div', {
    key: label,
    style: {
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      padding: '18px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: 'var(--shadow-float)',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 13,
      color: 'var(--ink)'
    }
  }, React.createElement('i', {
    className: `lucide lucide-${icon}`,
    style: {
      color: 'var(--tubby-blue)',
      width: 20,
      height: 20
    }
  }), label)));
}
window.TrustStrip = TrustStrip;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TrustStrip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WhyUsCard.jsx
try { (() => {
function WhyUsCard({
  icon,
  title,
  text
}) {
  return React.createElement('div', {
    style: {
      textAlign: 'center',
      padding: 24
    }
  }, React.createElement('div', {
    style: {
      width: 42,
      height: 42,
      borderRadius: 'var(--radius-full)',
      background: 'var(--tubby-blue)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px'
    }
  }, React.createElement('i', {
    className: `lucide lucide-${icon}`,
    style: {
      color: '#fff',
      width: 22,
      height: 22
    }
  })), React.createElement('h3', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-card-h3-size)',
      color: 'var(--ink)',
      margin: '0 0 8px'
    }
  }, title), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-body-md-size)',
      color: 'var(--on-surface-variant)',
      lineHeight: 'var(--lh-relaxed)',
      margin: 0
    }
  }, text));
}
window.WhyUsCard = WhyUsCard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WhyUsCard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

})();
