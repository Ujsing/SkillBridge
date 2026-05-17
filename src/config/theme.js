// ============================================================
//  SkillBridge — theme.js
//  Design system tokens derived from the Figma UI mockups.
//  Korean soft-pastel aesthetic: pink primary, purple accent,
//  mint success, amber warning, dark navy text.
//
//  Usage:
//    import theme from '@/config/theme'
//    import { colors, spacing, radius } from '@/config/theme'
// ============================================================

// ─────────────────────────────────────────────
// COLOR PALETTE
// ─────────────────────────────────────────────

export const colors = {

  // ── Brand Pink (primary) ─────────────────
  pink: {
    50:  '#FFF5F9',   // page tint backgrounds
    100: '#FFF0F6',   // tag / chip backgrounds
    200: '#FFD6E8',   // avatar circles, active rings
    300: '#FFADD1',   // hover states
    400: '#FF85BA',   // secondary buttons
    500: '#FF6FA3',   // PRIMARY — buttons, active nav, score ring
    600: '#E5558A',   // hover on primary button
    700: '#C23B70',   // pressed state
    800: '#9E2257',   // text on pink-50 background
    900: '#6B0F38',   // deep accent text
  },

  // ── Soft Purple (secondary / accent) ─────
  purple: {
    50:  '#F8F6FF',   // page tint
    100: '#F2F0FF',   // tag backgrounds, sidebar tint
    200: '#D5CFFF',   // borders, chip outlines
    300: '#B8AFFE',   // mid-tone
    400: '#AEA0FF',   // hover
    500: '#9B8FFF',   // SECONDARY — enrolled badge, purple CTA
    600: '#7C6EE8',   // hover
    700: '#5E51CC',   // pressed
    800: '#3F35A8',   // text on purple-100 bg
    900: '#231A7A',   // deep text
  },

  // ── Mint Green (success / matched) ───────
  mint: {
    50:  '#F0FDF9',
    100: '#E3FBF7',   // matched skill backgrounds
    200: '#9FE8DC',   // borders
    300: '#5DD9C6',
    400: '#2EC9B2',
    500: '#00C9A7',   // SUCCESS — matched skills, XP gain, certs
    600: '#00A88C',
    700: '#008070',
    800: '#005A4F',
    900: '#003530',
  },

  // ── Amber (warning / streak / intermediate) ─
  amber: {
    50:  '#FFFBF0',
    100: '#FFF5E0',   // tag backgrounds
    200: '#FFDC99',   // chip borders
    300: '#FFC966',
    400: '#FFB84D',
    500: '#FFB347',   // WARNING — streak flame, lesson progress
    600: '#E89C30',
    700: '#CC831A',
    800: '#A66410',
    900: '#7A4608',
  },

  // ── Navy (text & dark backgrounds) ───────
  navy: {
    50:  '#EEEDF5',
    100: '#D5D3E8',
    200: '#A8A4CC',
    300: '#7A75B0',
    400: '#4D4794',
    500: '#2D2756',   // sidebar dark tint
    600: '#1E1A45',
    700: '#1A1535',   // PRIMARY TEXT — headings, body
    800: '#121026',
    900: '#0A0A1A',   // darkest (dark mode card bg)
  },

  // ── Muted / grey-purple (secondary text) ─
  muted: {
    50:  '#FAF8FF',   // PAGE BACKGROUND — very soft lavender-white
    100: '#F0EDF8',
    200: '#EDE8FF',   // DEFAULT BORDER — cards, inputs, dividers
    300: '#D5CFFF',   // EMPHASIS BORDER — active inputs, chips
    400: '#B8B0D5',
    500: '#8E84A8',   // MUTED TEXT — labels, captions, placeholders
    600: '#6B6290',
    700: '#4E4778',
    800: '#332E5A',
    900: '#1A1535',
  },

  // ── Semantic aliases ──────────────────────
  bg:           '#FAF8FF',   // app page background
  surface:      '#FFFFFF',   // card / sidebar / modal surface
  surfaceHover: '#FFF8FC',   // card hover tint

  border:       '#EDE8FF',   // default 1px border
  borderStrong: '#D5CFFF',   // active/focus border

  text:         '#1A1535',   // primary text (headings, body)
  textMuted:    '#8E84A8',   // secondary text (labels, captions)
  textHint:     '#B8B0D5',   // placeholder text

  // Status reds (errors, alerts)
  red: {
    100: '#FFF0F0',
    500: '#E05252',
    700: '#B03030',
  },

  // External brand colours used in job logos (for reference)
  brands: {
    swiggy:  '#FF6B35',
    flipkart:'#3468EA',
    zepto:   '#00C9A7',
    linkedin:'#0077B5',
    google:  '#4285F4',
    whatsapp:'#25D366',
  },
};

