const mascotPalettes = {
  blue: { light: '#8fd0ff', dark: '#2b6fe0', eye: '#aef0ff' },
  green: { light: '#f4e27a', dark: '#9fb52a', eye: '#fff6b0' },
  red: { light: '#ffa58e', dark: '#e0553f', eye: '#ffe0d6' },
}

export function createMascotGraphicMarkup(variant = 'blue', id = 'shared-mascot') {
  const palette = mascotPalettes[variant]
  if (!palette) throw new Error(`Unknown mascot color: ${variant}`)

  const gradientId = `mascot-gradient-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const { light, dark, eye } = palette

  return `
    <defs>
      <radialGradient id="${gradientId}" cx=".35" cy=".3" r=".85">
        <stop offset="0" stop-color="${light}"/>
        <stop offset="1" stop-color="${dark}"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="116" rx="26" ry="3.5" fill="#000" opacity=".4"/>
    <line x1="50" y1="22" x2="50" y2="9" stroke="${dark}" stroke-width="2.5"/>
    <circle cx="50" cy="7" r="4.5" fill="#f1c978"/>
    <rect class="amw-armL" x="12" y="72" width="11" height="25" rx="5.5" fill="url(#${gradientId})"/>
    <rect class="amw-armR" x="77" y="72" width="11" height="25" rx="5.5" fill="url(#${gradientId})"/>
    <ellipse cx="40" cy="111" rx="9" ry="5" fill="${dark}"/>
    <ellipse cx="60" cy="111" rx="9" ry="5" fill="${dark}"/>
    <ellipse cx="50" cy="92" rx="25" ry="21" fill="url(#${gradientId})"/>
    <circle cx="50" cy="92" r="6" fill="#0f1722"/>
    <circle cx="50" cy="92" r="2.5" fill="#f1c978"/>
    <circle cx="14" cy="47" r="6" fill="${dark}"/>
    <circle cx="86" cy="47" r="6" fill="${dark}"/>
    <rect x="16" y="20" width="68" height="54" rx="26" fill="url(#${gradientId})"/>
    <ellipse cx="36" cy="28" rx="11" ry="4" fill="#fff" opacity=".28" transform="rotate(-20 36 28)"/>
    <rect x="24" y="33" width="52" height="28" rx="14" fill="#0c121b"/>
    <g class="amw-eyes">
      <ellipse class="eye" cx="40" cy="46" rx="4.5" ry="6" fill="${eye}"/>
      <ellipse class="eye" cx="60" cy="46" rx="4.5" ry="6" fill="${eye}"/>
      <path d="M44 55 Q50 60 56 55" stroke="${eye}" fill="none" stroke-width="1.8" stroke-linecap="round"/>
    </g>
  `
}
