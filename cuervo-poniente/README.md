# Mensaje por cuervo · Poniente

Tablilla gratuita para foros de rol de Foroactivo ambientados en Poniente. Es un mensaje enviado por cuervo: un pergamino enrollado, con su ruta, el mensaje, la firma y un sello de lacre.

Lleva su propio fondo, así que se ve igual en skins claras y oscuras. Mide 500 px de ancho y se adapta al móvil.

Hecha por **[Lannita Codes](https://lannitacodes.tumblr.com/)**. Los emblemas son de **[Lannita Icons](https://icons.lannitacodes.es)** (CC BY 4.0).

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `cuervo-embebido.html` | **Opción 1 · Copiar y pegar.** El CSS va dentro del propio mensaje. Funciona siempre, aunque el enlace del CSS dejara de funcionar. |
| `cuervo.html` | **Opción 2 · CSS enlazado.** El mensaje solo lleva una línea `<link>` y el HTML, así que es mucho más corto. |
| `cuervo.css` | La hoja de estilo, legible. Es la que enlaza `cuervo.html`. |

Para usarla, abre el archivo, copia todo su contenido y pégalo en el mensaje. Hace falta una cuenta con el HTML activado en los mensajes.

> **No reformatees el CSS de `cuervo-embebido.html`.** Va en una sola línea a propósito, porque Foroactivo convierte cada salto de línea en `<br>` y eso rompería la hoja.

Si prefieres poner el CSS una sola vez para todo el foro, pega `cuervo.css` en *Panel de administración > Visualización > Imágenes y colores > Colores > Hoja de estilo CSS*. Tiene que ir al principio de la hoja, por el `@import` de las fuentes. Después, en cada mensaje basta con el HTML, sin el `<link>`.

El enlace del CSS apunta a la versión 1, fijada a una versión concreta del repo:

```
https://cdn.jsdelivr.net/gh/KDavis13/tablillas@27e1a6b2cdc86d7ed10a0dff7aacd11aa98200b8/cuervo-poniente/cuervo.css
```

Esa versión no cambia nunca, así que los mensajes ya publicados no se estropean. Las versiones nuevas saldrán con otro número.

## Qué se rellena

```html
<div class="lcr-ruta">De <b>Origen</b> a <b>Destino</b></div>
<div class="lcr-para">A Lady Alys Arryn,</div>
<div class="lcr-txt">El mensaje.
Los saltos de línea se respetan aquí.</div>
<div class="lcr-firma">Quien firma<small>Casa · Cargo</small></div>
```

## El lacre

El sello es la línea `<div class="lcr-sello …">`. Funciona de tres maneras.

### 1. Con lacre

**Con la casa:** pon `s-` y el nombre de la casa. El color del lacre, el color del emblema y el emblema ya vienen puestos. El `<i></i>` vacío es el hueco del emblema.

```html
<div class="lcr-sello s-stark"><i></i></div>
```

**Con un color y una letra:**

```html
<div class="lcr-sello s-granate">A</div>
```

**Con un color y un icono:**

```html
<div class="lcr-sello s-azul t-oro"><i class="li-eagle"></i></div>
```

- `s-…` es el color del lacre. Si no pones ninguno, sale rojo.
- `t-…` es el color del emblema o de la letra. Si no pones ninguno, el emblema sale hundido en el propio lacre. Sirve también para cambiar el color del emblema de una casa, por ejemplo `s-stark t-negro`.
- `li-…` es el icono. Sirve igual para cambiar el emblema de una casa, por ejemplo `s-lannister` con `<i class="li-crown"></i>`.

### 2. Con el lacre roto

Para una carta interceptada o abierta antes de tiempo, añade `lcr-roto` en la **primera línea** de la tablilla. El sello se queda como esté y le sale una grieta.

```html
<div class="lcr lcr-roto">
```

### 3. Sin lacre

Añade `lcr-sinsello` en la **primera línea**. En vez del lacre queda una marca punteada vacía, y el sello se puede dejar vacío:

```html
<div class="lcr lcr-sinsello">
…
<div class="lcr-sello"></div>
```

Si no quieres ni la marca, borra la línea del sello.

## Casas

| Clase | Casa | Sede | Emblema |
|---|---|---|---|
| `s-stark` | Stark | Invernalia | `li-wolf` |
| `s-lannister` | Lannister | Roca Casterly | `li-lion` |
| `s-baratheon` | Baratheon | Bastión de Tormentas | `li-stag` |
| `s-targaryen` | Targaryen | Rocadragón | `li-dragon` |
| `s-greyjoy` | Greyjoy | Pyke | `li-kraken` |
| `s-tyrell` | Tyrell | Altojardín | `li-rose` |
| `s-martell` | Martell | Lanza del Sol | `li-sun` |
| `s-tully` | Tully | Aguasdulces | `li-leaping-fish` |
| `s-arryn` | Arryn | Nido de Águilas | `li-crescent-moon` |
| `s-frey` | Frey | Los Gemelos | `li-tower` |
| `s-mormont` | Mormont | Isla del Oso | `li-bear` |
| `s-tarly` | Tarly | Colina Cuerno | `li-hunter` |
| `s-velaryon` | Velaryon | Marcaderiva | `li-seahorse` |
| `s-hightower` | Hightower | Antigua | `li-tower` |
| `s-dayne` | Dayne | Campoestrella | `li-star` |
| `s-florent` | Florent | Fuerte Brillante | `li-fox` |
| `s-karstark` | Karstark | Bastión Kar | `li-sun` |
| `s-guardia` | Guardia de la Noche | El Muro | `li-raven` |
| `s-ciudadela` | Ciudadela (maestres) | Antigua | `li-maester` |

## Colores

**Lacre:** `s-rojo` · `s-carmesi` · `s-granate` · `s-burdeos` · `s-coral` · `s-naranja` · `s-ambar` · `s-oro` · `s-mostaza` · `s-bronce` · `s-cobre` · `s-marron` · `s-chocolate` · `s-arena` · `s-verde` · `s-oliva` · `s-esmeralda` · `s-jade` · `s-verdemar` · `s-turquesa` · `s-celeste` · `s-azul` · `s-marino` · `s-indigo` · `s-lavanda` · `s-morado` · `s-ciruela` · `s-rosa` · `s-magenta` · `s-negro` · `s-gris` · `s-plata` · `s-blanco`

**Emblema o letra:** `t-oro` · `t-plata` · `t-blanco` · `t-negro` · `t-rojo` · `t-azul` · `t-verde` · `t-naranja`

## Iconos

Todos son de Lannita Icons, en estilo heráldico. Toman solos el color de la tinta.

| Clase | Icono |
|---|---|
| `li-wolf` | Lobo pasante |
| `li-lion` | León rampante |
| `li-stag` | Venado |
| `li-dragon` | Dragón |
| `li-kraken` | Kraken |
| `li-rose` | Rosa heráldica |
| `li-sun` | Sol |
| `li-leaping-fish` | Pez saltando |
| `li-crescent-moon` | Luna creciente |
| `li-eagle` | Águila |
| `li-tower` | Torre |
| `li-bear` | Oso |
| `li-hunter` | Cazador |
| `li-seahorse` | Caballito de mar |
| `li-star` | Estrella |
| `li-fox` | Zorro |
| `li-raven` | Cuervo |
| `li-flying-raven` | Cuervo en vuelo |
| `li-maester` | Maestre |
| `li-horse` | Caballo |
| `li-boar` | Jabalí |
| `li-bull` | Toro |
| `li-ram` | Carnero |
| `li-goat` | Cabra rampante |
| `li-heron` | Garza |
| `li-swan` | Cisne |
| `li-griffin` | Grifo |
| `li-unicorn` | Unicornio |
| `li-pegasus` | Pegaso |
| `li-leopard` | Leopardo |
| `li-scorpion` | Escorpión |
| `li-serpent` | Serpiente |
| `li-dolphin` | Delfín |
| `li-martlet` | Merlette |
| `li-rooster` | Gallo |
| `li-squirrel` | Ardilla |
| `li-crown` | Corona |
| `li-castle` | Castillo |
| `li-swords` | Espadas |
| `li-spear` | Lanza |
| `li-trident` | Tridente |
| `li-mailed-fist` | Puño acorazado |
| `li-oak` | Roble |
| `li-oak-leaf` | Hoja de roble |
| `li-acorn` | Bellota |
| `li-wheat` | Espigas de trigo |
| `li-fleur-de-lis` | Flor de lis |
| `li-six-star` | Estrella de seis puntas |
| `li-holy-sun` | Sol sagrado |
| `li-chalice` | Cáliz |
| `li-key` | Llave |
| `li-anchor` | Ancla |
| `li-medieval-ship` | Barco medieval |
| `li-mountains` | Montañas |
| `li-lightning` | Rayo |
| `li-heart` | Corazón |
| `li-scales` | Balanza de justicia |
| `li-lannita-icons` | Lannita Icons |

**Cualquier otro icono de la galería** (hay más de 150 en [icons.lannitacodes.es](https://icons.lannitacodes.es)) se puede usar con su nombre:

```html
<div class="lcr-sello s-negro t-oro"><i style="--li-icon:url(https://icons.lannitacodes.es/icons/heraldic/NOMBRE.svg)"></i></div>
```

**Una imagen propia** también vale. Se tiñe de oscuro sobre el lacre:

```html
<div class="lcr-sello s-verde"><img src="URL_DE_LA_IMAGEN" alt=""></div>
```

## Créditos y licencia

Puedes usar la tablilla gratis en tu foro. Solo te pido que no quites la firma «Lannita Codes» del pie del pergamino. Es muy discreta y enlaza al Tumblr.

Los iconos son de Lannita Icons, con licencia CC BY 4.0 y mención obligatoria. La firma ya sirve de mención.
