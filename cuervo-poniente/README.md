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

Con una sola clase en el sello salen el lacre, el color del emblema y el emblema de la casa:

```html
<div class="lcr-sello s-lannister"><i></i></div>
```

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="muestras/s-stark.svg" width="64" alt="s-stark"><br>`s-stark`<br><sub>Stark · Invernalia</sub> | <img src="muestras/s-lannister.svg" width="64" alt="s-lannister"><br>`s-lannister`<br><sub>Lannister · Roca Casterly</sub> | <img src="muestras/s-baratheon.svg" width="64" alt="s-baratheon"><br>`s-baratheon`<br><sub>Baratheon · Bastión de Tormentas</sub> | <img src="muestras/s-targaryen.svg" width="64" alt="s-targaryen"><br>`s-targaryen`<br><sub>Targaryen · Rocadragón</sub> |
| <img src="muestras/s-greyjoy.svg" width="64" alt="s-greyjoy"><br>`s-greyjoy`<br><sub>Greyjoy · Pyke</sub> | <img src="muestras/s-tyrell.svg" width="64" alt="s-tyrell"><br>`s-tyrell`<br><sub>Tyrell · Altojardín</sub> | <img src="muestras/s-martell.svg" width="64" alt="s-martell"><br>`s-martell`<br><sub>Martell · Lanza del Sol</sub> | <img src="muestras/s-tully.svg" width="64" alt="s-tully"><br>`s-tully`<br><sub>Tully · Aguasdulces</sub> |
| <img src="muestras/s-arryn.svg" width="64" alt="s-arryn"><br>`s-arryn`<br><sub>Arryn · Nido de Águilas</sub> | <img src="muestras/s-frey.svg" width="64" alt="s-frey"><br>`s-frey`<br><sub>Frey · Los Gemelos</sub> | <img src="muestras/s-mormont.svg" width="64" alt="s-mormont"><br>`s-mormont`<br><sub>Mormont · Isla del Oso</sub> | <img src="muestras/s-tarly.svg" width="64" alt="s-tarly"><br>`s-tarly`<br><sub>Tarly · Colina Cuerno</sub> |
| <img src="muestras/s-velaryon.svg" width="64" alt="s-velaryon"><br>`s-velaryon`<br><sub>Velaryon · Marcaderiva</sub> | <img src="muestras/s-hightower.svg" width="64" alt="s-hightower"><br>`s-hightower`<br><sub>Hightower · Antigua</sub> | <img src="muestras/s-dayne.svg" width="64" alt="s-dayne"><br>`s-dayne`<br><sub>Dayne · Campoestrella</sub> | <img src="muestras/s-florent.svg" width="64" alt="s-florent"><br>`s-florent`<br><sub>Florent · Fuerte Brillante</sub> |
| <img src="muestras/s-karstark.svg" width="64" alt="s-karstark"><br>`s-karstark`<br><sub>Karstark · Bastión Kar</sub> | <img src="muestras/s-guardia.svg" width="64" alt="s-guardia"><br>`s-guardia`<br><sub>Guardia de la Noche · El Muro</sub> | <img src="muestras/s-ciudadela.svg" width="64" alt="s-ciudadela"><br>`s-ciudadela`<br><sub>Ciudadela (maestres) · Antigua</sub> |   |

## Colores de lacre

Se ponen en el sello con `s-` y el nombre del color, por ejemplo `<div class="lcr-sello s-esmeralda">A</div>`.

#### Rojos

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-rojo.svg" width="56" alt="s-rojo"><br>`s-rojo`<br><sub>#8e1b1b</sub> | <img src="muestras/s-carmesi.svg" width="56" alt="s-carmesi"><br>`s-carmesi`<br><sub>#9e1426</sub> | <img src="muestras/s-granate.svg" width="56" alt="s-granate"><br>`s-granate`<br><sub>#6b1424</sub> | <img src="muestras/s-burdeos.svg" width="56" alt="s-burdeos"><br>`s-burdeos`<br><sub>#5c1a2c</sub> | <img src="muestras/s-coral.svg" width="56" alt="s-coral"><br>`s-coral`<br><sub>#cf4e38</sub> |