// ─────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────

export const typography = {

  // Font families
  fontFamily: {
    sans:    ['-apple-system', 'Helvetica Neue', 'Arial', 'sans-serif'].join(', '),
    display: ['Nunito', 'Sora', '-apple-system', 'sans-serif'].join(', '),
    mono:    ['JetBrains Mono', 'Fira Code', 'monospace'].join(', '),
  },

  // Font sizes (rem scale, base = 16px)
  fontSize: {
    '2xs': '0.5625rem',   //  9px — captions, cert IDs
    'xs':  '0.625rem',    // 10px — tags, badges, timestamps
    'sm':  '0.6875rem',   // 11px — card sub-labels, nav items
    'base':'0.75rem',     // 12px — body text inside cards
    'md':  '0.8125rem',   // 13px — sidebar logo, secondary body
    'lg':  '0.875rem',    // 14px — card titles, form labels
    'xl':  '1rem',        // 16px — page section headings
    '2xl': '1.125rem',    // 18px — page title
    '3xl': '1.375rem',    // 22px — stat numbers
    '4xl': '1.625rem',    // 26px — certificate name display
    '5xl': '2rem',        // 32px — hero score / XP (unused currently)
  },

  // Font weights
  fontWeight: {
    regular: 400,
    medium:  500,
    semibold:600,
    bold:    700,
    extrabold:800,
  },

  // Line heights
  lineHeight: {
    tight:   1.2,
    snug:    1.35,
    normal:  1.5,
    relaxed: 1.65,
  },

  // Letter spacing
  letterSpacing: {
    tight:  '-0.01em',
    normal: '0em',
    wide:   '0.05em',
    wider:  '0.08em',
    widest: '0.12em',   // used for "CERTIFICATE OF COMPLETION"
  },
};

// ─────────────────────────────────────────────
// SPACING (base 4px grid)
// ─────────────────────────────────────────────

export const spacing = {
  px:   '1px',
  0:    '0px',
  0.5:  '2px',
  1:    '4px',
  1.5:  '6px',
  2:    '8px',
  2.5:  '10px',
  3:    '12px',
  3.5:  '14px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  7:    '28px',
  8:    '32px',
  10:   '40px',
  12:   '48px',
  14:   '56px',
  16:   '64px',
};

// ─────────────────────────────────────────────
// BORDER RADIUS
// ─────────────────────────────────────────────

export const radius = {
  none:  '0px',
  xs:    '4px',     // small chips inside compact cards
  sm:    '6px',     // URL bar, small utility badges
  md:    '8px',     // OTP digit boxes, small buttons
  lg:    '9px',     // standard buttons, inputs
  xl:    '10px',    // primary CTA buttons
  '2xl': '12px',    // compact cards (.CD.cd-sm)
  '3xl': '13px',    // standard cards (.CD)
  '4xl': '14px',    // page section cards (sidebar panels)
  '5xl': '16px',    // browser chrome, large modals
  '6xl': '20px',    // certificate card, pricing cards
  full:  '9999px',  // pill tags, avatar circles, progress rings
};

// ─────────────────────────────────────────────
// SHADOWS
// ─────────────────────────────────────────────

export const shadows = {
  none: 'none',
  xs:   '0 1px 2px rgba(155, 143, 255, 0.06)',
  sm:   '0 2px 6px rgba(155, 143, 255, 0.08)',
  md:   '0 4px 12px rgba(155, 143, 255, 0.10)',
  lg:   '0 8px 24px rgba(155, 143, 255, 0.12)',
  xl:   '0 16px 40px rgba(155, 143, 255, 0.14)',
  card: '0 2px 8px rgba(26, 21, 53, 0.06)',
  modal:'0 20px 60px rgba(26, 21, 53, 0.18)',
  ring: {
    pink:   '0 0 0 3px rgba(255, 111, 163, 0.25)',
    purple: '0 0 0 3px rgba(155, 143, 255, 0.25)',
    mint:   '0 0 0 3px rgba(0, 201, 167, 0.25)',
  },
};

