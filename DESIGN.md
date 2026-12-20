# Punta Negra LOFI

La portada sitúa a Matias en San Juan. El paisaje, la música opcional y la cordillera del contacto conectan los extremos de la página. Evitar adornos que compitan con el contenido profesional.

## Lectura y composición

- Sora para títulos y Lato para lectura. Usar los tokens lake de Tailwind. Tinta #101923 para el fondo, pizarra #1B2836 para paneles, marfil #F6F1E9 para texto principal, gris #BAC6D2 para secundarios, durazno #FFAF8C para acciones y bruma #B6C7FA para foco.
- Mantener section-shell, panel y section-heading. Usar py-10 y md:py-14, sin etiquetas decorativas. Conservar el encuadre 2:1 del paisaje y la luz de la cabaña sincronizada con el nivel real del audio.
- El navbar lleva el isotipo de la cordillera, el wordmark, el chip del reproductor y un selector de idioma compacto de la misma altura (44 px), con la opción activa en durazno y una pequeña cresta. Empieza transparente sobre el hero y adopta superficie con blur al hacer scroll; debajo corre una cordillera fina que se llena de izquierda a derecha y completa todo el ancho al final de la página. Al cambiar de idioma, la nueva opción activa recibe un barrido breve de luz y su cresta se ensancha. El drawer móvil repite marca, reproductor, enlaces, idioma y perfiles.
- El hero nombra el track «Retro Evenings» en un deck de reproducción junto a los enlaces sociales; una mini cordillera en la base del deck se llena con el avance real del track. La cabaña respira y responde al audio mediante un analizador RMS con fallback CSS; pausar o reducir movimiento la apaga. Sin partículas.
- About abre con una entradilla editorial y una ficha de datos, seguida de logros numerados y la tira de agentes de IA con sus pasos de verificación.
- Experience es una timeline agrupada por empresa: rail de fechas, roles, chips de tecnologías y todos los logros visibles en una lista por puesto desde el HTML inicial.
- Radio Atlas abre Proyectos. Desde lg, la captura ocupa el 56 % de la tarjeta y el texto el resto. En anchos menores la imagen va arriba. Los otros seis proyectos usan tres columnas desde lg, dos desde md y una en móvil. Un toggle Grilla/Lista permite una vista compacta sin imágenes. Conservar los enlaces por ID aunque cambie el orden.
- Contact es una postal única: email protagonista, acciones independientes de escribir y copiar, filas de LinkedIn y GitHub, y un solo horizonte de cordillera decorativo. El footer repite ubicación, hora local y un enlace para volver arriba.

## Interacción y revisión

- Objetivos táctiles de al menos 44 px, foco visible independiente del hover y navegación con teclado. No depender del puntero para revelar acciones. Respetar movimiento reducido. Usar `touch-action: manipulation` solo en controles; no bloquear el zoom con pellizco en `html` o `body`.
- Conservar el bloqueo de fondo del menú, Escape y retorno del foco: al cerrar sin navegar vuelve al disparador y al elegir un enlace enfoca la sección destino. Las tarjetas y los iconos permanecen estables. Subrayar enlaces y animar solo la luz de la cabaña, los reveals de entrada, la cordillera de progreso y el barrido del selector de idioma; con movimiento reducido, todos se desactivan. Mantener independientes enviar y copiar correo. Verificar confirmación y error.
- Comprobar español e inglés, textos largos, zoom, teclado y móvil. Revisar las capturas reales y los destinos de cada demo. Las pruebas de axe en grilla y lista, desktop y móvil, complementan la revisión manual.