#### Naranjas, dorados y marrones

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-naranja.svg" width="56" alt="s-naranja"><br>`s-naranja`<br><sub>#c8641a</sub> | <img src="muestras/s-ambar.svg" width="56" alt="s-ambar"><br>`s-ambar`<br><sub>#c98a1c</sub> | <img src="muestras/s-oro.svg" width="56" alt="s-oro"><br>`s-oro`<br><sub>#b38a24</sub> | <img src="muestras/s-mostaza.svg" width="56" alt="s-mostaza"><br>`s-mostaza`<br><sub>#a1801f</sub> | <img src="muestras/s-bronce.svg" width="56" alt="s-bronce"><br>`s-bronce`<br><sub>#94622d</sub> |
| <img src="muestras/s-cobre.svg" width="56" alt="s-cobre"><br>`s-cobre`<br><sub>#a2502a</sub> | <img src="muestras/s-marron.svg" width="56" alt="s-marron"><br>`s-marron`<br><sub>#6b4423</sub> | <img src="muestras/s-chocolate.svg" width="56" alt="s-chocolate"><br>`s-chocolate`<br><sub>#47291a</sub> | <img src="muestras/s-arena.svg" width="56" alt="s-arena"><br>`s-arena`<br><sub>#b99c66</sub> |   |

#### Verdes

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-verde.svg" width="56" alt="s-verde"><br>`s-verde`<br><sub>#2b5a28</sub> | <img src="muestras/s-oliva.svg" width="56" alt="s-oliva"><br>`s-oliva`<br><sub>#626c26</sub> | <img src="muestras/s-esmeralda.svg" width="56" alt="s-esmeralda"><br>`s-esmeralda`<br><sub>#1f7a4a</sub> | <img src="muestras/s-jade.svg" width="56" alt="s-jade"><br>`s-jade`<br><sub>#2f826b</sub> | <img src="muestras/s-verdemar.svg" width="56" alt="s-verdemar"><br>`s-verdemar`<br><sub>#22706e</sub> |
| <img src="muestras/s-turquesa.svg" width="56" alt="s-turquesa"><br>`s-turquesa`<br><sub>#16919a</sub> |   |   |   |   |

#### Azules

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-celeste.svg" width="56" alt="s-celeste"><br>`s-celeste`<br><sub>#4f93c8</sub> | <img src="muestras/s-azul.svg" width="56" alt="s-azul"><br>`s-azul`<br><sub>#2b4d80</sub> | <img src="muestras/s-marino.svg" width="56" alt="s-marino"><br>`s-marino`<br><sub>#1d3157</sub> | <img src="muestras/s-indigo.svg" width="56" alt="s-indigo"><br>`s-indigo`<br><sub>#36347e</sub> |   |

#### Morados y rosas

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-lavanda.svg" width="56" alt="s-lavanda"><br>`s-lavanda`<br><sub>#8a71bb</sub> | <img src="muestras/s-morado.svg" width="56" alt="s-morado"><br>`s-morado`<br><sub>#5a3278</sub> | <img src="muestras/s-ciruela.svg" width="56" alt="s-ciruela"><br>`s-ciruela`<br><sub>#552247</sub> | <img src="muestras/s-rosa.svg" width="56" alt="s-rosa"><br>`s-rosa`<br><sub>#cc6584</sub> | <img src="muestras/s-magenta.svg" width="56" alt="s-magenta"><br>`s-magenta`<br><sub>#a01f6c</sub> |

#### Neutros

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/s-negro.svg" width="56" alt="s-negro"><br>`s-negro`<br><sub>#2a2826</sub> | <img src="muestras/s-gris.svg" width="56" alt="s-gris"><br>`s-gris`<br><sub>#6c7076</sub> | <img src="muestras/s-plata.svg" width="56" alt="s-plata"><br>`s-plata`<br><sub>#9a9ea4</sub> | <img src="muestras/s-blanco.svg" width="56" alt="s-blanco"><br>`s-blanco`<br><sub>#ddd6c6</sub> |   |

## Colores del emblema o la letra

Se añaden al sello con `t-` y el nombre del color, por ejemplo `<div class="lcr-sello s-negro t-oro"><i class="li-dragon"></i></div>`. Si no pones ninguno, el emblema sale hundido en el propio lacre.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="muestras/t-oro.svg" width="56" alt="t-oro"><br>`t-oro`<br><sub>#f3d27a</sub> | <img src="muestras/t-plata.svg" width="56" alt="t-plata"><br>`t-plata`<br><sub>#e4e6ea</sub> | <img src="muestras/t-blanco.svg" width="56" alt="t-blanco"><br>`t-blanco`<br><sub>#fffdf6</sub> | <img src="muestras/t-negro.svg" width="56" alt="t-negro"><br>`t-negro`<br><sub>#141210</sub> |
| <img src="muestras/t-rojo.svg" width="56" alt="t-rojo"><br>`t-rojo`<br><sub>#a3161b</sub> | <img src="muestras/t-azul.svg" width="56" alt="t-azul"><br>`t-azul`<br><sub>#1e3f74</sub> | <img src="muestras/t-verde.svg" width="56" alt="t-verde"><br>`t-verde`<br><sub>#1f4d22</sub> | <img src="muestras/t-naranja.svg" width="56" alt="t-naranja"><br>`t-naranja`<br><sub>#d9641a</sub> |