// ─────────────────────────────────────────────
// BORDER WIDTHS
// ─────────────────────────────────────────────

export const borderWidth = {
  default: '1px',
  medium:  '1.5px',
  strong:  '2px',
  thick:   '4px',   // left-accent lines, progress bars
};

// ─────────────────────────────────────────────
// LAYOUT
// ─────────────────────────────────────────────

export const layout = {
  sidebar: {
    width:         168,   // px — desktop sidebar
    collapsedWidth: 56,   // px — icon-only collapsed state
  },
  settingsPanel: {
    leftWidth: 130,       // px — settings category list
  },
  lessonSidebar: {
    width: 140,           // px — lesson list sidebar
  },
  container: {
    maxWidth: '1280px',
    padding:  '0 24px',
  },
  card: {
    padding:        '12px',
    paddingMd:      '14px',
    paddingLg:      '16px',
  },
  phoneFrame: {
    width:        210,
    borderRadius: 30,
    padding:       9,
    innerRadius:  23,
  },
};

// ─────────────────────────────────────────────
// COMPONENT TOKENS
// ─────────────────────────────────────────────

export const components = {

  // ── Sidebar navigation ───────────────────
  sidebar: {
    bg:         colors.surface,
    border:     colors.border,
    logoIconBg: colors.pink[500],
    logoIconColor: '#FFFFFF',

    navItem: {
      default: {
        bg:    'transparent',
        color: colors.textMuted,
        fontSize: typography.fontSize.sm,
      },
      active: {
        bg:    colors.pink[100],
        color: colors.pink[500],
        fontWeight: typography.fontWeight.semibold,
      },
      hover: {
        bg:    colors.purple[100],
        color: colors.purple[500],
      },
    },

    sectionLabel: {
      fontSize:      typography.fontSize['2xs'],
      letterSpacing: typography.letterSpacing.wider,
      color:         colors.textMuted,
      opacity:       0.7,
      paddingTop:    spacing[2],
      paddingBottom: spacing[0.5],
    },

    avatar: {
      size:     28,
      radius:   radius.full,
      bg:       colors.pink[200],
      color:    colors.pink[500],
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.bold,
    },
  },

  // ── Buttons ──────────────────────────────
  button: {
    primary: {
      bg:         colors.pink[500],
      color:      '#FFFFFF',
      hoverBg:    colors.pink[600],
      activeBg:   colors.pink[700],
      radius:     radius.xl,
      fontSize:   typography.fontSize.base,
      fontWeight: typography.fontWeight.bold,
      paddingX:   spacing[3.5],
      paddingY:   spacing[1.5],
    },
    secondary: {
      bg:         colors.purple[500],
      color:      '#FFFFFF',
      hoverBg:    colors.purple[600],
      activeBg:   colors.purple[700],
      radius:     radius.xl,
    },
    ghost: {
      bg:         colors.surface,
      color:      colors.text,
      border:     `${borderWidth.medium} solid ${colors.borderStrong}`,
      hoverBg:    colors.muted[50],
      radius:     radius.xl,
    },
    danger: {
      bg:         'transparent',
      color:      colors.red[500],
      hoverBg:    colors.red[100],
      radius:     radius.xl,
    },
    sizes: {
      sm: { paddingX: spacing[2.5], paddingY: spacing[1],   fontSize: typography.fontSize.xs,   radius: radius['2xl'] },
      md: { paddingX: spacing[3.5], paddingY: spacing[1.5], fontSize: typography.fontSize.sm,   radius: radius.xl    },
      lg: { paddingX: spacing[4],   paddingY: spacing[2.5], fontSize: typography.fontSize.base, radius: radius.xl    },
      full:{ paddingX: spacing[4],  paddingY: spacing[2.5], fontSize: typography.fontSize.base, radius: radius['2xl'], width: '100%', justifyContent: 'center' },
    },
  },

  // ── Cards ────────────────────────────────
  card: {
    bg:           colors.surface,
    border:       `${borderWidth.default} solid ${colors.border}`,
    borderRadius: radius['3xl'],
    padding:      layout.card.padding,
    shadow:       shadows.card,

    hover: {
      border:     `${borderWidth.default} solid ${colors.borderStrong}`,
      shadow:     shadows.sm,
    },

    // Variant with colored left accent border
    accent: (colorKey) => ({
      border:      `${borderWidth.strong} solid ${colors[colorKey]?.[100] || colors.border}`,
      borderLeft:  `${borderWidth.thick} solid ${colors[colorKey]?.[500] || colors.pink[500]}`,
      borderRadius:radius['3xl'],
    }),
  },

  // ── Tags / Badges / Chips ────────────────
  tag: {
    radius:     radius.full,
    paddingX:   spacing[1.5],
    paddingY:   '2px',
    fontSize:   typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,

    variants: {
      pink:   { bg: colors.pink[100],   color: colors.pink[500]   },
      purple: { bg: colors.purple[100], color: colors.purple[500] },
      mint:   { bg: colors.mint[100],   color: colors.mint[500]   },
      amber:  { bg: colors.amber[100],  color: colors.amber[500]  },
      navy:   { bg: colors.muted[200],  color: colors.muted[500]  },
    },
  },

  chip: {
    default: {
      bg:       colors.surface,
      border:   `${borderWidth.default} solid ${colors.borderStrong}`,
      color:    colors.textMuted,
      radius:   radius.full,
      paddingX: spacing[3],
      paddingY: spacing[1.5],
      fontSize: typography.fontSize.sm,
    },
    active: {
      bg:         colors.pink[500],
      borderColor:colors.pink[500],
      color:      '#FFFFFF',
      fontWeight: typography.fontWeight.semibold,
    },
  },

  // ── Inputs ───────────────────────────────
  input: {
    bg:           colors.surface,
    border:       `${borderWidth.medium} solid ${colors.borderStrong}`,
    borderRadius: radius.lg,
    paddingX:     spacing[3],
    paddingY:     spacing[2],
    fontSize:     typography.fontSize.base,
    color:        colors.text,
    placeholderColor: colors.textHint,

    focus: {
      border:  `${borderWidth.medium} solid ${colors.pink[500]}`,
      shadow:  shadows.ring.pink,
      bg:      colors.pink[100],
    },

    // Phone prefix box (like +91)
    prefix: {
      bg:       colors.pink[100],
      border:   `${borderWidth.medium} solid ${colors.pink[500]}`,
      color:    colors.pink[500],
      fontWeight: typography.fontWeight.bold,
      borderRadius: radius.md,
    },
  },

  // ── OTP Box ──────────────────────────────
  otp: {
    box: {
      width:  '100%',
      aspect: '1 / 1',
      maxWidth: '40px',
      textAlign: 'center',
      fontSize:   typography.fontSize['4xl'],
      fontWeight: typography.fontWeight.extrabold,
      borderRadius: radius.md,
    },
    filled: {
      bg:     colors.pink[100],
      border: `${borderWidth.medium} solid ${colors.pink[500]}`,
      color:  colors.pink[500],
    },
    active: {
      border: `2px solid ${colors.pink[500]}`,
      bg:     colors.surface,
    },
    empty: {
      border: `${borderWidth.medium} solid ${colors.borderStrong}`,
      bg:     colors.surface,
      color:  colors.textMuted,
    },
  },

  // ── Progress Bar ─────────────────────────
  progress: {
    track: {
      height:       4,
      bg:           colors.border,
      borderRadius: radius.full,
    },
    fill: {
      borderRadius: radius.full,
      variants: {
        pink:   colors.pink[500],
        purple: colors.purple[500],
        mint:   colors.mint[500],
        amber:  colors.amber[500],
      },
    },
  },

  // ── Score Ring (SVG donut) ────────────────
  scoreRing: {
    track:       colors.border,
    fill:        colors.pink[500],
    strokeWidth: 5.5,
    sizes: {
      sm: { size: 56, textSize: 10 },
      md: { size: 80, textSize: 13 },
      lg: { size: 110,textSize: 20 },
    },
  },

  // ── Avatar circles ────────────────────────
  avatar: {
    sizes: {
      xs:  { size: 22, fontSize: typography.fontSize['2xs'] },
      sm:  { size: 28, fontSize: typography.fontSize.xs    },
      md:  { size: 32, fontSize: typography.fontSize.sm    },
      lg:  { size: 40, fontSize: typography.fontSize.base  },
      xl:  { size: 48, fontSize: typography.fontSize.md    },
      '2xl':{ size:64, fontSize: typography.fontSize.xl    },
    },
    variants: {
      pink:   { bg: colors.pink[200],   color: colors.pink[500]   },
      purple: { bg: colors.purple[200], color: colors.purple[500] },
      mint:   { bg: colors.mint[200],   color: colors.mint[500]   },
      amber:  { bg: colors.amber[200],  color: colors.amber[500]  },
    },
  },

  // ── Skill / course icon pill ─────────────
  iconPill: {
    size:         40,
    borderRadius: radius['2xl'],
    variants: {
      javascript: { bg: colors.amber[100],  color: colors.amber[500]  },
      python:     { bg: colors.purple[100], color: colors.purple[500] },
      design:     { bg: colors.pink[100],   color: colors.pink[500]   },
      data:       { bg: colors.mint[100],   color: colors.mint[500]   },
      backend:    { bg: '#FFF5F5',          color: '#E84040'           },
      figma:      { bg: '#E8F4FF',          color: '#0B74B8'           },
    },
  },

  // ── Toggle switch ────────────────────────
  toggle: {
    on: {
      bg:     colors.pink[500],
      thumb:  '#FFFFFF',
    },
    off: {
      bg:     colors.borderStrong,
      thumb:  '#FFFFFF',
    },
    width:  36,
    height: 20,
    thumbSize: 16,
    radius: radius.full,
  },

  // ── Notification dot ─────────────────────
  notifDot: {
    size:    6,
    bg:      colors.pink[500],
    border:  '1.5px solid #FFFFFF',
    radius:  radius.full,
  },

  // ── Certificate card ─────────────────────
  certificate: {
    border:         `2px solid ${colors.border}`,
    borderRadius:   radius['6xl'],
    accentBarColor: colors.pink[500],
    accentBarHeight:6,
    padding:        '24px 28px',
    qrBg:           colors.purple[100],
    qrColor:        colors.purple[500],
  },

  // ── Phone frame (auth screens) ───────────
  phoneFrame: {
    outerBg:      colors.navy[700],
    outerRadius:  30,
    outerPadding: 9,
    innerRadius:  23,
    statusBar: {
      pink:   { bg: colors.pink[100],   color: colors.pink[500]   },
      purple: { bg: colors.purple[100], color: colors.purple[500] },
      mint:   { bg: colors.mint[100],   color: colors.mint[500]   },
    },
  },

  // ── Browser chrome (mockup wrapper) ──────
  browserChrome: {
    bg:           colors.surface,
    border:       `${borderWidth.default} solid ${colors.border}`,
    borderRadius: radius['5xl'],
    barBg:        colors.surface,
    urlBarBg:     colors.muted[50],
    dots: {
      red:    colors.pink[500],
      yellow: colors.amber[500],
      green:  colors.mint[500],
    },
  },

  // ── Video player ─────────────────────────
  videoPlayer: {
    bg:            colors.navy[700],
    borderRadius:  radius['3xl'],
    playButtonBg:  colors.pink[500],
    playButtonSize:52,
    controlsBg:    'rgba(255, 255, 255, 0.05)',
    progressFill:  colors.pink[500],
    progressTrack: 'rgba(255, 255, 255, 0.2)',
    textColor:     colors.muted[200],
  },

  // ── Stat card ────────────────────────────
  statCard: {
    bg:           colors.surface,
    border:       `${borderWidth.default} solid ${colors.border}`,
    borderRadius: radius['2xl'],
    padding:      '10px 11px',
    iconSize:     24,
    iconRadius:   radius.lg,
    numberSize:   typography.fontSize['3xl'],
    numberWeight: typography.fontWeight.extrabold,
    labelSize:    typography.fontSize['2xs'],
    labelColor:   colors.textMuted,
  },

  // ── Settings panel ────────────────────────
  settings: {
    leftPanel: {
      width:        130,
      bg:           colors.surface,
      border:       `${borderWidth.default} solid ${colors.border}`,
    },
    tab: {
      default: { color: colors.textMuted, bg: 'transparent' },
      active:  { color: colors.pink[500], bg: colors.pink[100], fontWeight: typography.fontWeight.semibold },
      danger:  { color: colors.red[500],  bg: 'transparent' },
    },
  },

  // ── Theme preview tiles ───────────────────
  themeTiles: {
    light: {
      name:   'Light',
      bg:     colors.muted[50],
      strip1: colors.muted[200],
      strip2: colors.muted[300],
      accent: colors.pink[500],
      panelBg: colors.surface,
    },
    dark: {
      name:   'Dark',
      bg:     colors.navy[700],
      strip1: colors.navy[500],
      strip2: colors.navy[500],
      accent: colors.pink[500],
      panelBg: colors.navy[900],
    },
    cherry: {
      name:   'Cherry',
      bg:     colors.pink[100],
      strip1: colors.pink[200],
      strip2: '#FF9FCC',
      accent: '#FF4D94',
      panelBg: colors.surface,
    },
  },
};

