import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cuaderno negro: tapas negras, hojas de papel, tinta y rojo sangre. Solo oscuro.
const { theme, problems } = makeColors({
  label: 'Cuaderno negro',
  only: 'dark',
  roles: { accent: '#E0303A', danger: '#FF7A45', success: '#7FB069', warning: '#E8B04B', pro: '#B3A6D9' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0B0B0C',
        'surface-1': '#131315',
        'surface-2': '#1A1A1D',
        'surface-3': '#1E1E22',
        'text-primary': '#F2F0EB',
        'text-secondary': '#C9C5BC',
        'text-muted': '#9C978D',
      },
    },
  },
})

export const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  // Renglones finos, como las hojas de un cuaderno.
  backdrop: {
    vector: {
      viewBox: [64, 32],
      size: [64, 32],
      repeat: true,
      paths: [
        { d: 'M0 0H64V32H0Z', color: 'surface-0' },
        { d: 'M0 31.5H64', strokeWidth: 1, color: '#FFFFFF12' },
      ],
    },
  },
  style: {
    Text: { fontFamily: ['serif'] },
    Heading: { color: 'text-accent', fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 1 },
    // Tus mensajes: una hoja de papel con tinta negra y margen rojo.
    UserMessage: {
      color: '#141414',
      backgroundColor: '#F2F0EB',
      radius: 2,
      paddingY: 12,
      paddingLeft: 22,
      paddingRight: 16,
      shadow: { y: 3, blur: 10, color: '#00000080' },
      fill: {
        vector: {
          viewBox: 32,
          slice: 12,
          paths: [
            { d: 'M0 0H32V32H0Z', color: '#F2F0EB' },
            { d: 'M10 0V32', strokeWidth: 1, color: '#C1121F' },
          ],
        },
      },
    },
    AssistantMessage: { color: 'text-primary', backgroundColor: 'surface-0', paddingX: 6 },
    ToolUse: { color: 'text-secondary', backgroundColor: 'surface-1', radius: 2, paddingX: 8 },
  },
}

export { problems }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Una versión de la app que no acepte `style` rechaza todo: reintenta sin él.
      $.ui.log(String(error))
      const { style: _style, ...rest } = LOOK
      set = await $.theme.set(rest)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })
}