## Iconos

Todos son de Lannita Icons, en estilo heráldico. Toman solos el color del emblema. Se ponen dentro del sello, por ejemplo `<div class="lcr-sello s-azul t-plata"><i class="li-eagle"></i></div>`.

| | | | | |
|:---:|:---:|:---:|:---:|:---:|
| <img src="muestras/li-wolf.svg" width="40" alt="li-wolf"><br>`li-wolf`<br><sub>Lobo pasante</sub> | <img src="muestras/li-lion.svg" width="40" alt="li-lion"><br>`li-lion`<br><sub>León rampante</sub> | <img src="muestras/li-stag.svg" width="40" alt="li-stag"><br>`li-stag`<br><sub>Venado</sub> | <img src="muestras/li-dragon.svg" width="40" alt="li-dragon"><br>`li-dragon`<br><sub>Dragón</sub> | <img src="muestras/li-kraken.svg" width="40" alt="li-kraken"><br>`li-kraken`<br><sub>Kraken</sub> |
| <img src="muestras/li-rose.svg" width="40" alt="li-rose"><br>`li-rose`<br><sub>Rosa heráldica</sub> | <img src="muestras/li-sun.svg" width="40" alt="li-sun"><br>`li-sun`<br><sub>Sol</sub> | <img src="muestras/li-leaping-fish.svg" width="40" alt="li-leaping-fish"><br>`li-leaping-fish`<br><sub>Pez saltando</sub> | <img src="muestras/li-crescent-moon.svg" width="40" alt="li-crescent-moon"><br>`li-crescent-moon`<br><sub>Luna creciente</sub> | <img src="muestras/li-eagle.svg" width="40" alt="li-eagle"><br>`li-eagle`<br><sub>Águila</sub> |
| <img src="muestras/li-tower.svg" width="40" alt="li-tower"><br>`li-tower`<br><sub>Torre</sub> | <img src="muestras/li-bear.svg" width="40" alt="li-bear"><br>`li-bear`<br><sub>Oso</sub> | <img src="muestras/li-hunter.svg" width="40" alt="li-hunter"><br>`li-hunter`<br><sub>Cazador</sub> | <img src="muestras/li-seahorse.svg" width="40" alt="li-seahorse"><br>`li-seahorse`<br><sub>Caballito de mar</sub> | <img src="muestras/li-star.svg" width="40" alt="li-star"><br>`li-star`<br><sub>Estrella</sub> |
| <img src="muestras/li-fox.svg" width="40" alt="li-fox"><br>`li-fox`<br><sub>Zorro</sub> | <img src="muestras/li-raven.svg" width="40" alt="li-raven"><br>`li-raven`<br><sub>Cuervo</sub> | <img src="muestras/li-flying-raven.svg" width="40" alt="li-flying-raven"><br>`li-flying-raven`<br><sub>Cuervo en vuelo</sub> | <img src="muestras/li-maester.svg" width="40" alt="li-maester"><br>`li-maester`<br><sub>Maestre</sub> | <img src="muestras/li-horse.svg" width="40" alt="li-horse"><br>`li-horse`<br><sub>Caballo</sub> |
| <img src="muestras/li-boar.svg" width="40" alt="li-boar"><br>`li-boar`<br><sub>Jabalí</sub> | <img src="muestras/li-bull.svg" width="40" alt="li-bull"><br>`li-bull`<br><sub>Toro</sub> | <img src="muestras/li-ram.svg" width="40" alt="li-ram"><br>`li-ram`<br><sub>Carnero</sub> | <img src="muestras/li-goat.svg" width="40" alt="li-goat"><br>`li-goat`<br><sub>Cabra rampante</sub> | <img src="muestras/li-heron.svg" width="40" alt="li-heron"><br>`li-heron`<br><sub>Garza</sub> |
| <img src="muestras/li-swan.svg" width="40" alt="li-swan"><br>`li-swan`<br><sub>Cisne</sub> | <img src="muestras/li-griffin.svg" width="40" alt="li-griffin"><br>`li-griffin`<br><sub>Grifo</sub> | <img src="muestras/li-unicorn.svg" width="40" alt="li-unicorn"><br>`li-unicorn`<br><sub>Unicornio</sub> | <img src="muestras/li-pegasus.svg" width="40" alt="li-pegasus"><br>`li-pegasus`<br><sub>Pegaso</sub> | <img src="muestras/li-leopard.svg" width="40" alt="li-leopard"><br>`li-leopard`<br><sub>Leopardo</sub> |
| <img src="muestras/li-scorpion.svg" width="40" alt="li-scorpion"><br>`li-scorpion`<br><sub>Escorpión</sub> | <img src="muestras/li-serpent.svg" width="40" alt="li-serpent"><br>`li-serpent`<br><sub>Serpiente</sub> | <img src="muestras/li-dolphin.svg" width="40" alt="li-dolphin"><br>`li-dolphin`<br><sub>Delfín</sub> | <img src="muestras/li-martlet.svg" width="40" alt="li-martlet"><br>`li-martlet`<br><sub>Merlette</sub> | <img src="muestras/li-rooster.svg" width="40" alt="li-rooster"><br>`li-rooster`<br><sub>Gallo</sub> |
| <img src="muestras/li-squirrel.svg" width="40" alt="li-squirrel"><br>`li-squirrel`<br><sub>Ardilla</sub> | <img src="muestras/li-crown.svg" width="40" alt="li-crown"><br>`li-crown`<br><sub>Corona</sub> | <img src="muestras/li-castle.svg" width="40" alt="li-castle"><br>`li-castle`<br><sub>Castillo</sub> | <img src="muestras/li-swords.svg" width="40" alt="li-swords"><br>`li-swords`<br><sub>Espadas</sub> | <img src="muestras/li-spear.svg" width="40" alt="li-spear"><br>`li-spear`<br><sub>Lanza</sub> |
| <img src="muestras/li-trident.svg" width="40" alt="li-trident"><br>`li-trident`<br><sub>Tridente</sub> | <img src="muestras/li-mailed-fist.svg" width="40" alt="li-mailed-fist"><br>`li-mailed-fist`<br><sub>Puño acorazado</sub> | <img src="muestras/li-oak.svg" width="40" alt="li-oak"><br>`li-oak`<br><sub>Roble</sub> | <img src="muestras/li-oak-leaf.svg" width="40" alt="li-oak-leaf"><br>`li-oak-leaf`<br><sub>Hoja de roble</sub> | <img src="muestras/li-acorn.svg" width="40" alt="li-acorn"><br>`li-acorn`<br><sub>Bellota</sub> |
| <img src="muestras/li-wheat.svg" width="40" alt="li-wheat"><br>`li-wheat`<br><sub>Espigas de trigo</sub> | <img src="muestras/li-fleur-de-lis.svg" width="40" alt="li-fleur-de-lis"><br>`li-fleur-de-lis`<br><sub>Flor de lis</sub> | <img src="muestras/li-six-star.svg" width="40" alt="li-six-star"><br>`li-six-star`<br><sub>Estrella de seis puntas</sub> | <img src="muestras/li-holy-sun.svg" width="40" alt="li-holy-sun"><br>`li-holy-sun`<br><sub>Sol sagrado</sub> | <img src="muestras/li-chalice.svg" width="40" alt="li-chalice"><br>`li-chalice`<br><sub>Cáliz</sub> |
| <img src="muestras/li-key.svg" width="40" alt="li-key"><br>`li-key`<br><sub>Llave</sub> | <img src="muestras/li-anchor.svg" width="40" alt="li-anchor"><br>`li-anchor`<br><sub>Ancla</sub> | <img src="muestras/li-medieval-ship.svg" width="40" alt="li-medieval-ship"><br>`li-medieval-ship`<br><sub>Barco medieval</sub> | <img src="muestras/li-mountains.svg" width="40" alt="li-mountains"><br>`li-mountains`<br><sub>Montañas</sub> | <img src="muestras/li-lightning.svg" width="40" alt="li-lightning"><br>`li-lightning`<br><sub>Rayo</sub> |
| <img src="muestras/li-heart.svg" width="40" alt="li-heart"><br>`li-heart`<br><sub>Corazón</sub> | <img src="muestras/li-scales.svg" width="40" alt="li-scales"><br>`li-scales`<br><sub>Balanza de justicia</sub> | <img src="muestras/li-lannita-icons.svg" width="40" alt="li-lannita-icons"><br>`li-lannita-icons`<br><sub>Lannita Icons</sub> |   |   |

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