// ─────────────────────────────────────────────
// Z-INDEX SCALE
// ─────────────────────────────────────────────

export const zIndex = {
  base:    0,
  raised:  10,
  dropdown:100,
  sticky:  200,
  modal:   300,
  toast:   400,
};

// ─────────────────────────────────────────────
// ANIMATION / TRANSITION
// ─────────────────────────────────────────────

export const animation = {
  duration: {
    fast:   '100ms',
    base:   '150ms',
    slow:   '250ms',
    slower: '350ms',
  },
  easing: {
    ease:     'ease',
    easeIn:   'cubic-bezier(0.4, 0, 1, 1)',
    easeOut:  'cubic-bezier(0, 0, 0.2, 1)',
    spring:   'cubic-bezier(0.34, 1.56, 0.64, 1)',   // bouncy for toggle, ring
  },
  transition: {
    default: 'all 150ms ease',
    colors:  'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
    toggle:  'background 200ms ease, left 200ms ease',
    ring:    'stroke-dasharray 600ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
};

// ─────────────────────────────────────────────
// BREAKPOINTS
// ─────────────────────────────────────────────

export const breakpoints = {
  xs:  '375px',    // small phone
  sm:  '640px',    // large phone / tablet portrait
  md:  '768px',    // tablet landscape — sidebar appears
  lg:  '1024px',   // laptop — full sidebar + content
  xl:  '1280px',   // desktop — max content width
  '2xl':'1536px',  // large desktop
};

// ─────────────────────────────────────────────
// TAILWIND CONFIG EXTENSION (for tailwind.config.js)
// ─────────────────────────────────────────────
//  Usage in tailwind.config.js:
//    const { tailwindTokens } = require('./src/config/theme')
//    module.exports = { theme: { extend: tailwindTokens } }

export const tailwindTokens = {
  colors: {
    pink:   colors.pink,
    purple: colors.purple,
    mint:   colors.mint,
    amber:  colors.amber,
    navy:   colors.navy,
    muted:  colors.muted,
    brand: {
      primary:   colors.pink[500],
      secondary: colors.purple[500],
      success:   colors.mint[500],
      warning:   colors.amber[500],
      bg:        colors.bg,
      surface:   colors.surface,
      text:      colors.text,
      textMuted: colors.textMuted,
      border:    colors.border,
    },
  },
  fontFamily: {
    sans:    typography.fontFamily.sans.split(', '),
    display: typography.fontFamily.display.split(', '),
    mono:    typography.fontFamily.mono.split(', '),
  },
  fontSize: typography.fontSize,
  fontWeight: Object.fromEntries(
    Object.entries(typography.fontWeight).map(([k,v]) => [k, String(v)])
  ),
  spacing: spacing,
  borderRadius: radius,
  boxShadow: shadows,
  screens: breakpoints,
};

// ─────────────────────────────────────────────
// DEFAULT EXPORT (all tokens in one object)
// ─────────────────────────────────────────────

const theme = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  borderWidth,
  layout,
  components,
  zIndex,
  animation,
  breakpoints,
  tailwindTokens,
};

export default theme;