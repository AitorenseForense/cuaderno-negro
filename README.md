# cuaderno-negro

Tema de cuaderno negro para Claude: negro, papel y rojo sangre, inspirado en Death Note.

Hecho con el sistema de mods soportado de Claude (`$.theme.set`). No modifica la
app instalada: solo le manda datos de tema. Toma el ambiente y los colores de la
serie; no usa logos, personajes, dibujos ni tipografías de nadie.

## Qué cambia
- **Solo modo oscuro:** tapas negras (#0B0B0C), papel (#F2F0EB) y rojo sangre (#E0303A).
- **Fondo:** renglones finos de cuaderno.
- **Letra:** serif en todos los mensajes.
- **Tus mensajes:** una hoja de papel con tinta negra (16:1) y margen rojo.

## Contraste (WCAG)
Texto principal ≥ 11:1 en todas las superficies y texto atenuado ≥ 5:1. Los títulos
y los botones superan 4,5:1.

## Instalación

En una sesión de Claude Code en una terminal:

```
/plugin install cuaderno-negro --marketplace AitorenseForense/cuaderno-negro
```

Desde una shell:

```bash
claude plugin install cuaderno-negro --marketplace AitorenseForense/cuaderno-negro
```

En la app de escritorio: pulsa + junto a la caja de escribir, luego Plugins,
Add marketplace con `AitorenseForense/cuaderno-negro`, y después Add plugin.

Solo se ve un tema a la vez: desactiva los demás desde Plugins.

## Desinstalar

```bash
claude plugin uninstall cuaderno-negro
```

O desactívalo desde `/plugin`. La app vuelve a su tema por defecto.
