// ── Fuente única de categorías e instituciones para index.html y mapa.html ──
// Categorías tomadas de los valores reales de la columna "Tipo" de la hoja del usuario.
// Una institución puede tener MÁS DE UNA categoría (la columna "Tipo" admite
// valores combinados separados por coma, ej. "Educación, Nutrición").

const LATIN_CROSS_SVG = '<svg class="icon-svg-cross" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:inline-block;vertical-align:-0.15em"><path d="M10 2h4v5h6v4h-6v11h-4V11H4V7h6V2z"/></svg>';

const TEOSOFICA_ICON_SVG = '<svg class="icon-svg-teosofica" width="1em" height="1em" style="display:inline-block;vertical-align:-0.18em" version="1.0" xmlns="http://www.w3.org/2000/svg" width="2000.000000pt" height="2454.000000pt" viewBox="0 0 2000.000000 2454.000000" preserveAspectRatio="xMidYMid meet"><g transform="translate(0.000000,2454.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none"><path d="M10028 24183 c-56 -57 -88 -112 -88 -153 0 -34 37 -96 77 -129 61 -51 85 -43 186 63 84 86 83 95 -14 187 -38 37 -69 72 -69 78 0 27 -40 7 -92 -46z"/><path d="M9632 23873 c5 -85 28 -132 95 -199 59 -57 179 -122 278 -149 93 -25 295 -31 375 -11 93 24 164 61 218 115 51 51 95 132 75 138 -26 9 -110 71 -165 121 l-58 55 -53 -50 c-98 -93 -197 -133 -326 -133 -42 0 -101 7 -131 15 -72 19 -182 74 -248 125 -29 22 -55 40 -58 40 -4 0 -4 -30 -2 -67z"/><path d="M9221 23595 c-34 -8 -90 -24 -122 -37 -68 -27 -69 -11 1 -178 27 -63 51 -123 54 -132 4 -15 12 -14 83 11 130 48 222 64 331 59 132 -6 174 -24 198 -86 70 -179 -54 -356 -298 -427 l-58 -16 0 -45 c0 -30 13 -72 40 -133 22 -49 40 -100 40 -114 0 -14 4 -28 9 -31 17 -11 112 47 204 127 52 45 109 90 125 100 l30 17 37 -42 c45 -51 117 -198 141 -288 25 -93 26 -295 1 -371 -52 -158 -183 -243 -372 -243 -268 -1 -501 187 -664 535 -71 152 -128 331 -146 461 -8 52 -13 55 -83 49 l-45 -3 6 -77 c11 -138 92 -425 168 -588 80 -175 222 -354 354 -448 82 -59 189 -112 291 -145 l85 -27 -88 -18 c-263 -52 -589 -184 -838 -341 -651 -409 -1102 -1104 -1200 -1849 -9 -71 -19 -140 -21 -152 -3 -18 -18 -26 -77 -43 -39 -11 -180 -56 -312 -98 l-241 -78 -51 23 c-85 39 -175 53 -339 53 -165 1 -276 -9 -459 -41 -650 -113 -1576 -447 -2047 -740 -112 -69 -234 -166 -298 -236 -253 -276 -375 -582 -479 -1198 -33 -192 -41 -227 -62 -268 -8 -14 -71 -88 -140 -164 -928 -1014 -1619 -2188 -2054 -3487 -226 -678 -383 -1429 -449 -2151 -54 -580 -54 -1220 -1 -1800 238 -2596 1532 -4997 3580 -6641 1190 -956 2627 -1629 4115 -1928 656 -131 1227 -187 1925 -187 562 0 976 31 1500 112 963 148 1936 459 2815 899 1903 953 3440 2505 4371 4415 522 1072 830 2185 939 3395 45 503 43 1195 -6 1725 -173 1903 -902 3698 -2107 5188 -310 383 -773 867 -1127 1176 -1066 931 -2263 1598 -3595 2001 l-160 48 -17 134 c-24 188 -52 308 -114 498 -95 288 -256 584 -451 825 -93 116 -293 313 -407 404 -449 355 -999 552 -1571 563 l-131 3 43 28 c57 38 116 109 152 182 112 229 85 569 -64 790 l-42 64 81 41 c88 45 168 57 199 31 35 -28 57 -138 72 -351 16 -220 31 -300 71 -368 31 -53 66 -69 168 -80 324 -35 505 152 580 598 11 67 16 168 17 345 1 278 -4 305 -73 409 -111 169 -394 244 -583 155 -114 -54 -193 -170 -203 -298 l-4 -68 -87 -6 c-108 -6 -161 -26 -313 -118 -65 -40 -121 -70 -123 -67 -3 2 0 41 5 86 13 101 -1 227 -34 317 -101 266 -375 405 -675 340z m1686 -419 c71 -33 137 -105 184 -201 53 -108 70 -179 76 -315 8 -179 -23 -284 -113 -380 -62 -66 -143 -101 -251 -108 -82 -5 -84 -4 -109 24 -65 73 -80 150 -89 462 -7 214 -19 301 -51 350 -18 28 -7 46 63 104 108 90 193 109 290 64z m-437 -1926 c502 -83 939 -310 1297 -672 283 -286 475 -614 587 -1005 94 -326 113 -730 50 -1063 -191 -1007 -1015 -1776 -2030 -1895 -1206 -141 -2326 673 -2564 1864 -141 705 45 1420 514 1977 379 450 954 753 1546 813 148 15 454 5 600 -19z m-2982 -2547 c6 -71 18 -168 27 -217 9 -49 14 -90 13 -91 -2 -1 -73 -25 -158 -55 -85 -29 -292 -106 -459 -172 -677 -265 -1458 -555 -1468 -544 -7 6 97 94 236 199 176 134 407 295 723 504 422 280 454 299 588 348 126 47 457 154 475 155 7 0 16 -52 23 -127z m5489 48 c1625 -540 3045 -1501 4147 -2805 1752 -2073 2495 -4798 2040 -7484 -365 -2161 -1504 -4128 -3204 -5538 -1970 -1633 -4501 -2365 -7050 -2038 -1682 215 -3282 902 -4609 1978 -489 396 -991 901 -1387 1396 -1530 1907 -2234 4339 -1964 6775 159 1426 660 2813 1455 4025 251 384 543 762 850 1105 59 66 118 136 131 156 42 62 62 138 89 344 112 837 264 1126 735 1389 504 282 1363 573 1955 662 128 19 324 30 310 17 -5 -5 -55 -41 -110 -80 -315 -222 -818 -637 -1384 -1142 -145 -130 -280 -250 -300 -268 -20 -17 -33 -34 -30 -37 8 -8 734 173 1044 259 242 68 370 109 600 195 194 72 338 121 343 116 12 -12 -116 -175 -218 -276 -225 -225 -535 -438 -1021 -703 -330 -179 -1136 -573 -1264 -617 -178 -61 -223 -94 -397 -297 -181 -211 -235 -278 -388 -483 -1023 -1371 -1606 -3052 -1649 -4753 -11 -465 9 -909 59 -1307 179 -1404 691 -2709 1513 -3851 276 -384 535 -689 891 -1045 1843 -1842 4406 -2713 7011 -2384 1305 166 2564 646 3662 1397 1563 1068 2738 2662 3286 4458 204 670 317 1305 358 2018 13 237 7 906 -11 1112 -126 1478 -578 2788 -1375 3990 -322 486 -630 861 -1059 1291 -331 331 -597 562 -946 821 -698 519 -1537 954 -2351 1222 l-66 22 13 67 c11 59 20 127 40 320 3 28 7 52 10 52 2 0 111 -36 241 -79z m-5328 -753 c478 -1240 1800 -1928 3091 -1608 838 208 1528 825 1826 1633 16 42 34 77 41 77 6 0 96 -31 200 -69 1331 -485 2499 -1306 3408 -2396 658 -789 1161 -1709 1472 -2690 508 -1606 491 -3353 -48 -4949 -267 -791 -673 -1561 -1169 -2221 -1518 -2018 -3867 -3195 -6375 -3195 -1572 0 -3110 466 -4411 1336 -1698 1135 -2890 2856 -3348 4834 -140 607 -200 1142 -200 1795 0 359 8 516 40 830 115 1132 489 2256 1076 3240 247 413 641 951 868 1186 l65 67 605 299 c333 165 682 341 775 393 761 416 1186 773 1356 1135 21 46 44 105 50 132 l12 49 156 62 c131 53 443 168 462 171 3 1 25 -50 48 -111z"/><path d="M9870 21029 c-842 -95 -1553 -693 -1785 -1499 -243 -844 57 -1750 750 -2269 279 -209 562 -330 925 -398 136 -25 554 -25 690 0 468 88 841 284 1162 613 164 169 274 325 378 539 150 307 211 575 211 920 0 203 -17 346 -61 521 -212 840 -925 1469 -1780 1568 -143 17 -365 19 -490 5z m370 -279 c379 -33 723 -172 1013 -407 98 -80 252 -245 330 -354 79 -111 204 -356 246 -484 295 -907 -159 -1887 -1045 -2248 -230 -95 -419 -131 -684 -131 -255 0 -445 36 -673 128 -574 233 -984 732 -1109 1347 -20 99 -23 144 -23 339 0 198 3 239 24 340 176 855 887 1450 1766 1479 22 0 92 -4 155 -9z"/><path d="M10397 20403 l-147 -148 205 -205 205 -205 -285 -285 -285 -285 -435 435 -435 435 -340 -340 -340 -340 150 -150 150 -150 188 188 187 187 285 -285 285 -285 -435 -435 -435 -435 320 -320 c176 -176 324 -320 330 -320 6 0 75 65 155 145 l145 145 -175 175 -175 175 285 285 285 285 435 -435 435 -435 363 363 362 362 -150 150 -150 150 -210 -210 -210 -210 -285 285 -285 285 430 430 c236 237 430 435 430 440 0 10 -690 705 -700 705 -3 0 -71 -66 -153 -147z"/><path d="M4598 18021 c-123 -40 -164 -151 -84 -226 105 -99 328 -56 351 67 16 85 -63 157 -178 164 -34 2 -74 0 -89 -5z"/><path d="M9075 14437 l-1011 -1752 -1811 -5 -1810 -5 346 -600 c191 -330 597 -1035 904 -1566 l557 -966 -1001 -1734 c-551 -954 -1004 -1742 -1006 -1751 -5 -17 96 -18 2013 -18 l2019 -1 894 -1551 c709 -1228 897 -1547 905 -1535 6 8 409 706 896 1550 l885 1536 2048 1 c1177 0 2047 4 2047 9 0 5 -459 804 -1020 1776 l-1021 1768 75 131 c42 72 442 766 890 1541 l814 1410 -1782 3 -1781 3 -1010 1751 c-556 963 -1015 1753 -1020 1754 -6 2 -465 -785 -1020 -1749z m2673 -1676 l1641 -2843 -81 -142 c-44 -77 -86 -146 -92 -153 -8 -8 -410 679 -1561 2674 -853 1478 -1555 2688 -1560 2689 -6 2 -309 -516 -675 -1151 l-665 -1155 -177 0 c-98 0 -178 3 -178 6 0 5 1613 2804 1672 2902 11 19 24 30 28 25 4 -4 746 -1288 1648 -2852z m-679 -23 l32 -58 -1006 0 c-554 0 -1005 4 -1003 8 2 5 228 398 503 874 l499 865 471 -816 c259 -449 486 -842 504 -873z m-3462 -845 c-57 -98 -305 -528 -552 -956 -247 -427 -452 -774 -456 -770 -4 5 -244 420 -534 923 -290 503 -536 930 -547 948 l-20 32 1106 0 1105 0 -102 -177z m784 160 c-5 -10 -709 -1231 -1565 -2713 l-1556 -2695 1330 -5 1330 -5 85 -149 c48 -81 84 -150 82 -152 -2 -2 -760 -3 -1685 -2 l-1681 3 1440 2495 c792 1372 1537 2663 1655 2868 l216 372 179 0 c168 0 179 -1 170 -17z m3857 -1358 c437 -756 792 -1378 790 -1383 -1 -5 -311 -543 -688 -1195 l-685 -1187 -1600 0 -1600 0 -670 1162 c-368 640 -670 1169 -669 1178 0 8 362 642 804 1408 l804 1392 1360 0 1361 0 793 -1375z m2365 1343 c-11 -18 -252 -437 -537 -931 -286 -494 -522 -895 -526 -890 -4 4 -238 409 -520 898 -282 490 -521 905 -532 923 l-20 32 1077 0 1077 0 -19 -32z m-18 -4208 c455 -789 836 -1450 847 -1467 l20 -33 -3325 0 -3325 0 -86 150 c-47 82 -86 152 -86 155 0 3 1411 5 3136 5 2982 0 3136 1 3131 18 -2 9 -306 539 -674 1176 l-670 1160 35 60 c145 251 143 249 156 229 7 -10 385 -664 841 -1453z m-681 -20 l505 -875 -509 -3 c-280 -1 -740 -1 -1022 0 l-513 3 509 883 c280 485 513 879 517 875 4 -5 235 -402 513 -883z m-6646 -30 l488 -845 -499 -3 c-274 -1 -721 -1 -993 0 l-494 3 455 790 c581 1006 536 931 546 914 5 -8 228 -394 497 -859z m3855 -1788 c-257 -448 -1058 -1831 -1059 -1829 -1 1 -237 409 -524 907 -287 498 -531 920 -542 938 l-20 32 1086 0 1086 0 -27 -48z"/><path d="M9935 11730 c-391 -39 -729 -270 -903 -616 -92 -182 -127 -346 -119 -559 10 -260 89 -477 247 -673 l50 -62 -395 0 -395 0 0 -455 0 -455 585 0 585 0 0 -805 0 -805 455 0 455 0 0 805 0 805 585 0 585 0 0 455 0 455 -395 0 -395 0 51 63 c100 123 175 275 221 447 26 98 36 329 18 437 -54 335 -238 617 -520 794 -207 131 -471 193 -715 169z m320 -305 c299 -82 520 -301 611 -602 36 -119 39 -316 6 -436 -30 -111 -92 -230 -166 -322 -77 -95 -153 -158 -261 -216 -44 -23 -81 -43 -83 -45 -2 -1 8 -61 22 -133 14 -72 26 -133 26 -136 0 -3 221 -5 490 -5 l490 0 0 -165 0 -165 -590 0 -590 0 0 -805 0 -805 -165 0 -165 0 0 805 0 805 -590 0 -590 0 0 165 0 165 489 0 489 0 5 23 c13 50 48 249 45 251 -2 2 -39 22 -83 45 -243 130 -407 366 -446 644 -61 446 267 877 726 951 59 9 270 -3 330 -19z"/><path d="M9950 11109 c-94 -16 -209 -79 -279 -154 -100 -107 -141 -210 -141 -354 0 -149 46 -266 145 -367 230 -235 624 -196 805 79 57 87 80 168 80 281 0 158 -49 275 -159 379 -66 62 -141 106 -217 126 -59 16 -173 21 -234 10z m216 -315 c93 -57 136 -174 99 -270 -38 -99 -119 -157 -220 -157 -244 -1 -321 327 -103 438 73 36 154 32 224 -11z"/></g></svg>';

const CDR_ICON_SVG = '<span class="icon-cdr" style="display:inline-block;width:2.4em;height:0.9em;vertical-align:-0.12em;background-color:currentColor;-webkit-mask:url(\'assets/cdr-logo.png\') no-repeat left center / contain;mask:url(\'assets/cdr-logo.png\') no-repeat left center / contain;"></span>';

const CATEGORY_META = {
  gobierno:           { label: 'Gobierno',              icon: 'account_balance', color: '#F2C100', chip: 'tint-amarillo', sectionDesc: 'Delegaciones y dependencias del Estado municipal' },
  salud:              { label: 'Salud',                 icon: 'cardiology',      color: '#F27C00', chip: 'tint-naranja',  sectionDesc: 'Centros de salud, maternidad y postas sanitarias' },
  educacion:          { label: 'Educación',             icon: 'school',          color: '#00C96B', chip: 'tint-verde',    sectionDesc: 'Jardines de infantes, salas cuna y centros de formación' },
  nutricion:          { label: 'Nutrición',             icon: 'restaurant',      color: '#E63946', chip: 'tint-rojo',     sectionDesc: 'Comedores, merenderos y asistencia alimentaria comunitaria' },
  centros_integradores: { label: 'Centros Municipales de Integración Social', icon: 'diversity_1', color: '#D97706', chip: 'tint-integracion', sectionDesc: 'Centros Integradores Municipales (CIM), Comunitarios (CIC), Taller Protegido Tobar García y Centro de Inclusión Municipal (Refugio)' },
  vecinal:            { label: 'Vecinal',               icon: 'groups',          color: '#00B8A9', chip: 'tint-teal',     sectionDesc: 'Centros vecinales y comunitarios en los barrios' },
  cultura:            { label: 'Cultura',               icon: 'theater_comedy',  color: '#6C63FF', chip: 'tint-morado',   sectionDesc: 'Centros culturales, teatros, museos y bibliotecas' },
  deporte:            { label: 'Deporte',               icon: 'sports_soccer',   color: '#FF3CB2', chip: 'tint-magenta',  sectionDesc: 'Polideportivos, centros deportivos, skatepark y autódromo' },
  ambiente:           { label: 'Ambiente',              icon: 'park',            color: '#607D8B', chip: 'tint-azulgris', sectionDesc: 'Parques ecológicos, viveros y gestión ambiental' },
  cementerio:         { label: 'Cementerio',            icon: 'deceased',        color: '#718096', chip: 'tint-cemento',  sectionDesc: 'Cementerios y salas velatorias municipales' },
  nodos_transporte:   { label: 'Nodos de Transporte',   icon: 'commute',         color: '#0284C7', chip: 'tint-transporte', sectionDesc: 'Terminal de ómnibus, aeropuerto y centros de transferencia y movilidad' },
  ciencia_tecnologia: { label: 'Ciencia y Tecnología',  icon: 'biotech',         color: '#2563EB', chip: 'tint-indigo',   sectionDesc: 'Polo científico, innovación y vinculación productiva' },
  sociedades_estado:  { label: 'Sociedades del Estado', icon: 'corporate_fare',  color: '#0EA5E9', chip: 'tint-sky',      sectionDesc: 'Empresas y sociedades del Estado municipal' },
  cooperativas:       { label: 'Cooperativas',           icon: 'handshake',       color: '#14B8A6', chip: 'tint-emerald',  sectionDesc: 'Sedes e iniciativas cooperativas y asociativas' },
  seguridad:          { label: 'Seguridad y Justicia',  icon: 'local_police',    color: '#1E40AF', chip: 'tint-seguridad', sectionDesc: 'Jefatura, comisarías, dependencias policiales, bomberos, defensa civil y tribunales de justicia', isNonMunicipal: true, regimen: 'Público Provincial' },
  confesionales:      { label: 'Confesionales',         icon: 'church',          color: '#4338CA', chip: 'tint-confesional', sectionDesc: 'Parroquias, iglesias, capillas y espacios de culto confesionales', isNonMunicipal: true, regimen: 'Privado / Confesional' },
  adultos_mayores:    { label: 'Adultos Mayores',       icon: 'elderly',         color: '#9333EA', chip: 'tint-adultos',       sectionDesc: 'Centros de jubilados y asociaciones de personas mayores', isNonMunicipal: true, regimen: 'Privado / Comunitario' },
};

// Reglas para agrupar, en el tablero de tarjetas (index.html), instituciones que se
// repiten en red bajo un mismo nombre-base en UNA sola tarjeta con el total de sedes.
// No afecta al mapa: allí cada sede se sigue mostrando como marker individual.
// Se evalúan en orden dentro de cada categoría; la primera regla que matchea "gana".
const GROUP_RULES = [
  { category: 'gobierno',        match: name => /^cgm\b|\(cgm\)/i.test(name),                                label: 'Centros de Gestión Municipal (CGM)',              text: 'CGM' },
  { category: 'gobierno',        match: name => /^registro civil\b/i.test(name),                            label: 'Registro Civil',                                   icon: 'badge' },
  { category: 'salud',           match: name => /^s24\b|\(s24\)/i.test(name),                                label: 'Salud 24 Horas (S24)',                             icon: 'emergency' },
  { category: 'salud',           match: name => /^centro de atenci[oó]n primaria|^caps\b/i.test(name),       label: 'Centros de Atención Primaria de la Salud (CAPS)', icon: 'cardiology' },
  { category: 'salud',           match: name => /^posta sanitaria\b/i.test(name),                            label: 'Postas Sanitarias',                                icon: 'medical_services' },
  { category: 'educacion',       match: name => /^jard[ií]n/i.test(name),                                    label: 'Jardines de Infantes',                             icon: 'child_care' },
  { category: 'educacion',       match: name => /^sala cuna\b/i.test(name),                                  label: 'Salas Cuna',                                       icon: 'crib' },
  { category: 'educacion',       match: name => /^cenma\b|^cenpa\b|^ceija\b|adultos/i.test(name),            label: 'Centros de Educación de Adultos (CENMA / CENPA / CEIJA)', icon: 'history_edu' },
  { category: 'educacion',       match: name => /^escuela especial\b|^e\.e\.e\b/i.test(name),                label: 'Escuelas Especiales',                               icon: 'diversity_2' },
  { category: 'nodos_transporte', match: name => /terminal/i.test(name),                                     label: 'Terminales de Pasajeros',                          icon: 'directions_bus' },
  { category: 'nodos_transporte', match: name => /aeropuerto/i.test(name),                                   label: 'Aeropuertos',                                      icon: 'flight_takeoff' },
  { category: 'deporte',         match: name => /^polideportivo social\b/i.test(name),                       label: 'Polideportivos Sociales',                          icon: 'sports_soccer' },
  { category: 'deporte',         match: name => /^polideportivo municipal\b/i.test(name),                    label: 'Polideportivos Municipales',                       icon: 'sports_soccer' },
  { category: 'cultura',         match: name => /^centro cultural\b/i.test(name),                            label: 'Centros Culturales',                               icon: 'theater_comedy' },
  { category: 'cultura',         match: name => /^museo\b/i.test(name),                                      label: 'Museos Municipales',                               icon: 'museum' },
  { category: 'centros_integradores', match: name => /^centro integrador municipal\b/i.test(name),          label: 'Centros Integradores Municipales (CIM)',          text: 'CIM' },
  { category: 'centros_integradores', match: name => /^centro integrador comunitario\b/i.test(name),        label: 'Centro Integrador Comunitario (CIC)',              text: 'CIC' },
  { category: 'seguridad',       match: name => /^comisar[ií]a/i.test(name),                                 label: 'Comisarías',                                       icon: 'local_police' },
  { category: 'seguridad',       match: name => /^subcomisar[ií]a/i.test(name),                              label: 'Subcomisarías',                                    icon: 'shield' },
  { category: 'seguridad',       match: name => /bomberos/i.test(name),                                      label: 'Bomberos Voluntarios',                             icon: 'local_fire_department' },
  { category: 'adultos_mayores', match: name => /^centro de jubilados/i.test(name),                          label: 'Centros de Jubilados',                             icon: 'elderly' },
  { category: 'adultos_mayores', match: name => /asociaci[oó]n de jubilados/i.test(name),                   label: 'Asociaciones de Jubilados',                        icon: 'elderly' },
];

// Ícono específico por tipo de institución (más preciso que el ícono genérico de la
// categoría), inferido por palabra clave en el nombre. Se evalúan en orden. Si ninguna
// matchea, se usa el ícono de CATEGORY_META como respaldo (ver pickIcon).
const ICON_RULES = [
  // Adultos Mayores (No Municipal - Privado / Comunitario)
  { match: name => /jubilad|pensionad|adulto mayor/i.test(name),                  icon: 'elderly' },

  // Seguridad y Justicia (No Municipal - Provincial)
  { match: name => /tribunal.*provincial|tribunales/i.test(name) && !/tribunal de cuentas/i.test(name), icon: 'gavel' },
  { match: name => /bomberos/i.test(name),                                        icon: 'local_fire_department' },
  { match: name => /defensa civil/i.test(name),                                   icon: 'health_and_safety' },
  { match: name => /fuerza policial|fpa\b/i.test(name),                           icon: 'shield' },
  { match: name => /jefatura|comisar[ií]a|subcomisar[ií]a|comando|cap\b|polic[ií]a/i.test(name), icon: 'local_police' },

  // Confesionales - Emblema oficial Sociedad Teosófica (Ouroboros, Esvástica, Hexagrama, Ankh y Aum)
  { match: name => /teos[oó]fica/i.test(name),                                    svg: TEOSOFICA_ICON_SVG },

  // Confesionales - church para parroquias, iglesias, templos y espacios de culto
  { match: name => /iglesia|parroquia|capilla|templo|evang[eé]lic|cat[oó]lic|cristian|congrega|pastor|obisp|misi[oó]n|dios|jes[uú]s|cristo|virgen|cielos abiertos|luz del mundo|redil|manantial|puerta del cielo|eben ezer|vida en cristo|nueva visi[oó]n|rey de reyes|sociedad b[ií]blica|curia|restaurando|c[ií]rculo cat[oó]lico/i.test(name), icon: 'church' },

  // Gobierno Provincial & Poderes Públicos
  { match: name => /centro c[ií]vico/i.test(name),                                icon: 'account_balance' },
  { match: name => /^palacio\b|gobierno de r[ií]o cuarto/i.test(name),            icon: 'account_balance' },
  { match: name => /concejo deliberante/i.test(name),                             icon: 'gavel' },
  { match: name => /tribunal de cuentas/i.test(name),                             icon: 'balance' },
  { match: name => /defensor[ií]a del pueblo/i.test(name),                         icon: 'shield_person' },
  { match: name => /registro civil/i.test(name),                                   icon: 'badge' },
  { match: name => /^cgm\b|\(cgm\)/i.test(name),                                   text: 'CGM' },
  { match: name => /^centro integrador municipal\b/i.test(name),                   text: 'CIM' },
  { match: name => /^centro integrador comunitario\b/i.test(name),                 text: 'CIC' },
  { match: name => /secretar[ií]a de econom[ií]a/i.test(name),                    icon: 'trending_up' },
  { match: name => /prevenci[oó]n y convivencia/i.test(name),                      icon: 'shield' },
  { match: name => /tr[aá]nsito y transporte/i.test(name),                         icon: 'traffic' },
  { match: name => /zoonosis/i.test(name),                                         icon: 'pets' },
  { match: name => /medioambiente/i.test(name),                                    icon: 'fact_check' },
  { match: name => /reinserci[oó]n/i.test(name),                                   svg: CDR_ICON_SVG },
  { match: name => /promoci[oó]n social/i.test(name),                              icon: 'diversity_1' },
  { match: name => /corral[oó]n municipal/i.test(name),                            icon: 'warehouse' },
  { match: name => /ni[ñn]ez.*familia/i.test(name),                                icon: 'family_restroom' },
  { match: name => /refugio municipal|tinkunako|centro de inclusi[oó]n municipal/i.test(name), icon: 'night_shelter' },
  { match: name => /oficina de trabajo y empleo|empleo/i.test(name),               icon: 'work' },
  { match: name => /correo|excorreo/i.test(name),                                  icon: 'local_post_office' },
  { match: name => /secretar[ií]a|subsecretar[ií]a/i.test(name),                   icon: 'business_center' },

  // Salud
  { match: name => /^s24\b|\(s24\)/i.test(name),                                   icon: 'emergency' },
  { match: name => /matern/i.test(name),                                           icon: 'pregnant_woman' },
  { match: name => /centro de atenci[oó]n primaria|^caps\b/i.test(name),           icon: 'cardiology' },
  { match: name => /posta sanitaria/i.test(name),                                  icon: 'medical_services' },
  { match: name => /adicciones|cedis/i.test(name),                                 icon: 'psychology' },
  { match: name => /centro de salud|\(cs\)/i.test(name),                           icon: 'local_hospital' },

  // Educación, Oficios e Inclusión
  { match: name => /^jard[ií]n/i.test(name),                                       icon: 'child_care' },
  { match: name => /sala cuna/i.test(name),                                        icon: 'crib' },
  { match: name => /carpinter[ií]a|emco|capacitaci[oó]n en oficios/i.test(name),     icon: 'handyman' },
  { match: name => /taller protegido|tobar garc[ií]a/i.test(name),                 icon: 'diversity_2' },
  { match: name => /escuela|colegio|ipet|ipem|ipea|cenma|cenpa|ceija|educativo|instituto|conservatorio|universidad|facultad|academia\b/i.test(name), icon: 'school' },

  // Deporte & Recreación
  { match: name => /centro 11/i.test(name),                                        icon: 'fitness_center' },
  { match: name => /skatepark/i.test(name),                                        icon: 'skateboarding' },
  { match: name => /vel[oó]dromo/i.test(name),                                     icon: 'directions_bike' },
  { match: name => /aut[oó]dromo/i.test(name),                                     icon: 'sports_motorsports' },
  { match: name => /polideportivo/i.test(name),                                    icon: 'sports_soccer' },
  { match: name => /cancha|f[uú]tbol|deportiv|club municipal/i.test(name),         icon: 'sports_soccer' },

  // Cultura, Memoria & Patrimonio
  { match: name => /teatro/i.test(name),                                           icon: 'theater_comedy' },
  { match: name => /anfiteatro/i.test(name),                                       icon: 'stadium' },
  { match: name => /museo del riel/i.test(name),                                   icon: 'train' },
  { match: name => /museo/i.test(name),                                            icon: 'museum' },
  { match: name => /biblioteca|vag[oó]n infantil/i.test(name),                      icon: 'auto_stories' },
  { match: name => /tintorer[ií]a japonesa/i.test(name),                           icon: 'palette' },
  { match: name => /archivo hist[oó]rico/i.test(name),                             icon: 'history_edu' },
  { match: name => /casa de la memoria|palacio de justicia/i.test(name),           icon: 'history_edu' },
  { match: name => /centro cultural/i.test(name),                                  icon: 'theater_comedy' },

  // Ambiente
  { match: name => /parque ecol[oó]gico/i.test(name),                              icon: 'forest' },
  { match: name => /vivero|espacio verde|reserva/i.test(name),                     icon: 'park' },

  // Cementerios & Sepelio
  { match: name => /sala velatoria/i.test(name),                                   icon: 'deceased' },
  { match: name => /cementerio|necr[oó]polis|pante[oó]n/i.test(name),                icon: 'deceased' },

  // Ciencia, Tecnología & Innovación
  { match: name => /polo cient[ií]fico|laboratorio|tecnol[oó]g|cluster|innovaci[oó]n|robot|ciencia/i.test(name), icon: 'biotech' },

  // Nodos de Transporte
  { match: name => /aeropuerto/i.test(name),                                       icon: 'flight_takeoff' },
  { match: name => /terminal de [oó]mnibus|terminal/i.test(name),                  icon: 'directions_bus' },
  { match: name => /estaci[oó]n de tren|ferrocarril/i.test(name),                  icon: 'train' },

  // Sociedades del Estado & Cooperativas
  { match: name => /mercado de abasto/i.test(name),                                icon: 'storefront' },
  { match: name => /portal del andino/i.test(name),                                icon: 'train' },
  { match: name => /desarrollo del sur/i.test(name),                               icon: 'corporate_fare' },
  { match: name => /cooperativa/i.test(name),                                      icon: 'handshake' },

  // Vecinales & Comunitarios
  { match: name => /asociaci[oó]n vecinal|centro vecinal|c[ií]rculo vecinal|comisi[oó]n de vecinos/i.test(name), icon: 'groups' },
  { match: name => /hogar|ancianos|asilo|geri[aá]tric|cottolengo|residencia infanto/i.test(name),                icon: 'elderly' },
  { match: name => /capilla|parroquia|monasterio|iglesia|sagrada familia|divino ni[ñn]o|san francisco|cristo obrero|dios|cruz|jes[uú]s|cielo|milagro|virgen|stella maris|salesiana/i.test(name), icon: 'church' },
  { match: name => /comedor|copa de leche|copita|merendero|olla popular|pancita|ropero/i.test(name),             icon: 'soup_kitchen' },
  { match: name => /ni[ñn]o|peque|pibe|gigante|infanto|chico|caritas|sonrisa|huellita/i.test(name),                icon: 'child_care' },
  { match: name => /asociaci[oó]n civil|fundaci[oó]n|\bcta\b|libres del sur|la poderosa|sedronar|solidar|esperanza|abrazo|amor|surbac|vecinos unidos|granito|alegr[ií]a|ayud|sol\b|renacer|vida|amanecer|sue[ñn]o|frente de liberadas|mujeres virtuosas|nueva generacion|campeona|martina|morena|costanera|ramoncitos|mandinga/i.test(name), icon: 'volunteer_activism' },
  { match: name => /centro comunitario|casa\b|galponcito|barriada|refugio/i.test(name),                          icon: 'cottage' },
  { match: name => /familia|abuela|mami|madre|padre|hermano/i.test(name),                                         icon: 'family_restroom' },
  { match: name => /vivienda|barrio/i.test(name),                                                                 icon: 'home' },
  { match: name => /coraz[oó]n/i.test(name),                                                                      icon: 'favorite' },
  { match: name => /luz|iluminad/i.test(name),                                                                    icon: 'lightbulb' },
  { match: name => /estrell/i.test(name),                                                                         icon: 'star' },
];

// Ícono + color a mostrar en la tarjeta de una institución: el ícono es el más
// específico que matchee su nombre (o el de la categoría si ninguno matchea); el
// color sigue la categoría de la SECCIÓN donde se está mostrando la tarjeta
// (categoryKey). Si no se pasa categoryKey, usa la primera categoría del ítem.
function pickIcon(item, categoryKey){
  if(!item) return { type: 'material', value: 'location_on', color: '#5b6470' };
  const catKey = categoryKey || (item.categories ? item.categories[0] : null);
  const meta = CATEGORY_META[catKey] || (item.categories ? CATEGORY_META[item.categories[0]] : null);
  const color = meta ? meta.color : '#5b6470';
  const isEdu = (item.categories && item.categories.includes('educacion')) || catKey === 'educacion';

  // Si es una institución educativa privada, SIEMPRE usar ícono school sin importar si es confesional/religiosa
  if(isEdu){
    if(item.regimen && item.regimen.includes('Privado')){
      return { type: 'material', value: 'school', color };
    }
    const name = item.name || '';
    if(/^jard[ií]n/i.test(name)) return { type: 'material', value: 'child_care', color };
    if(/sala cuna/i.test(name)) return { type: 'material', value: 'crib', color };
    if(/carpinter[ií]a|emco|capacitaci[oó]n en oficios/i.test(name)) return { type: 'material', value: 'handyman', color };
    if(/taller protegido|tobar garc[ií]a/i.test(name)) return { type: 'material', value: 'diversity_2', color };
    return { type: 'material', value: 'school', color };
  }

  const rule = ICON_RULES.find(r => r.match(item.name));
  if(rule){
    if(rule.text) return { type: 'text', value: rule.text, color };
    if(rule.svg) return { type: 'svg', value: rule.svg, color };
    if(rule.icon) return { type: 'material', value: rule.icon, color };
  }
  if(meta && meta.iconSvg && !/teos[oó]fica/i.test(item.name)){
    return { type: 'svg', value: meta.iconSvg, color };
  }
  return { type: 'material', value: meta ? meta.icon : 'location_on', color };
}

// HTML del ícono de una categoría (Material Symbol, SVG de Cruz Latina o ícono específico de la institución)
function categoryIconHTML(meta, item){
  if(!meta) return '<span class="material-symbols-outlined">location_on</span>';
  if(item){
    const pick = pickIcon(item);
    if(pick.type === 'svg'){
      const isCdr = /icon-cdr/i.test(pick.value);
      const fs = isCdr ? '12px' : '15px';
      return '<span class="meta-icon-svg" style="display:inline-flex;align-items:center;justify-content:center;font-size:'+fs+';line-height:1;vertical-align:-2px">'+pick.value+'</span>';
    }
    if(pick.type === 'text'){
      return '<strong style="font-size:10px;font-family:\'Google Sans\',sans-serif;font-weight:800;margin-right:2px">'+pick.value+'</strong>';
    }
    return '<span class="material-symbols-outlined">'+pick.value+'</span>';
  }
  if(meta.iconSvg){
    return '<span class="meta-icon-svg" style="display:inline-flex;align-items:center;justify-content:center;font-size:16px;line-height:1;vertical-align:-2px">'+meta.iconSvg+'</span>';
  }
  return '<span class="material-symbols-outlined">'+meta.icon+'</span>';
}

// HTML del ícono de una tarjeta a partir de lo que devuelve pickIcon().
// type:'text' → sigla en tipografía Bungee (CGM/CIM/CIC); type:'svg' → ícono SVG; type:'material' → ícono Material Symbols.
function iconSpanHTML(pick){
  if(pick.type === 'text'){
    return '<span class="icon-sigla" style="color:'+pick.color+'">'+pick.value+'</span>';
  }
  if(pick.type === 'svg'){
    const isCdr = /icon-cdr/i.test(pick.value);
    const fs = isCdr ? '18px' : '20px';
    return '<span class="icon-svg-wrap" style="color:'+pick.color+';display:inline-flex;align-items:center;justify-content:flex-start;align-self:flex-start;font-size:'+fs+';line-height:1;vertical-align:middle">'+pick.value+'</span>';
  }
  return '<span class="material-symbols-outlined" style="color:'+pick.color+'">'+pick.value+'</span>';
}

// ── Conexión a Google Sheets vía Google Apps Script ──
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwv-bc_KXACrGoYFHyhAaLybabLl9qilZgiD-L0dsNT-NOetu61Ha8pvAN-2Cs85ZuWJQ/exec';

// Base complementaria de Instituciones Educativas (Públicas Provinciales y Privadas)
const EDU_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTG3zyBPfwuvjjgW4OJTfqNw_1yxwgSpUzob5HigiTNFBsyJCkTfvCsMuIgGZZFtMJ5FsScVgEC_YKZ/pub?output=csv';

// Datos de ejemplo — datos representativos de respaldo si la conexión remota no estuviera disponible.
const EXAMPLE_DATA = [
  {
    "name": "Gobierno de Río Cuarto",
    "nameSubtitle": "Palacio Mójica",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. de la Concepción 650, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "08004445454",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12312807816235,
    "lng": -64.34675726365937
  },
  {
    "name": "Honorable Concejo Deliberante de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sobremonte 1153, X5800AAW Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768430",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "8:00:00 a.m.",
    "closeTime": "1:00:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.128192446024975,
    "lng": -64.34971180345438
  },
  {
    "name": "Excorreo",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av Ldor. General San Martin 36, Centro, X5800DIB Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12311960438248,
    "lng": -64.34859518689106
  },
  {
    "name": "Correo",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "25 de Mayo 96, X5800DNC Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12255936492516,
    "lng": -64.34727823257879
  },
  {
    "name": "Tribunal de Cuentas",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Ldor. Gral. San Martín 40, Centro, X5800DIB Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768447 (Int. 387)",
    "whatsapp": "",
    "email": "",
    "instagram": "tribunaldecuentas",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12300713382686,
    "lng": -64.34874021534233
  },
  {
    "name": "Defensoría del Pueblo",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "AAG, Sobremonte 549, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768477 (Int. 2001)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12194426273902,
    "lng": -64.34790775767117
  },
  {
    "name": "Secretaría de Economía e Innovación",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Constitución 988, Centro, X5800BBU Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "08004445454 (Opc. 3)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.126074492797045,
    "lng": -64.35043001763762
  },
  {
    "name": "Centro de Gestión Municipal (CGM) Alberdi",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Salta 986, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "03584768470 (Int. 781)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.142653488250964,
    "lng": -64.32832804268133
  },
  {
    "name": "Centro de Gestión Municipal (CGM) Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Marcelo T. de Alvear, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "03584768470 (Int. 752)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10396852538832,
    "lng": -64.33481601948462
  },
  {
    "name": "Centro de Gestión Municipal (CGM) Oeste",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Juan de Garay 1498, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "03584768470 (Int. 803)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.125977754579644,
    "lng": -64.382963027346
  },
  {
    "name": "Registro Civil Centro",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cabrera 1368 Centro, BFB, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768495 (Opc. 1) (Int. 790)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "Emisión de Documento Nacional de Identidad (DNI); Emisión de Pasaporte (Convencional); Emisión de Pasaporte (Exprés); Registro de Defunciones; Registro de Nacimientos; Registro de Matrimonios; Registro de Divorcios; Registro de Uniones Convivenciales",
    "programs": "",
    "size": "",
    "lat": -33.129429366595154,
    "lng": -64.35370765678881
  },
  {
    "name": "Registro Civil Alberdi",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pedro Goyena 498, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "03584768495 (Opc. 2) (Int. 326)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "Emisión de Documento Nacional de Identidad (DNI); Emisión de Pasaporte (Convencional); Emisión de Pasaporte (Exprés); Registro de Defunciones; Registro de Nacimientos; Registro de Matrimonios; Registro de Divorcios; Registro de Uniones Convivenciales; Servicio de Cambio de género; Servicio de Rectificaciones; Servicio de Gestoría de Copias",
    "programs": "",
    "size": "",
    "lat": -33.136570540482246,
    "lng": -64.33551851970583
  },
  {
    "name": "Registro Civil Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Marcelo T. de Alvear 1040, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "03584768495 (Opc. 3) (Int. 189)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "Emisión de Documento Nacional de Identidad (DNI); Emisión de Pasaporte (Convencional); Emisión de Pasaporte (Exprés); Registro de Defunciones; Registro de Nacimientos; Registro de Matrimonios; Registro de Divorcios; Registro de Uniones Convivenciales",
    "programs": "",
    "size": "",
    "lat": -33.10201372066211,
    "lng": -64.33268981824914
  },
  {
    "name": "Registro Civil Hospital",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Guardias Nacionales 1027, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "03584768495 (Opc. 4) (Int. 739)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "Emisión de Documento Nacional de Identidad (DNI); Emisión de Pasaporte (Convencional); Emisión de Pasaporte (Exprés); Registro de Defunciones; Registro de Nacimientos",
    "programs": "",
    "size": "",
    "lat": -33.10909308365485,
    "lng": -64.3555207
  },
  {
    "name": "Secretaría de Prevención y Convivencia Ciudadana",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cjal. Eizmendi 124, X5802ACD Gral. Paz, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "03584768460 (Int. 610)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13707614283188,
    "lng": -64.34998950374252
  },
  {
    "name": "Dirección General de Medioambiente",
    "nameSubtitle": "",
    "categories": [
      "ambiente"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "03584768460 (Int. 606)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Dirección General de Zoonosis",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "03584768460 (Int. 605)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Subsecretaría de Tránsito y Transporte",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Expedición de Licencias de Conducir",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Centro de Reinserción Municipal (De caninos, felinos y equinos)",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "5800, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14746549899048,
    "lng": -64.2910440536086
  },
  {
    "name": "Promoción Social",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Taller Protegido Carolina Tobar García",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Blvd. Almafuerte 300, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "0384768475 (Int. 816)",
    "whatsapp": "",
    "email": "",
    "instagram": "tobargarciarioiv_",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.130769166305285,
    "lng": -64.33830835956493
  },
  {
    "name": "Centro de Salud (CS)",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cabrera 1344, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768420 (Opc. 3)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "6:00:00 a.m.",
    "closeTime": "7:00:00 p.m.",
    "services": "Servicios médicos; Servicios Integrales de Salud; Servicios Complementarios de Diagnóstico; Servicios Odontológicos; Servicio de Atención Médica 24 Horas; Servicios de Atención y Servicios Sociales; Servicio de Atención Farmacéutica; Servicio de Atención Alimentaria; Fondo Especial de Subsidios en Salud; Efectores de Salud; Servicio de Consultorio Inclusivo",
    "programs": "Programa Interrupción Voluntaria del Embarazo (IVE); Programa Implante Anticonceptivo; Programa de Testeo Rápido de Sífilis-HIV; Testeo de Hepatitis B y C; Programa de Promoción y Prevención de la Salud; Programa de Adicciones y Consumos Problemáticos",
    "size": "",
    "lat": -33.12900873603531,
    "lng": -64.35352808458673
  },
  {
    "name": "Maternidad Hortensia Gardey de Kowalk",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "CDM, Kowalk 663, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584768420 (Opc. 4)",
    "whatsapp": "3585710115",
    "email": "maternidadkowalk@riocuarto.gov.ar",
    "instagram": "maternidadkowalk",
    "attentionDays": "Días Hábiles",
    "openTime": "8:00:00 a.m.",
    "closeTime": "8:00:00 p.m.",
    "services": "Servicio de Control Ginecológico (Papanicolau-Videocolposcopia); Anticoncepción; Servicio de Control de Embarazo; Servicio de Control de Puerperio; Servicio de Consultorio de Lactancia; Servicio de Monitoreo Fetal; Servicio de Cursos de Preparto; Servicio de Mamografía; Servicio de Ecografías; Servicio de Trabajo Social; Servicio de Terapia Perinatal; Servicio de Psicología; Servicio de Consulta por Nutrición; Servicio de Seguimiento de Programas Alimenticios; Servicio de Control de Niños Sanos y Enfermos; Servicio de Controles Periódicos de Niños",
    "programs": "Programa Latidos; Programa Maternando",
    "size": "",
    "lat": -33.13365211627216,
    "lng": -64.34476467116345
  },
  {
    "name": "Salud 24 Horas (S24) Alberdi",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Abanderado Gandolfi 499-401, X5808AYA, X5808AYA Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "03584768420 (Opc. 2)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles, Fines de Semana",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13669314437684,
    "lng": -64.3358489576016
  },
  {
    "name": "Salud 24 Horas (S24) Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mexico 46, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "03584768420 (Opc. 2)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles, Fines de Semana",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1018004243643,
    "lng": -64.33226459146302
  },
  {
    "name": "Salud 24 Horas (S24) Sur",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "General Enrique Mosconi 185, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Industrial",
    "phone": "03584768420 (Opc. 2)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles, Fines de Semana",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15082290521704,
    "lng": -64.35379436816054
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 1",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Belisario Roldán 540, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Bioquímica; Servicio de Nutrición; Servicio de Psicología; Servicio de Trabajo Social; Servicio de Odontología; Servicio de Ginecología; Servicio de Clínica Médica; Servicio de Pediatría; Servicio de Enfermería",
    "programs": "",
    "size": "",
    "lat": -33.13660506410653,
    "lng": -64.33570015760013
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 2",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Gral. José Garibaldi 198, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Psicología; Servicio de Bioquímica; Servicio de Nutrición; Servicio de Kinesiología; Servicio de Trabajo Social; Servicio de Odontología; Servicio de Pediatría; Servicio de Ginecología; Servicio de Clínica Médica; Servicio de Enfermería",
    "programs": "",
    "size": "",
    "lat": -33.10184132453153,
    "lng": -64.33794081423319
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 3",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Antonio F. Lucero 1098, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Intendente Mójica",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Medicina General; Servicio de Nutrición; Servicio de Trabajo Social; Servicio de Psicología; Servicio de Psicología; Servicio de Clínica Médica; Servicio de Odontología; Servicio de Pediatría; Servicio de Enfermería",
    "programs": "",
    "size": "",
    "lat": -33.12248103423624,
    "lng": -64.37218801421906
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 4",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Corrientes 730, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Bioquímica; Servicio de Nutrición; Servicio de Trabajo Social; Servicio de Ginecología; Servicio de Psicología; Servicio de Odontología; Servicio de Clínica Médica; Servicio de Pediatría; Servicio de Enfermería",
    "programs": "",
    "size": "",
    "lat": -33.122143074182944,
    "lng": -64.34016556818052
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 5",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Wenceslao Tejerina Nte. 502-600, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10366657699878,
    "lng": -64.36840700403431
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 6",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Segundo 675, X5806 HTA, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.109263699221685,
    "lng": -64.35079049888208
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 7",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Paso de los Andes 1225, X5806GLI Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Eduardo",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14118553190819,
    "lng": -64.37259199885982
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 8",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. Reforma Universitaria 499, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.118663741431796,
    "lng": -64.3253402681828
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 9",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pirovano 340, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14074395026287,
    "lng": -64.31742656969242
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 10",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "San Luis 350, X5804 Río Cuarto, C��rdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11177551830814,
    "lng": -64.3375579681874
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 11",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "José Severo Malavia & Adelia María, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14590938163431,
    "lng": -64.32757658457155
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 12",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ing. Dinkeldein 3300, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14853285657554,
    "lng": -64.37385649143076
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 13",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Roberto Payró 1200, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "José Antonio y José Mario Cabral",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.094275669292934,
    "lng": -64.33980999993608
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 14",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Laguna Leuvuco 3505, Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15525753970212,
    "lng": -64.35540946815749
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 15",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "17 de Octubre y Pasaje Público",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.089638731682655,
    "lng": -64.34245989765164
  },
  {
    "name": "Centro de Atención Primaria de la Salud (CAPS) N° 16",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Venezuela 814, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "03584768420 (Opc. 1)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.106499254354226,
    "lng": -64.32015471694848
  },
  {
    "name": "Posta Sanitaria Oncativo",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Eduardo Bas 650, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "03584768420 (Opc. 2)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12715462123457,
    "lng": -64.33082839886943
  },
  {
    "name": "Posta Sanitaria Santa Clara",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "WJ99+2W, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "El Bañado",
    "phone": "03584768420 (Opc. 2)",
    "whatsapp": "3585710115",
    "email": "",
    "instagram": "subsecretariadesalud",
    "attentionDays": "Días Hábiles",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.082284639077535,
    "lng": -64.3800974441057
  },
  {
    "name": "Centro de Día e Integración Social (CEDIS)",
    "nameSubtitle": "",
    "categories": [
      "salud"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Segundo 675, X5806 HTA, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "03584768445 (Opc. 4) (Int. 5183)",
    "whatsapp": "",
    "email": "cedisriocuarto@gmail.com",
    "instagram": "",
    "attentionDays": "Días Hábiles",
    "openTime": "8:00:00 a.m.",
    "closeTime": "6:00:00 p.m.",
    "services": "Servicio de Escucha Individual; Servicio de Grupo de Habilidades; Servicio de Atención Psiquiátrica; Servicio de Psicoterapia Individual",
    "programs": "Taller de Yoga y Origami; Taller de Expresiones Artísticas; Taller de Karaoke; Taller de Alfabetización; Taller de Huerta; Cursos de la Escuela Municipal de Capacitación en Oficios (EMCO)",
    "size": "",
    "lat": -33.10991394560291,
    "lng": -64.35077397116366
  },
  {
    "name": "Jardin de Infantes Gorrioncitos",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "JAIME GIL 230, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11865350228839,
    "lng": -64.34434841967725
  },
  {
    "name": "Jardín de Infantes AGEC",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "SAN JUAN 45, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11981352684447,
    "lng": -64.34782810436305
  },
  {
    "name": "Jardin de Infantes Semillitas",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "JOSE SEVERO MALAVIA 1100, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14637364536402,
    "lng": -64.3277774561906
  },
  {
    "name": "Jardín de Infantes Nueva Argentina",
    "nameSubtitle": "",
    "categories": [
      "educacion",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "VICENTE LOPEZ  1796, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.138683761171244,
    "lng": -64.31502812134555
  },
  {
    "name": "Jardín de Infantes Pueblito Mágico",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "PEDRO GOYENA 551, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13647045332099,
    "lng": -64.33459192678701
  },
  {
    "name": "Sala Cuna Arco Iris",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "PTE.PERON ESTE 1365 , RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "03584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.141665330565786,
    "lng": -64.32330027807814
  },
  {
    "name": "Jardín de Infantes El Oso Meloso",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "JUJUY 1142, RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.102889645639344,
    "lng": -64.33134428713039
  },
  {
    "name": "Jardín de Infantes Nubecitas",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "MOZART 735, RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "José Antonio y José Mario Cabral",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09370478940153,
    "lng": -64.33996424073625
  },
  {
    "name": "Jardín de Infantes Maria I. Castressana",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "BRASIL 764, RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11436265294063,
    "lng": -64.32958707260119
  },
  {
    "name": "Jardín de Infantes El Paraíso Encantado",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "ANGELA MARTINEZ  1170 , RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "Paraíso",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11379040313301,
    "lng": -64.3181977549291
  },
  {
    "name": "Sala Cuna Pimpollitos",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "ADAN QUIROGA 740, RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.099190147871205,
    "lng": -64.34776411129714
  },
  {
    "name": "Sala Cuna El Pato Renato",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "IGUAZU 460, RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.119478098289434,
    "lng": -64.32589901924807
  },
  {
    "name": "Jardín de Infantes Indiecitos",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "OMAGUACAS & 17 DE OCTUBRE , RIO CUARTO, CORDOBA",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.08953475227366,
    "lng": -64.33055688708845
  },
  {
    "name": "Jardín de Infantes Luna De Papel",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "RIO NEGRO 1892, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1006314296735,
    "lng": -64.3659093756433
  },
  {
    "name": "Jardín de Infantes El Despertar de los Bajitos",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "LAS POSTAS & ISLAS GEORGIAS, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Quintitas Golf",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10777624801441,
    "lng": -64.38420884072788
  },
  {
    "name": "Jardín de Infantes Mundo Feliz",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "MAIPU 2048, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Tiro Federal",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13424605991875,
    "lng": -64.36361925429489
  },
  {
    "name": "Jardín de Infantes El Elefante Trompita",
    "nameSubtitle": "",
    "categories": [
      "educacion",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "MARIANO BOEDO 2435, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Indio Felipe Rosas",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14006293684463,
    "lng": -64.36359706145916
  },
  {
    "name": "Jardín de Infantes Corazón de Tiza",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "GOBERNADOR GUZMAN 1970, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11609527254328,
    "lng": -64.37250320351212
  },
  {
    "name": "Jardín de Infantes Duendecitos",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "SADI CARNOT  1555, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.127350536486375,
    "lng": -64.36960726138227
  },
  {
    "name": "Jardín de Infantes Aprendiendo a Crecer",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "LUIS REINAUDI 2727, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "San Eduardo",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14209166418225,
    "lng": -64.37215368171195
  },
  {
    "name": "Sala Cuna Santa Clara",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "WENCESLAO TEJERINA & RUTA  A 005., RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "El Bañado",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09625546066625,
    "lng": -64.36636705689163
  },
  {
    "name": "Jardín de Infantes San Antonio de Padua",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "PASAJE RIO GALLEGOS 291, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10907343355923,
    "lng": -64.35668559434355
  },
  {
    "name": "Jardín de Infantes Estrellitas Del Sur",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "HIPOLITO IRIGOYEN 2851, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Industrial",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14775643384654,
    "lng": -64.35372777919758
  },
  {
    "name": "Jardín de Infantes Las Ardillitas Traviesas",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "DINKELDEIN 3127, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.147447302956564,
    "lng": -64.37326110636612
  },
  {
    "name": "Jardín de Infantes La Ranita Traviesa",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "REMEDIOS DE ESCALADA 586, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Ingeniero Manuel Pizarro",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.144989355462606,
    "lng": -64.36356325367498
  },
  {
    "name": "Jardín de Infantes Rinconcito Tibio",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "SUCRE 453, RIO CUARTO, CORDOBA",
    "sector": "C (Centro)",
    "barrio": "Fénix",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14068810159306,
    "lng": -64.34576055234547
  },
  {
    "name": "Sala Cuna El Payaso Pinton",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "CARACAS 1400, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Once de Noviembre",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14731504092479,
    "lng": -64.34148727147517
  },
  {
    "name": "Sala Cuna La Tortuga Uga",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "ALMIRANTE BROWN 1695, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Mayer",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14993627013366,
    "lng": -64.34623901294074
  },
  {
    "name": "Jardín de Infantes Fundacion Dignamente",
    "nameSubtitle": "",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "MATIAS NOLASCO 69, RIO CUARTO, CORDOBA",
    "sector": "A (Alberdi)",
    "barrio": "Mayer",
    "phone": "3584768410 (Int. 310)",
    "whatsapp": "3584114553",
    "email": "programajardinesmaternales@gmail.com",
    "instagram": "educacion.rc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.151270239479196,
    "lng": -64.34769017876263
  },
  {
    "name": "Universidad Nacional de Río Cuarto",
    "nameSubtitle": "Campus Universitario",
    "categories": [
      "educacion"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Nacional",
    "address": "Ruta Nac. 36 Km. 601, X5804BYA Río Cuarto, Córdoba",
    "sector": "Este",
    "barrio": "Campus Universitario",
    "phone": "0358 467-6200",
    "whatsapp": "",
    "email": "comunicacion@rec.unrc.edu.ar",
    "instagram": "@unrc_oficial",
    "attentionDays": "Lunes a viernes",
    "openTime": "07:00",
    "closeTime": "22:00",
    "services": "Educación Superior, Investigación Científica, Extensión Universitaria, Biblioteca Central Juan Filloy, Comedor Universitario, Residencia Estudiantil",
    "programs": "Carreras de Grado y Posgrado, Becas de Estudio, Deportes UNRC, Universidad Barrial, Vocaciones Científicas",
    "size": "165000",
    "lat": -33.10981091246656,
    "lng": -64.30187928234913
  },
  {
    "name": "Centro 11",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Lavalle 390, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Lunes, Martes, Miércoles, Jueves, Viernes",
    "openTime": "7:00:00 a.m.",
    "closeTime": "10:00:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1216522078643,
    "lng": -64.34153958996161
  },
  {
    "name": "Polideportivo Municipal 1 (Camping Municipal)",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.110518891485206,
    "lng": -64.34768446575222
  },
  {
    "name": "Polideportivo Municipal 2",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mariano López Cobo 100-598, Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Lunes, Martes, Jueves, Miércoles, Viernes, Sábado",
    "openTime": "4:00:00 a.m.",
    "closeTime": "11:30:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11323681407802,
    "lng": -64.34730775215074
  },
  {
    "name": "Polideportivo Social San Eduardo",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Remedios de Escalada 1213, X5806DAI Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14199193647448,
    "lng": -64.37257123906988
  },
  {
    "name": "Polideportivo Social Alberdi",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "José Severo Malavia 853, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14259093657669,
    "lng": -64.32808300051198
  },
  {
    "name": "Polideportivo Social Jardín Norte",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Araucanos, Vuelta de Obligado &, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09040489623073,
    "lng": -64.33602301661773
  },
  {
    "name": "Polideportivo Social Paraíso",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11499162536274,
    "lng": -64.31587966995542
  },
  {
    "name": "Polideportivo Social Fénix",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Ipe & Pje. Azopardo X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14684022026967,
    "lng": -64.3439368085411
  },
  {
    "name": "Skatepark Nazareno Castro",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.119487172788595,
    "lng": -64.3375592746192
  },
  {
    "name": "Velódromo Municipal",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mariano López Cobo 100, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11392276882847,
    "lng": -64.34899675255919
  },
  {
    "name": "Autódromo Parque Ciudad de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "deporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.17797141005145,
    "lng": -64.3658494554491
  },
  {
    "name": "Parque Ecológico Urbano",
    "nameSubtitle": "",
    "categories": [
      "ambiente"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "RN A005 5800 entre Km 6 y 7, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Sábado, Domingo",
    "openTime": "3:00:00 p.m.",
    "closeTime": "7:00:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.106584391085114,
    "lng": -64.37792047791089
  },
  {
    "name": "Centro Cultural del Andino",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Bv. Gral. Roca 1001-1049, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Martes, Miércoles, Jueves, Viernes",
    "openTime": "8:00:00 a.m.",
    "closeTime": "6:00:00 p.m.",
    "services": "Museo del Riel",
    "programs": "Escuela Municipal de Arte",
    "size": "",
    "lat": -33.13058962586618,
    "lng": -64.33935346588883
  },
  {
    "name": "Teatro Municipal",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "BBH, Constitución 945, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Martes, Miércoles, Jueves, Viernes",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.125533113634205,
    "lng": -64.35012763865429
  },
  {
    "name": "Centro Cultural Viejo Mercado",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gral. Paz 1100, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Lunes, Martes, Miércoles, Jueves, Viernes",
    "openTime": "7:00:00 a.m.",
    "closeTime": "1:00:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12835709729185,
    "lng": -64.34901675139795
  },
  {
    "name": "Centro Cultural Trapalanda",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colón 149, Centro, X5800DKC Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Lunes, Martes, Miércoles, Jueves, Viernes",
    "openTime": "7:30:00 a.m.",
    "closeTime": "1:30:00 p.m.",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12482437314366,
    "lng": -64.35029254578328
  },
  {
    "name": "Anfiteatro Municipal",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Paul Groussac 201, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1058582692624,
    "lng": -64.3340094611267
  },
  {
    "name": "Museo Histórico Regional",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Fotheringham 178, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12094108944016,
    "lng": -64.34953408996168
  },
  {
    "name": "Tintorería Japonesa",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Constitución 947, Centro, X5800BBH Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.125448489749566,
    "lng": -64.35028247646844
  },
  {
    "name": "Museo del Riel",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Bv. Gral. Roca 1001-1049, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13058962586618,
    "lng": -64.33935346588883
  },
  {
    "name": "Biblioteca Vagón Infantil",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13182650614459,
    "lng": -64.34041177461859
  },
  {
    "name": "Museo Municipal Héroes de Malvinas",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "CLC, Luis Pasteur 233, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12850114659362,
    "lng": -64.3373407899613
  },
  {
    "name": "Museo Casa de la Poesía Betty Medina Cabral",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ituzaingó & Echeverría, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12746511111442,
    "lng": -64.35925460033557
  },
  {
    "name": "Centro Cultural Galpón Blanco",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Blvd. Ameghino 1241, X5800AZE Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13195867152052,
    "lng": -64.34091771166632
  },
  {
    "name": "Archivo Histórico Municipal",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Bv. Gral. Roca 1001-1049, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13058962586618,
    "lng": -64.33935346588883
  },
  {
    "name": "Centro Cultural Frankin Arregui Cano",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. de la Concepción 650, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12312807816235,
    "lng": -64.34675726365937
  },
  {
    "name": "Casa de la Memoria",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5800AZE Bv Ameghino, Pringles y, X5800AZE Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "03584671263 (Int. 447)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.131853652884686,
    "lng": -64.34064080374267
  },
  {
    "name": "Expalacio de Justicia",
    "nameSubtitle": "",
    "categories": [
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Alvear 635, Centro, X5800BCM Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12212853413243,
    "lng": -64.35001401534231
  },
  {
    "name": "Asociación Vecinal Barrio Fenix",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "San Lorenzo 2251, X5802EMG Córdoba",
    "sector": "C (Centro)",
    "barrio": "Fénix",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14085348870139,
    "lng": -64.34657141235242
  },
  {
    "name": "Asociación Vecinal Barrio Golf",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gdor. Guzmán 1950, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11603456537211,
    "lng": -64.3722059322906
  },
  {
    "name": "Asociación Vecinal Barrio Jardin Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Alacalufes 2400, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.08911304062564,
    "lng": -64.32996454578483
  },
  {
    "name": "Asociación Vecinal Barrio Las Quintas El Bañado",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "El Bañado",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.08912343924498,
    "lng": -64.3785511079791
  },
  {
    "name": "Asociación Vecinal Barrio Parque Bimaco",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Carlos Gardel 1124, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Parque Bimaco",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.136555021572526,
    "lng": -64.36913730345402
  },
  {
    "name": "Asociación Vecinal Casasnovas",
    "nameSubtitle": "",
    "categories": [
      "vecinal",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ing. Dinkeldein 3127, X5806CVK Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14733179839587,
    "lng": -64.37309227646742
  },
  {
    "name": "Asociación Vecinal Comarca Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "El Salvador 690, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Valacco",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10163770957571,
    "lng": -64.31740098996245
  },
  {
    "name": "Asociación Vecinal General Paz",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cjal. Eizmendi 48, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "General Paz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13673969382732,
    "lng": -64.35129016112529
  },
  {
    "name": "Asociación Vecinal Indio Felipe Rosas",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Mariano Boedo 2434, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Indio Felipe Rosas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.139823267448264,
    "lng": -64.36395594948162
  },
  {
    "name": "Asociación Vecinal Industrial",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Hipólito Yrigoyen 2851, X5802DZG Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Industrial",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14769202821069,
    "lng": -64.35346409447006
  },
  {
    "name": "Asociación Vecinal Ing. Manuel Pizarro",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Remedios de Escalada 586, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ingeniero Manuel Pizarro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14491230936965,
    "lng": -64.3635293187963
  },
  {
    "name": "Asociación Vecinal José y Mariano Cabral",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Castellano 740, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "José Antonio y José Mario Cabral",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.093477299231914,
    "lng": -64.33976088202863
  },
  {
    "name": "Asociación Vecinal La Agustina",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Brasil 760, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego; Servicio de Higiene Urbana en Espacios Públicos",
    "programs": "",
    "size": "",
    "lat": -33.114169702536635,
    "lng": -64.32967976112636
  },
  {
    "name": "Asociación Vecinal Las Quintas",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. Río Negro 1894, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10044235799655,
    "lng": -64.36594811879822
  },
  {
    "name": "Asociación Vecinal Leandro N. Alem",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Catamarca 465, X5808BME Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alem",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego; Servicio de Higiene Urbana en Espacios Públicos",
    "programs": "",
    "size": "",
    "lat": -33.142354255508074,
    "lng": -64.33789856112507
  },
  {
    "name": "Asociación Vecinal Lomitas De Oro",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leopoldo Lugones 1608, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Lomitas de Oro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego; Servicio de Salas Médicas",
    "programs": "",
    "size": "",
    "lat": -33.114651315021426,
    "lng": -64.36621149380132
  },
  {
    "name": "Asociación Vecinal Nueva Argentina",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Vicente López y Planes 1720, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13851633336899,
    "lng": -64.31588503581702
  },
  {
    "name": "Asociación Vecinal Residencial Castelli",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Lucia Placci de Zorzin 2739, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Residencial Castelli 1",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.141807304200505,
    "lng": -64.37470641879639
  },
  {
    "name": "Asociación Vecinal Residencial Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Residencial Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.09876737249285,
    "lng": -64.32301348099033
  },
  {
    "name": "Asociación Vecinal Roque Saenz Peña",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sadi Carnot 1518, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12692538876862,
    "lng": -64.36886966112569
  },
  {
    "name": "Asociación Vecinal San Pablo",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Villavicencio 998, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Pablo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11932031544195,
    "lng": -64.38158597646863
  },
  {
    "name": "Asociación Vecinal Villa Dalcar",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Guardias Nacionales 2229, X5806 DXA, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Villa Dalcar",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego; Servicio de Higiene Urbana en Espacios Públicos",
    "programs": "",
    "size": "",
    "lat": -33.10494075432506,
    "lng": -64.37307046112657
  },
  {
    "name": "Asociación Vecinal Once de Noviembre",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Caracas 1400, X5800 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Once de Noviembre",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14717479527065,
    "lng": -64.34149401724532
  },
  {
    "name": "Asociación Vecinal Barrio Paraiso",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Angela Martínez 1170, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Paraíso",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11371145140017,
    "lng": -64.31822659447934
  },
  {
    "name": "Asociación Vecinal Alberdi Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Luis Pasteur 601, X5808AFG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.130232472830116,
    "lng": -64.33179373257845
  },
  {
    "name": "Asociación Vecinal Santa Rosa",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Las Heras 441, X5800ATG Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.12315289805186,
    "lng": -64.33827730981935
  },
  {
    "name": "Asociación Vecinal Centro Pueblo Alberdi",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Belisario Roldán 482, X5800 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13603539238588,
    "lng": -64.3354953169472
  },
  {
    "name": "Asociación Vecinal Santa Teodora",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Int. Dr. Jaime Gil 230, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11846684511942,
    "lng": -64.34441876749177
  },
  {
    "name": "Asociación Vecinal Barrios Unidos",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Juan Díaz de Solís 1161, X5808EMW Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14657074802829,
    "lng": -64.32866426112474
  },
  {
    "name": "Asociación Vecinal San Eduardo",
    "nameSubtitle": "",
    "categories": [
      "vecinal",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Luis Reinaudi 2819, X5806 Río Ceballos, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Eduardo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14317128893788,
    "lng": -64.37235727912874
  },
  {
    "name": "Asociación Vecinal Alto Privado Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal",
      "cultura"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Periodistas Riocuartenses 1535, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Alto Privado Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09287716947605,
    "lng": -64.35511910345595
  },
  {
    "name": "Asociación Vecinal San Antonio De Padua",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Río Gallegos 325, X5806HIC Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10832883569815,
    "lng": -64.3566223764691
  },
  {
    "name": "Asociación Vecinal Tiro Federal",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Maipú 2098, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Tiro Federal",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.134979374374325,
    "lng": -64.36437470530363
  },
  {
    "name": "Asociación Vecinal Villa Golf",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. 1, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Villa Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.113796506287954,
    "lng": -64.38647320982177
  },
  {
    "name": "Asociación Vecinal Pueblo Nuevo",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Córdoba, Banda Norte, X5804FWI Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Pueblo Nuevo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.097375229585154,
    "lng": -64.3305096604766
  },
  {
    "name": "Asociación Vecinal Barrio Jardin",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Jujuy & Mexico, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10318900906813,
    "lng": -64.33194476169557
  },
  {
    "name": "Asociación Vecinal Barrio Las Ferias",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Los Jagueles 3419, X5802EEC Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.15470218421509,
    "lng": -64.35406124763148
  },
  {
    "name": "Asociación Vecinal Aero Village",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "RMP7+7G, Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Aero Village",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.16509826204959,
    "lng": -64.3361313664901
  },
  {
    "name": "Asociación Vecinal Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Marcelo T. de Alvear 833, X5804 FZI, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.104792694447625,
    "lng": -64.3362140705694
  },
  {
    "name": "Asociación Vecinal Barrio Parque Alihuen",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pasaje Alfredo Terzaga 874 Local 1, X5804FDT Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Parque Alihuen",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09377253857341,
    "lng": -64.34359600278952
  },
  {
    "name": "Asociación Vecinal Excuarteles",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Rafael Obligado 246, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Excuarteles",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13662532560825,
    "lng": -64.33975459632254
  },
  {
    "name": "Asociación Vecinal Güemes",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Aníbal Ponce 168, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1339493566282,
    "lng": -64.32658920345419
  },
  {
    "name": "Asociación Vecinal Intendente Mójica",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Moreno 1372, X5806 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Intendente Mójica",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12250108130631,
    "lng": -64.36497020345463
  },
  {
    "name": "Asociación Vecinal Las Delicias",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. Reforma Universitaria 504, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11866890013107,
    "lng": -64.32552981879732
  },
  {
    "name": "Asociación Vecinal Carlos Mayer",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Juan de Dios López & Almirante Brown, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Mayer",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15002925303424,
    "lng": -64.34633459446927
  },
  {
    "name": "Asociación Vecinal Jose De Calasanz",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pedro Zanni 750, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11190264300792,
    "lng": -64.35307227461944
  },
  {
    "name": "Asociación Vecinal San Martin",
    "nameSubtitle": "",
    "categories": [
      "vecinal",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Adán Quiroga 740, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09910605594745,
    "lng": -64.34764431694882
  },
  {
    "name": "Asociación Vecinal Buena Vista",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "De Las Postas 1011, X5800 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Antonio de Padua",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1145065933195,
    "lng": -64.35627963229068
  },
  {
    "name": "Asociación Vecinal Barrio Peirano",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Yapeyú 619, X5808EFM Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13897671711953,
    "lng": -64.3296734169471
  },
  {
    "name": "Asociación Vecinal Quintitas Golf",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "De las Postas & Islas Georgias, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Quintitas Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10757366619901,
    "lng": -64.38421739448094
  },
  {
    "name": "Asociación Vecinal Pueyrredón",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "C (Centro)",
    "barrio": "Juan Martín de Pueyrredón",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Asociación Vecinal Barrio Soles Del Oeste",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "C (Centro)",
    "barrio": "Soles del Oeste",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Comisión de Vecinos Cielos Del Oeste",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "C (Centro)",
    "barrio": "Cielos del Oeste",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Asociación Vecinal Reforma Universitaria",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "B (Banda Norte)",
    "barrio": "Reforma Universitaria",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Asociación Vecinal Ciudad Nueva",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "C (Centro)",
    "barrio": "Ciudad Nueva",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Círculo Vecinal Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "vecinal"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sobremonte 549, X5800 AAK, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "3584671360",
    "whatsapp": "",
    "email": "",
    "instagram": "circulovecinalriocuarto",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Servicio de Riego",
    "programs": "",
    "size": "",
    "lat": -33.121853118974826,
    "lng": -64.34785160000001
  },
  {
    "name": "Asociación Civil Centro Corazón",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "San Luis 350, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1123959846399,
    "lng": -64.3375150034551
  },
  {
    "name": "62 Viviendas",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ecuador 823, X5804BNQ Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10748842691593,
    "lng": -64.32102682331669
  },
  {
    "name": "64 Viviendas/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Santiago Coronel 2254, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09074077841491,
    "lng": -64.34351700556779
  },
  {
    "name": "Abrazo de Corazón",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Omahuacas 955, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09031524378947,
    "lng": -64.33057788099273
  },
  {
    "name": "Tierra, Techo y Trabajo/Arveja Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sanavirones 2340, X5804EHC Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.08894569470958,
    "lng": -64.33941556749987
  },
  {
    "name": "Asilo Hogar San José",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mexico 50, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.102515898754,
    "lng": -64.33326077646934
  },
  {
    "name": "Bendiciones de Dios",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Laguna Blanca 353, X5804BRE Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.120154088555964,
    "lng": -64.32884570345477
  },
  {
    "name": "Centro Comunitario El Niño",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ruben Dario 466, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12007635290763,
    "lng": -64.32428476268308
  },
  {
    "name": "Centro Comunitario Moseñor Oscar Romero",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colombia 1560, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12532023673767,
    "lng": -64.32248964578326
  },
  {
    "name": "Centro Comunitario Social y Copa de Leche Mis Manos Solidarias",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Centro Integrador Municipal Padre Mugica",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Vuelta de Obligado 881, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Salón de Uso Múltiple (SUM), Cancha de Césped Sintético",
    "programs": "",
    "size": "",
    "lat": -33.09103948624197,
    "lng": -64.34214258311118
  },
  {
    "name": "Comedor Deollinda",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cochancharava 323, X5804AAG Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11427036075399,
    "lng": -64.33934990462217
  },
  {
    "name": "Tierra, Techo y Trabajo/El Galponcito",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Tehuelches 2321, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.08903530739972,
    "lng": -64.3383596881136
  },
  {
    "name": "Tierra, Techo y Trabajo/Escuelita de Fútbol",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "María Eva Duarte de Perón 889, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.088868907042546,
    "lng": -64.34229665927789
  },
  {
    "name": "Escuela de Fútbol Tío Sevila",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "La Pampa 205, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1055944324927,
    "lng": -64.3302133576814
  },
  {
    "name": "El San Martín CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ruy Díaz de Guzmán 430, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10066590768781,
    "lng": -64.3511750457843
  },
  {
    "name": "Frente de Liberadas",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Tehuelches 2273, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.089552530920656,
    "lng": -64.3384787629769
  },
  {
    "name": "Fútbol Callejeros",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ranqueles 550, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1039929634418,
    "lng": -64.34730043229106
  },
  {
    "name": "Hogar de Ancianos San Carlos de Borromeo",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mexico 250, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10424536546889,
    "lng": -64.33049331694853
  },
  {
    "name": "Hogar Ángeles Custodios",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Antártida Argentina 555, X5804DEK Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.102184698120766,
    "lng": -64.34381723044169
  },
  {
    "name": "Copa de Leche Irma Figueroa",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Achalay 1269, X5804HME Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.108649696889465,
    "lng": -64.32066917461958
  },
  {
    "name": "Olla Popular La Casa Solidaria",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Quena 990, X5804ACE Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12063627459486,
    "lng": -64.33074104578338
  },
  {
    "name": "La Casita de Francisco/Parroquia San José Resucitado",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. los Alerces 219, X5804HNA Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11966673377747,
    "lng": -64.33145500982026
  },
  {
    "name": "La Campeona",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colombia 1117, X5804AFA Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12106542263808,
    "lng": -64.32737909447712
  },
  {
    "name": "Las Huellitas",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colombia 1475, X5804 AFG, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.124224618271334,
    "lng": -64.32341038283282
  },
  {
    "name": "Los Ángeles de la Guarda",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Avenida Argentina 488, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11556748119569,
    "lng": -64.33700163414001
  },
  {
    "name": "Los Pekes/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ruy Díaz de Guzmán 240, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1007925191381,
    "lng": -64.35168494763379
  },
  {
    "name": "Los Peques",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colombia 1660, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12625071723705,
    "lng": -64.32095508996133
  },
  {
    "name": "Los Pitufos CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Avenida Argentina 600, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11635898001543,
    "lng": -64.33537471694805
  },
  {
    "name": "Luz de Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Iguazú 186, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1210090472164,
    "lng": -64.32757947646861
  },
  {
    "name": "Luz en tu Camino",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sta. Fe 150, X5800 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11260316309262,
    "lng": -64.3401124187977
  },
  {
    "name": "María de la Nueva Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Trapalanda 1536, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Pueblo Nuevo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.0926361491953,
    "lng": -64.33513153565261
  },
  {
    "name": "Mercedes Gaetan",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Nicolás Falcone 1400, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12359204947052,
    "lng": -64.32215136112576
  },
  {
    "name": "Monasterio de la Visitación de Santa María de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. el Tropezon 2605, X5800 Río Cuarto, Córdoba",
    "sector": "D (Distrito Periurbano)",
    "barrio": "Las Higueras",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.085634300100075,
    "lng": -64.32110763044243
  },
  {
    "name": "Mis 6 Soles/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Nicolás Finola 1562, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12386853510439,
    "lng": -64.32047587646848
  },
  {
    "name": "Mis Sueños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Colombia 1196, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1216659819556,
    "lng": -64.32710933680578
  },
  {
    "name": "Nuevo Renacer",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Quena 1077, X5804IDC Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12095469035778,
    "lng": -64.32990358811219
  },
  {
    "name": "Pancita Llena, Corazón Contento",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Iguazú 260, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.121448694566936,
    "lng": -64.32817080797024
  },
  {
    "name": "Pancita Llena, Corazón Contento 2",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Puelches 2214, X5804DYA Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09024527617507,
    "lng": -64.33228734393529
  },
  {
    "name": "Parroquia San Pantaleon",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Neri Guerra 643, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Cabrales",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09340031404002,
    "lng": -64.33781388099182
  },
  {
    "name": "Renacer",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Florencio Sánchez 1204, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10789376096831,
    "lng": -64.32194377646917
  },
  {
    "name": "San Francisco de Asís",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Ranqueles 750, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.101980510241695,
    "lng": -64.34951920345566
  },
  {
    "name": "San Francisco Solano",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Mariquita Sánchez de Thompson 203, X5804GXC Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "La Agustina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11634224971489,
    "lng": -64.33379673229061
  },
  {
    "name": "El Poder de la Cruz",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cochancharava 305, X5804AAG Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Banda Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11411852011072,
    "lng": -64.33948523044121
  },
  {
    "name": "SEDRONAR",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Roberto Payró 1241, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Parque Alihuen",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09316481626379,
    "lng": -64.34162210345596
  },
  {
    "name": "Sol de Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. las Delicias 1201, X5804 Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Las Delicias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11949489057171,
    "lng": -64.32399952331342
  },
  {
    "name": "Un Sol de Esperannza CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Huarpes 2378, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Jardín Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.08843921721131,
    "lng": -64.33772971879867
  },
  {
    "name": "Vecinos Unidos",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Gral. José Garibaldi 830, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "San Martín",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09631690751053,
    "lng": -64.34533462516933
  },
  {
    "name": "CTA Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Lanín 1780, X5804 Río Cuarto, Córdoba",
    "sector": "B (Banda Norte)",
    "barrio": "Valacco",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10527001663207,
    "lng": -64.31259544578411
  },
  {
    "name": "Abuela Gladis",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Cap. Manuel Prado 1100, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14487617742705,
    "lng": -64.32854640796386
  },
  {
    "name": "Asociación Civil Proyecto Ángel",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leandro N. Alem 355, X5808DPG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.134255704984795,
    "lng": -64.33610100796679
  },
  {
    "name": "Pequeños Gigantes",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Serrano 302, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13839328490064,
    "lng": -64.31497435115513
  },
  {
    "name": "Capilla Virgen de Guadalupe",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Entre Ríos 1350, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.134629773694726,
    "lng": -64.32074084948177
  },
  {
    "name": "Capilla Virgen del Valle",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Güemes 1750, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13699542636538,
    "lng": -64.31458856748678
  },
  {
    "name": "Caritas Sonrientes",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Manuel Sarsfield 307, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13908354744055,
    "lng": -64.31249041879656
  },
  {
    "name": "Centro Comunitario Capilla Santa Rita",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leandro N. Alem 1825, X5808DQG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Once de Noviembre",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15289677996333,
    "lng": -64.34215656297403
  },
  {
    "name": "Centro Comunitario Hogar Abierto",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Adelia María 1000, X5808BQP Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alem",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14539611154722,
    "lng": -64.33015887646751
  },
  {
    "name": "Centro Comunitario y Copa de Leche Karina Vega",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Manuel Sarsfield 373, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13967488150227,
    "lng": -64.3126318053035
  },
  {
    "name": "Centro Cultural Santiago Maldonado",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Fray Antonio Cardarelli 270, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13660712557093,
    "lng": -64.31927804050068
  },
  {
    "name": "Centro Integrador Comunitario Obrero",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Adelia María 1182, X5808BQR Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Cancha de Césped Sintético",
    "programs": "",
    "size": "",
    "lat": -33.14605351100501,
    "lng": -64.32724240345374
  },
  {
    "name": "Centro Integrador Municipal La Casa del Sol",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Eduardo Bas 650, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12772998657441,
    "lng": -64.33069962331116
  },
  {
    "name": "Centro Integrador Municipal Pueblo Alberdi",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leandro N. Alem 839, X5808DPQ Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13995806586255,
    "lng": -64.33795197646772
  },
  {
    "name": "Comandante González",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Juan Díaz de Solís 156, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.134083704150484,
    "lng": -64.32510633228983
  },
  {
    "name": "Con un Granito de Arena",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cap. Félix Mestre 89, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.131590205164976,
    "lng": -64.32268043495925
  },
  {
    "name": "Olla Popular Copita Solidaria Móvil Adolfo Torres",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. Ignacio Pirovano 430, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14055616797239,
    "lng": -64.31208648282842
  },
  {
    "name": "Defender la Alegría",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gutiérrez 48, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1347351106087,
    "lng": -64.31557291879676
  },
  {
    "name": "El Sol de los Niños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Entre Ríos 1864, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.136218528858926,
    "lng": -64.31326240345406
  },
  {
    "name": "Escuela Evangélica Nueva Argentina",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Vicente López y Planes 1720, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.138428716278405,
    "lng": -64.31582603044015
  },
  {
    "name": "Ezequiel Robledo",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Vanina Fernández",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Uriarte 1427, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14725689562829,
    "lng": -64.32457428811107
  },
  {
    "name": "Fundación Escalando Peldaños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Luis Pasteur 726, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13100472842498,
    "lng": -64.32979740345426
  },
  {
    "name": "Instituto Quechalen/Anexo del Instituto La Sagrada Familia",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Aníbal Ponce 1262, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alem",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14751109874452,
    "lng": -64.3308022457823
  },
  {
    "name": "IPET N° 79 Ingeniero Renato De Marco",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leandro N. Alem 1735, X5808DQE Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Once de Noviembre",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15153021184237,
    "lng": -64.34156820345328
  },
  {
    "name": "Jardín de Infantes Juan Bautista Alberdi",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Tomás Anchorena 190, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13620433655125,
    "lng": -64.31774797646786
  },
  {
    "name": "La Martina",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Costanera 756, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10855951506947,
    "lng": -64.34911424578391
  },
  {
    "name": "La Poderosa",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Luis Pasteur 1061, X5808AFQ Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13175810013147,
    "lng": -64.32505510981687
  },
  {
    "name": "La Sonrisa Vale Más Que el Oro",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Serrano 343, X5808FBG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.138954112183704,
    "lng": -64.31480244578262
  },
  {
    "name": "Las Caritas Sucias",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Carlos Pellegrini 335, X5808FHG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12607939155705,
    "lng": -64.33290203413964
  },
  {
    "name": "Los Niños Primero/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Adelia María 1046, X5808BQP Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.145752927522615,
    "lng": -64.32961591879621
  },
  {
    "name": "Los Tatas/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sarratea 663, X5808EBM Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13919012856046,
    "lng": -64.33129558097933
  },
  {
    "name": "Los Ramoncitos",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Adelia María 1062, X5808BQP Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Barrios Unidos",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14576579708892,
    "lng": -64.32947553413874
  },
  {
    "name": "Luz, Esperanza y Alegría",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Sánchez de Loria 346, X5800 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13633050901676,
    "lng": -64.32831582515826
  },
  {
    "name": "Luz y Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gutiérrez 99, X5808EZC Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13564020302599,
    "lng": -64.31547723413927
  },
  {
    "name": "Mandinga Rojo",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Olegario Andrade 1960, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.140543618034044,
    "lng": -64.31259452064593
  },
  {
    "name": "Manos de Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gutiérrez 385, X5808EZG Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13912079870126,
    "lng": -64.31647834763214
  },
  {
    "name": "Merendero J y J",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sarratea 57, X5808EBA Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13190331500202,
    "lng": -64.32882328811175
  },
  {
    "name": "Mirta Pérez",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Belisario Roldán 1169, X5808DRW Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alem",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.144662159523875,
    "lng": -64.33788018996066
  },
  {
    "name": "Merendero Milagroso",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Chemeco 72, X5808FOB Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Mónica Benítez",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Mujeres Virtuosas",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Yapeyú 181, X5808EFC Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13390966213684,
    "lng": -64.32788646112542
  },
  {
    "name": "Nueva Generación",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Costanera 738, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.108626128406584,
    "lng": -64.34919076112654
  },
  {
    "name": "Parroquia Cristo Obrero",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Salta 1100, X1140 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.143439723144,
    "lng": -64.32738576748497
  },
  {
    "name": "Pasito a Pasito/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Montevideo 1780, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Once de Noviembre",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.152807609046924,
    "lng": -64.33940789180974
  },
  {
    "name": "Olla Popular Pueblo Alberdi",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Juan Díaz de Solís 310, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Güemes",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1359853199399,
    "lng": -64.32583370530361
  },
  {
    "name": "Puerta del Cielo",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Entre Ríos 1335, X5808AHW Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Alberdi Norte",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1344150048625,
    "lng": -64.32019810345416
  },
  {
    "name": "Rincón de Luz CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Entre Ríos 1927, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13606732437645,
    "lng": -64.31232276297477
  },
  {
    "name": "Rayito de Sol",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Paso 352, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.122530296778876,
    "lng": -64.33730762516201
  },
  {
    "name": "Rinconcito del Amor",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Tucumán 1641, X5808AEC Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.133075201983274,
    "lng": -64.31571873228987
  },
  {
    "name": "Rinconcito Iluminado",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Rafael Obligado 1869, X5808BAK Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1418022189553,
    "lng": -64.3148906098141
  },
  {
    "name": "Señales y Milagros de Jesús",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Sánchez de Loria 1063, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14426037727333,
    "lng": -64.3290863592755
  },
  {
    "name": "Stella Maris",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pedro Goyena 1757, X5808FRI Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14055329875165,
    "lng": -64.31625374578257
  },
  {
    "name": "Escuela Municipal de Capacitación en Oficios (EMCO)",
    "nameSubtitle": "",
    "categories": [
      "educacion",
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pedro Goyena 532, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Pueblo Alberdi",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Escuela de Carpintería (Adolescentes [12 a 17]); Escuela de Carpintería (Adultos [+18])",
    "programs": "",
    "size": "",
    "lat": -33.136489093321345,
    "lng": -64.33472679447313
  },
  {
    "name": "Todo por los Niños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Belisario Roldán 1834, X5808 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Once de Noviembre",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15303016879519,
    "lng": -64.34101344578211
  },
  {
    "name": "Marcela Villa",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Rivera Indarte 728, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Peirano",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14214535348605,
    "lng": -64.31942213680038
  },
  {
    "name": "Virgen del Rosario",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Alberdi CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Entre Ríos 1927, X5808 Río Cuarto, Córdoba",
    "sector": "A (Alberdi)",
    "barrio": "Nueva Argentina",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13607630843258,
    "lng": -64.31221547461838
  },
  {
    "name": "Asociación Civil Identidades para Personas con Discapacidades Múltiples (ACIPDM)",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Amor y Esperanza",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Laguna Leuvuco 3485, X5802EBA Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15540926404492,
    "lng": -64.35519295213909
  },
  {
    "name": "Arco Iris/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Lago Nahuel Huapi 1959, X5806 EQC, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10211494205782,
    "lng": -64.36768354382579
  },
  {
    "name": "Ayúdame a Ayudar",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "José Manuel Estrada 3637, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ciudad Nueva",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.154217465251286,
    "lng": -64.37373431694635
  },
  {
    "name": "Casa Lubetkin",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pedro Zanni 791, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11154372882179,
    "lng": -64.35391156112641
  },
  {
    "name": "Copita Los Pícaros",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Cancha de Fútbol Alto Verde",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Victor Guillet 949, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Pablo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11704438719664,
    "lng": -64.38288296576197
  },
  {
    "name": "Rayito de Sol",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sta. Rosa 958, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.144706310135234,
    "lng": -64.3694727457823
  },
  {
    "name": "Centro Comunitario Ilusiones",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Carlos Rodriguez 2093, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10392852669898,
    "lng": -64.35625377646937
  },
  {
    "name": "Centro Comunitario La Barriada CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sadi Carnot 1620, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12593401866474,
    "lng": -64.3696683521471
  },
  {
    "name": "Centro Educativo Remedios de Escalada de San Martín",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Zona Rural",
    "sector": "D (Distrito Periurbano)",
    "barrio": "San Ambrosio",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.19346930503136,
    "lng": -64.16872923493081
  },
  {
    "name": "Centro Integrador Municipal Calasanz",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Grande 799, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10872288916703,
    "lng": -64.3493728476334
  },
  {
    "name": "Centro Integrador Municipal Ciudad Nueva",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cnel. Videla 975, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ciudad Nueva",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15134983611668,
    "lng": -64.3726368629742
  },
  {
    "name": "Centro Integrador Municipal Exmataderos",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Matías Nolasco 50, X5808 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Mayer",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "Cancha de Césped Sintético",
    "programs": "",
    "size": "",
    "lat": -33.15130997622666,
    "lng": -64.34761638811075
  },
  {
    "name": "Centro Integrador Municipal Río Limay",
    "nameSubtitle": "",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Turbio 200, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Limay",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.111901355996444,
    "lng": -64.3632900944797
  },
  {
    "name": "Ciudad de los Niños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Amadeo Sabattini 4200, X5800 Río Cuarto, Córdoba",
    "sector": "D (Distrito Periurbano)",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.16359190969513,
    "lng": -64.35929457975811
  },
  {
    "name": "Colegio San Juan Bosco",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Zona Rural",
    "sector": "D (Distrito Periurbano)",
    "barrio": "San Ambrosio",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.23624669110243,
    "lng": -64.1819375518586
  },
  {
    "name": "Colegio Estatal Escuela Rural San Martín La Gilda",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Comedor de los Choferes de Remis Amanda",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Corrientes 1035, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.122932621723635,
    "lng": -64.33661624578333
  },
  {
    "name": "Comedor Hogar María Madre de Dios",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Tercero 807, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10578003972643,
    "lng": -64.35410789448143
  },
  {
    "name": "Comedor y Merendero Anny",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Copita de Leche Ana Lucía",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Carlos Rodriguez 1340, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10879864448018,
    "lng": -64.35454987646915
  },
  {
    "name": "Corazones Felices",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Virrey Vértiz 380, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ingeniero Manuel Pizarro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14678494876541,
    "lng": -64.36108180981282
  },
  {
    "name": "Corazones Alegres",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Costanera 73, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.115097335727114,
    "lng": -64.34415970160565
  },
  {
    "name": "Club Municipal",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Int. Dr. Jaime Gil 774, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Rosa",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12030857834652,
    "lng": -64.33901720982001
  },
  {
    "name": "CTA Sede",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "San Martín 374, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12212266568051,
    "lng": -64.3520556764685
  },
  {
    "name": "Damas Salesianas",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sarmiento 2680, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Fénix",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14616411311963,
    "lng": -64.35008390530308
  },
  {
    "name": "Divino Niño",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Baigorria 11, X5800CQA Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.121424394517234,
    "lng": -64.34752297913475
  },
  {
    "name": "El Sueño de los Niños",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "12 de Agosto 936, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ciudad Nueva",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15363071064821,
    "lng": -64.37287777461766
  },
  {
    "name": "Establecimiento Residencia Geriátrica Guadalupe San Expédito 1",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Bernardo de O'Higgins 2536, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Juan Martín de Pueyrredón",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14224020508664,
    "lng": -64.35880833043996
  },
  {
    "name": "Establecimiento Residencia Geriátrica Guadalupe San Expédito 2",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Bv. Gral. Roca 788, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "General Roca",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1288499335994,
    "lng": -64.34179999632458
  },
  {
    "name": "Estrellitas del Sur CTA",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Gral. Molina 1290, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14822165174615,
    "lng": -64.37264640530304
  },
  {
    "name": "Estrellita",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Carlos Rodriguez 2073, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10388358996324,
    "lng": -64.35624304763373
  },
  {
    "name": "Fundación Desafío",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cabrera 946, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12503038705968,
    "lng": -64.35229369632576
  },
  {
    "name": "Hogar Gauchito Gil",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Sebastián Vera 533, X5800DFM Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11938124384823,
    "lng": -64.35285587646872
  },
  {
    "name": "Iglesia Evangélica Niños Felices",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "José Biassi 927, X5806BNC Córdoba",
    "sector": "C (Centro)",
    "barrio": "Casanovas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14761461608934,
    "lng": -64.3703510746179
  },
  {
    "name": "IPEM N° 330",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Amadeo Sabattini 3800, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15614082364446,
    "lng": -64.35905834763136
  },
  {
    "name": "Merendero Cura Brochero",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Costanera 81, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11507936332039,
    "lng": -64.34424553229076
  },
  {
    "name": "La Costanera",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Carlos Rodriguez 2013, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10384764055811,
    "lng": -64.35622158996244
  },
  {
    "name": "La Familia",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Costanera 78, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Santa Teodora",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.115043418495915,
    "lng": -64.34423480345511
  },
  {
    "name": "La Morena",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Dr. Carlos Rodriguez 2047, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Quintas",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1039914380904,
    "lng": -64.35616794578425
  },
  {
    "name": "Los del Barrio/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Limay 1450, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Limay",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11312573189582,
    "lng": -64.36544103044122
  },
  {
    "name": "Los Pibes del Puente",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "25 de Mayo 11, X5800CPC Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.122104451091474,
    "lng": -64.34786517646859
  },
  {
    "name": "Niños Felices/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. José Balzano 2979, X5806BKG Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Eduardo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14367777308101,
    "lng": -64.37346589447115
  },
  {
    "name": "Mami Rita",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Marcos Lloveras 1998, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1288028102384,
    "lng": -64.3774591457831
  },
  {
    "name": "Manantial de Vida",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Cnel. Moldes 370, X5805 Río Cuarto, Córdoba",
    "sector": "D (Distrito Periurbano)",
    "barrio": "Las Higueras",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09583261540896,
    "lng": -64.28951284763399
  },
  {
    "name": "Mi Ilusión/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Alejandro Aguado 1194, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Eduardo",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14535092509805,
    "lng": -64.37311308097756
  },
  {
    "name": "Parroquia San Roque",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Fitz Roy 1155, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Buena Vista",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.114238470029015,
    "lng": -64.35837315215043
  },
  {
    "name": "Pequeño Cottolengo Don Orione de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Reverendo Padre Silvi 160, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10946989831524,
    "lng": -64.37896318811262
  },
  {
    "name": "Residencia Infanto Juvenil",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Santiago del Estero 358, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Buena Vista",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11858931786553,
    "lng": -64.35456909447798
  },
  {
    "name": "Siempre Sale el Sol/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "De las Postas 1526, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.108886155701846,
    "lng": -64.37877810797367
  },
  {
    "name": "Rinconcito de Luz/Libres del Sur",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Andrés Terzaga 905, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Ciudad Nueva",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.152796015082366,
    "lng": -64.37182868996031
  },
  {
    "name": "Ropero y Merendero Solidario",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Trabajo y Prevision 1790, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Roque Sáenz Peña",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12944049437991,
    "lng": -64.37284959447494
  },
  {
    "name": "Centro Comunitario Los Horneros",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Río Segundo 546, X5006GWD Rio Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10921766502318,
    "lng": -64.35018599325346
  },
  {
    "name": "Sagrada Familia",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "C. Sagrada Familia 3500, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15550460660421,
    "lng": -64.35802347461761
  },
  {
    "name": "Sol Naciente",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Pje. Hernandarias 3426, X5802 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.154896905795646,
    "lng": -64.35040605927503
  },
  {
    "name": "SURBAC",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Laguna Leuvuco 3600, Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Las Ferias",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15741196356928,
    "lng": -64.35579297646704
  },
  {
    "name": "Talleres Deportes Especiales",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Lavalle 390, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Centro",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12170779509678,
    "lng": -64.34148197913456
  },
  {
    "name": "Un Nuevo Amanecer",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "José Manuel Estrada Nte. 452, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10673068992391,
    "lng": -64.35652750345537
  },
  {
    "name": "José Ricardo Villarreal",
    "nameSubtitle": "",
    "categories": [
      "nutricion"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "11 de Noviembre 1238, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "San Antonio de Padua",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10562838157209,
    "lng": -64.35701303229106
  },
  {
    "name": "Cementerio de la Concepción",
    "nameSubtitle": "",
    "categories": [
      "cementerio"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Trejo y Sanabria 790, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "03584768415 (Int. 220)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11856767615036,
    "lng": -64.3726053
  },
  {
    "name": "Sala Velatoria Municipal",
    "nameSubtitle": "",
    "categories": [
      "cementerio"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Trejo y Sanabria 790, X5806 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "Golf",
    "phone": "03584768415 (Int. 765)",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11856767615036,
    "lng": -64.3726053
  },
  {
    "name": "Polo Científico Tecnológico",
    "nameSubtitle": "",
    "categories": [
      "ciencia_tecnologia"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Andrés Dadone 875, X5800 Río Cuarto, Córdoba",
    "sector": "C (Centro)",
    "barrio": "José de Calasanz",
    "phone": "03584768432 (Int. 418)",
    "whatsapp": "",
    "email": "pct.riocuarto@gmail.com",
    "instagram": "pct.riocuarto",
    "attentionDays": "Días Hábiles",
    "openTime": "8:00:00 a.m.",
    "closeTime": "1:00:00 p.m.",
    "services": "Servicio de Solicitud de Beneficio de Régimen de Promoción Industrial Local; Servicio de Asesoría para Solicitud de Beneficio de Régimen de Promoción Industrial Provincial; Servicio de Vinculación con el Cluster AgTech; Servicio de Vinculación con el Cluster Tecnológico; Servicio de Vinculación con el Polo Audiovisual de Córdoba; Servicio de Asesoría para Gestiones ante el Ministerio de Producción, Ciencia y Tecnología de la Provincia; Servicio de Vinculación con Organismos Nacionales Vinculados a la Industria y la Economía del Conocimiento",
    "programs": "Escuela de Negocios; Misión Comercial Inversa de Nutrición Animal: Conecta Río Cuarto; Mundo Franquicia; Río Cuarto Emprende; Tu Barrio Emprende; ADN Exportador; Cordobeses Globales",
    "size": "",
    "lat": -33.11399080813082,
    "lng": -64.352871
  },
  {
    "name": "Mercado de Abasto",
    "nameSubtitle": "",
    "categories": [
      "sociedades_estado"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5804EJM, Blvd. Obispo Leopoldo Buteler 1289, X5804EJM Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09293966613476,
    "lng": -64.35285723257992
  },
  {
    "name": "Portal del Andino",
    "nameSubtitle": "",
    "categories": [
      "sociedades_estado"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Blvd. Almafuerte 300, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.130769166305285,
    "lng": -64.33830835956493
  },
  {
    "name": "Desarrollo del Sur. S.E.",
    "nameSubtitle": "",
    "categories": [
      "sociedades_estado"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Baigorria 77, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12148824826434,
    "lng": -64.34704577675673
  },
  {
    "name": "Corralón Municipal",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15009766051893,
    "lng": -64.33970966736102
  },
  {
    "name": "Niñez, Adolescencia y Familia",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "AJA, Lamadrid 1363, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13125237625894,
    "lng": -64.34657670609106
  },
  {
    "name": "Centro de Inclusión Municipal",
    "nameSubtitle": "Refugio",
    "categories": [
      "centros_integradores"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Leandro N. Alem 839, X5808DPQ Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1399571398637,
    "lng": -64.3378703902552
  },
  {
    "name": "Sede Cooperativas",
    "nameSubtitle": "",
    "categories": [
      "cooperativas"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Vélez Sarsfield 234, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1249423457539,
    "lng": -64.34638865267193
  },
  {
    "name": "Oficina de Trabajo y Empleo",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Hipólito Yrigoyen 829, X5800AEQ Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.124822436798866,
    "lng": -64.34665425767115
  },
  {
    "name": "Jefatura Unidad Regional Departamental Rio Cuarto",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "X5800CNA, Belgrano 53, X5800CNA Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12310625107194,
    "lng": -64.34783691349325
  },
  {
    "name": "Base Comando de Acción Preventiva (CAP)",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "11 de Noviembre & Comisario Consigli Nte, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10366677835148,
    "lng": -64.36710305085947
  },
  {
    "name": "Comisaría Departamento Primera",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Hipólito Yrigoyen 2229, X5802DYG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13970661835655,
    "lng": -64.35111731723558
  },
  {
    "name": "Comisaría Departamento Segunda Banda Norte",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "República del Líbano 158, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10351456386674,
    "lng": -64.33821921908621
  },
  {
    "name": "Comisaría Departamento Alberdi",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Montevideo 349, X5808DTG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.134624437060985,
    "lng": -64.33304880374264
  },
  {
    "name": "Subcomisaría Abilene",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Diag. Cervantes 698, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11664893885897,
    "lng": -64.37540783442806
  },
  {
    "name": "Subcomisaría Bimaco",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Carlos Gardel 1129, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.136850310212644,
    "lng": -64.36880273257822
  },
  {
    "name": "Fuerza Policial Antinarcotráfico (FPA)",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Sobremonte 1376, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.130304468828406,
    "lng": -64.35062221349104
  },
  {
    "name": "Bomberos Voluntarios de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Centro, Lamadrid 945, X5800AIS Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.126036207746196,
    "lng": -64.34473212226142
  },
  {
    "name": "Bomberos Voluntarios de Río Cuarto (Departamento Externo)",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Lamadrid 973, X5800AIS Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1263596701464,
    "lng": -64.3450325296784
  },
  {
    "name": "Defensa Civil de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Cjal. Eizmendi 114, X5802 Río Cuarto, Córdob",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1368568607778,
    "lng": -64.35010321349105
  },
  {
    "name": "Tribunales Provinciales de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "seguridad"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "Balcarce 406, X5800AWC Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12368835253565,
    "lng": -64.33498587377164
  },
  {
    "name": "Centro de Jubilados Justicialistas",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Gral. Paz 337, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584819748",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.120189751080446,
    "lng": -64.34619327301719
  },
  {
    "name": "Centro de Jubilados 12 de Octubre",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Int. Dr. Jaime Gil 322, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584234051",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11868081443916,
    "lng": -64.34339867703166
  },
  {
    "name": "Centro de Jubilados Argentinos",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Buenos Aires 513, X5800 DJK, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584190779",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1231699100967,
    "lng": -64.35372641750558
  },
  {
    "name": "Centro de Jubilados Diputado Domínguez",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Isabel de Guevara, Sobremonte &, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584291399",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14183894866655,
    "lng": -64.35328327436386
  },
  {
    "name": "Centro de Jubilados Sagrada Familia (Municipales)",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Centro, Hipólito Yrigoyen 585, X5800AEK Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584644127",
    "whatsapp": "3586545140",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12264808256482,
    "lng": -64.34599446818525
  },
  {
    "name": "Centro de Jubilados San Cayetano",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Kowalk 77, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584800626",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13252635523003,
    "lng": -64.3503709237393
  },
  {
    "name": "Centro de Jubilados San Martín",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Buenos Aires & Pasaje Mercedario, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584186080",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11795898280063,
    "lng": -64.37611722028194
  },
  {
    "name": "Centro de Jubilados Alberdi",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Entre Ríos & Leandro N. Alem, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3585075317",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13096446667786,
    "lng": -64.33529618866898
  },
  {
    "name": "Centro de Jubilados La Agustina",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Brasil 764, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3585143618",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.114360234403925,
    "lng": -64.32969513285096
  },
  {
    "name": "Asociación de Jubilados y Pensionados Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Isabel la Católica 69, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3585607839",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10782246091714,
    "lng": -64.33895520401495
  },
  {
    "name": "Centro de Jubilados Santa Ríta",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Av. Marcelo T. de Alvear 1536, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584201942",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.0979209627679,
    "lng": -64.32809417517926
  },
  {
    "name": "Centro de Jubilados SADOP",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Av. Italia 1137, X5800BAA Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584816160",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.127776175592246,
    "lng": -64.35081253285016
  },
  {
    "name": "Centro de Jubilados ATE",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "San Martín 374, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3585488403",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12220353510562,
    "lng": -64.35206640586759
  },
  {
    "name": "Centro de Jubilados ATSA",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Mitre 913, X5800BGO Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3586023292",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12432408328894,
    "lng": -64.35246483285025
  },
  {
    "name": "Centro de Jubilados AGEC",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Bolívar 913, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3585093770",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12799212144425,
    "lng": -64.34258137517764
  },
  {
    "name": "Centro de Jubilados SITRACYT",
    "nameSubtitle": "",
    "categories": [
      "adultos_mayores"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Comunitario",
    "address": "Gral. Paz 547, X5800ACK Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "3584184366",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12209714944057,
    "lng": -64.34691387703141
  },
  {
    "name": "Asoc. Comunidad Cristiana Emanuel de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "X5804BIC, Mexico 197, X5804BIC Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.102511474034834,
    "lng": -64.33209161796046
  },
  {
    "name": "Asoc. Evangélica Asamblea de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Iguazú y Bvard. Circunvalación (E)",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3585162292",
    "email": "",
    "instagram": "riodediosoficial",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -34.64357082846267,
    "lng": -58.48621035260912
  },
  {
    "name": "Asoc. Sociedad Bíblica Argentina",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Capilla Cristo Obrero y María Desatadora de Nudos",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Salta 1140, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14328415744133,
    "lng": -64.32711566028654
  },
  {
    "name": "Iglesia Cristiana Abrigo del Altísimo",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Bv. Gral. Roca 914, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3585022821",
    "email": "abrigodel@hotmail.com.ar",
    "instagram": "abrigo_del_altisimo_inc_arg",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12982824109435,
    "lng": -64.34054104679589
  },
  {
    "name": "Iglesia Cuerpo de Cristo (REMAR ARG)",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Bv. Gral. Roca 883, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584343075",
    "email": "",
    "instagram": "remariocuarto",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.128956972396686,
    "lng": -64.34067726316032
  },
  {
    "name": "Iglesia Palabra de Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Belisario Roldán 1148, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584264228",
    "email": "",
    "instagram": "iglesia.palabra.devida",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14415648400471,
    "lng": -64.33827880033414
  },
  {
    "name": "Iglesia Misión Evangélica Yahveh Jireh",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Luis Pasteur & Boulevard Almafuerte, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584375250",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12920170935741,
    "lng": -64.33612755940665
  },
  {
    "name": "Iglesia Cristiana Jehová Jireh",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Sarratea 920, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.142534165804115,
    "lng": -64.3326411
  },
  {
    "name": "Iglesia de Dios de la Profecía",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Pueyrredón 2735, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14458235949676,
    "lng": -64.36090746214082
  },
  {
    "name": "Iglesia de los Hermanos de Río Cuarto Centro",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Blvad. Almafuerte & Güemes, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13188210824369,
    "lng": -64.33874415405764
  },
  {
    "name": "Iglesia Emanuel",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Buenos Aires 1044, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12145120605531,
    "lng": -64.35922176028721
  },
  {
    "name": "Iglesia Evangélica Cristiana Ministerio Tiempo de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Mansilla 40, X5800CCA Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3585061787",
    "email": "danielaguilera1979@gmail.com",
    "instagram": "tiempodedios.arg",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13373944063172,
    "lng": -64.35131567563226
  },
  {
    "name": "Iglesia Somos Llave",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "República de Siria 2196, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.091527825827775,
    "lng": -64.31388380415726
  },
  {
    "name": "Iglesia Evangélica Luterana Argentina",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Ayacucho 2333, X5802DKI Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13995444960251,
    "lng": -64.35601640261405
  },
  {
    "name": "Iglesia Evangélica Pentecostal La Buena Batalla",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Colombia 1118, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12123886222341,
    "lng": -64.32793307586316
  },
  {
    "name": "Iglesia Manantial de Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Rafael Obligado 408, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584227902",
    "email": "",
    "instagram": "manantialdevida.iglesia",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13701418683171,
    "lng": -64.33716854186527
  },
  {
    "name": "Iglesia Milagros de Jesús",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Avenida Argentina 550, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11587672074352,
    "lng": -64.3360538181915
  },
  {
    "name": "Iglesia Getsemaní",
    "nameSubtitle": "",
    "categories": [
      "confesionales",
      "deporte"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Trabajo y Prevision 888, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3585015600",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1203582649661,
    "lng": -64.36962651362775
  },
  {
    "name": "Iglesia Misión Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Hipólito Yrigoyen 739, X5800AEO Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584223279",
    "email": "fundacionmisionvidariocuarto@gmail.com",
    "instagram": "misionvida_riocuarto",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12384378258498,
    "lng": -64.34641090107809
  },
  {
    "name": "Iglesia Jesucristo Vence",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Francisco Zarco 950, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3585147320",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14906087893841,
    "lng": -64.37164944635845
  },
  {
    "name": "Congregación Cristiana Puerta del Cielo",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Entre Ríos 1335, X5808AHW Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13437906806878,
    "lng": -64.32023028935497
  },
  {
    "name": "Iglesia Río de Aguas Vivas",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Córdoba 1333, X5804 FWG, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.098786326733816,
    "lng": -64.33167822482272
  },
  {
    "name": "Iglesia Una Herencia Escogida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Uruguay 1056, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1110624950262,
    "lng": -64.31942036051979
  },
  {
    "name": "Iglesia Cristiana Río de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Blvd. Circunvalacion Este, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10675851275287,
    "lng": -64.31104611420098
  },
  {
    "name": "Cielos Abiertos",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Yapeyú 997, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.143665974644314,
    "lng": -64.33088191633952
  },
  {
    "name": "Círculo Católico de Obreros",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "San Martín 360, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1221722950283,
    "lng": -64.35173163168368
  },
  {
    "name": "Parroquia Ciudad de los Niños (Fundación San Martín de Porres)",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Av. Amadeo Sabattini 4030, Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.15940452636969,
    "lng": -64.35975151583541
  },
  {
    "name": "Congregación Cristiana",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "San Martín 644, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12141743491296,
    "lng": -64.35472714702729
  },
  {
    "name": "Iglesia Centro Cristiano Familiar",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Manuel Coronel 1351, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584025073",
    "email": "ccfiglesia@gmail.com",
    "instagram": "iglesiaccf_arg",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10613454422666,
    "lng": -64.35933921634077
  },
  {
    "name": "Iglesia La Ciudad Nueva de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Cnel. Videla 895, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.151708174773766,
    "lng": -64.37121629305649
  },
  {
    "name": "Curia de la Vice Provincia de San Franc. Solano",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Fray Donatti 279, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13838161350388,
    "lng": -64.34793404702661
  },
  {
    "name": "Eben Ezer",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Alvear 620, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.122097949449326,
    "lng": -64.35033651819138
  },
  {
    "name": "Iglesia Eli-Ezer",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Av. Pres. Perón Este 530, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13859166341835,
    "lng": -64.33565022417768
  },
  {
    "name": "Iglesia Jesús Dios Fuerte",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Río Limay 1865, X5806HMG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11088134524588,
    "lng": -64.36910322966003
  },
  {
    "name": "Ministerio Casa de Luz",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Carlos Pellegrini 335, X5808FHG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12597498530915,
    "lng": -64.33271764609383
  },
  {
    "name": "El Mensaje de Jesús",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Av. Gral. José Garibaldi 497, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.099513542233225,
    "lng": -64.34129501634094
  },
  {
    "name": "Iglesia Jesucristo Encuentro con Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "José Manuel Estrada Nte. 343, X5806DGG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.10795416122074,
    "lng": -64.35729411819167
  },
  {
    "name": "Iglesia \"La Gran Cosecha\"",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Bariloche 232, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584379228",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.120404530070104,
    "lng": -64.33092527136911
  },
  {
    "name": "Centro Cristiano Nueva Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Cnel. Olmedo 2221, X5802CQG Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "35856011610",
    "email": "unanuevatemporadafm@gmail.com",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1371321133855,
    "lng": -64.36178615293514
  },
  {
    "name": "Iglesia Casa de Paternidad",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Bv. Gral. Roca 558, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "mpo.riocuarto",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12688388966196,
    "lng": -64.34382274739464
  },
  {
    "name": "Iglesia Los Dos Olivos",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Iglesia Jesús el Camino de la Verdad y la Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Av. Pres. Perón Este 1777, X5808 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.142674306091834,
    "lng": -64.31651817216012
  },
  {
    "name": "Iglesia Monte Sinaí",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Río Grande 725, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.109055410906926,
    "lng": -64.34940723168414
  },
  {
    "name": "Iglesia Nueva Visión Centro Cristiano",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Sobremonte 925, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12563564143286,
    "lng": -64.34894578935541
  },
  {
    "name": "Iglesia Casa de oración",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Sadi Carnot 1900, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584111366",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.126177070409454,
    "lng": -64.37439889671683
  },
  {
    "name": "Iglesia Redil de Cristo",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Rivadavia 433, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.1259524763766,
    "lng": -64.34445037401174
  },
  {
    "name": "Iglesia Rey de Reyes",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Mansilla 459, X5800CCI Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13468145951782,
    "lng": -64.34708733546572
  },
  {
    "name": "Iglesia Vida en Cristo",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Cnel. Videla 1005, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.151036915706676,
    "lng": -64.3729485028468
  },
  {
    "name": "Iglesia Catedral Inmaculada Concepción (Catedral)",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Constitución 700, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12355898834056,
    "lng": -64.34959238143132
  },
  {
    "name": "Jesucristo Luz del Mundo (Ministerio Apostólico y Profético \"Cristo Vive\")",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Montevideo 827, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14063125120059,
    "lng": -64.33486472983192
  },
  {
    "name": "Milagros de Jesús",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Montevideo 827, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.14063125120059,
    "lng": -64.33486472983192
  },
  {
    "name": "Ministerio M.E.D.E.A.",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Iglesia Metodista Pentecostal Argentina",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "San Lorenzo 2698, X5802 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.146580775283766,
    "lng": -64.3485931035589
  },
  {
    "name": "Iglesia Cita con la Vida Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Mariquita Sánchez de Thompson 2196, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584188552",
    "email": "",
    "instagram": "citariocuarto",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.09711142611955,
    "lng": -64.31522030045295
  },
  {
    "name": "Iglesia Restauración y Vida",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Gaudard (N) 276",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3586010693",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": null,
    "lng": null
  },
  {
    "name": "Iglesia El Amor de Jesús",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Sobremonte 925, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "1156009387",
    "email": "",
    "instagram": "elamordejesus.tucasa",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12548860349047,
    "lng": -64.34888485612831
  },
  {
    "name": "Iglesia Camino de Libertad",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "San Martín 470, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584295422",
    "email": "",
    "instagram": "caminodelibertad_official",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12130482277886,
    "lng": -64.35274692778813
  },
  {
    "name": "Iglesia Gracia de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Pje. Mar Chiquita 477, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584223191",
    "email": "",
    "instagram": "graciadediosmc",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11138287572854,
    "lng": -64.35300447597204
  },
  {
    "name": "Iglesia Jesucristo Mi Rey y Señor",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Arturo M. Bas 2580, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "3584310508",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12112191742692,
    "lng": -64.38432239155469
  },
  {
    "name": "Movimiento Familiar Cristiano",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "María Olguin 383, X5800 BOG, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.118600985177125,
    "lng": -64.35538498935563
  },
  {
    "name": "Parroquia La Merced",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "599 X5808ANI, Vicente López y Planes 501, X5808ANI Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13392788078795,
    "lng": -64.3344598399073
  },
  {
    "name": "Parroquia San Cayetano",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Ing. Dinkeldein 2400, X5806 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13721235923463,
    "lng": -64.36989788935513
  },
  {
    "name": "Parroquia Santa Lucía",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Pje. Thames 75, X5808BVA Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.144016492064445,
    "lng": -64.34485866051895
  },
  {
    "name": "Redil de Cristo",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Mendoza 362, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11897461444892,
    "lng": -64.35248347216091
  },
  {
    "name": "Restaurando el Diseño de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Pje. Elias Moyano 945, X5808DEI Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.140961536741884,
    "lng": -64.34087813353428
  },
  {
    "name": "Río de Dios",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Av. Amadeo Sabattini 2821, X5800DOB Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.146470630891066,
    "lng": -64.3564109433241
  },
  {
    "name": "Sociedad Teosófica",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "AJA, Lamadrid 1389, X5800 Río Cuarto, Provincia de Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.13138622106388,
    "lng": -64.34660457401156
  },
  {
    "name": "Asociación Cristiana Emanuel",
    "nameSubtitle": "",
    "categories": [
      "confesionales"
    ],
    "isNonMunicipal": true,
    "regimen": "Privado / Confesional",
    "address": "Avenida Argentina 530, X5804 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.11587485124977,
    "lng": -64.33640823168376
  },
  {
    "name": "Centro Cívico Provincial de Río Cuarto",
    "nameSubtitle": "",
    "categories": [
      "gobierno"
    ],
    "isNonMunicipal": true,
    "regimen": "Público Provincial",
    "address": "C. Caseros 1020, X5800 Río Cuarto, Córdoba",
    "sector": "",
    "barrio": "",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "",
    "openTime": "",
    "closeTime": "",
    "services": "",
    "programs": "",
    "size": "",
    "lat": -33.12318517297954,
    "lng": -64.33381643061267
  },
  {
    "name": "Aeropuerto Río Cuarto - Las Higueras",
    "nameSubtitle": "Aeropuerto Metropolitano",
    "categories": [
      "nodos_transporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Nacional",
    "address": "Ruta Nac. 158 Km. 280, Las Higueras, Córdoba",
    "sector": "Este",
    "barrio": "Las Higueras",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Todos los días",
    "openTime": "",
    "closeTime": "",
    "services": "Vuelos comerciales y sanitarios, Operaciones ANAC, Estación meteorológica SMN",
    "programs": "",
    "size": "",
    "lat": -33.09553542985602,
    "lng": -64.27766536965149
  },
  {
    "name": "Terminal de Ómnibus de Río Cuarto",
    "nameSubtitle": "Bicentenario de la Patria",
    "categories": [
      "nodos_transporte"
    ],
    "isNonMunicipal": false,
    "regimen": "Público Municipal",
    "address": "Av. Gral. San Martín 1500 / Pedernera 100, Río Cuarto",
    "sector": "Centro",
    "barrio": "José de Calasanz",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "instagram": "",
    "attentionDays": "Todos los días",
    "openTime": "00:00",
    "closeTime": "24:00",
    "services": "Transporte de media y larga distancia, Encomiendas, Boleterías, Gastronomía, Informes turísticos",
    "programs": "",
    "size": "",
    "lat": -33.113245903549405,
    "lng": -64.35111629054477
  }
];

// Saca acentos y pasa a minúscula para poder comparar/mapear categorías con tolerancia.
function slugify(str){
  return (str || '').toString().trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

const CATEGORY_ALIASES = {
  'gobierno': 'gobierno',
  'salud': 'salud',
  'educacion': 'educacion',
  'nutricion': 'nutricion',
  'vecinal': 'vecinal',
  'cultura': 'cultura',
  'deporte': 'deporte',
  'ambiente': 'ambiente',
  'cementerio': 'cementerio',
  'cementerios': 'cementerio',
  'ciencia': 'ciencia_tecnologia',
  'tecnologia': 'ciencia_tecnologia',
  'ciencia y tecnologia': 'ciencia_tecnologia',
  'ciencia & tecnologia': 'ciencia_tecnologia',
  'ciencia y tecnologica': 'ciencia_tecnologia',
  'sociedades del estado': 'sociedades_estado',
  'sociedad del estado': 'sociedades_estado',
  'sociedades de estado': 'sociedades_estado',
  'sociedad estado': 'sociedades_estado',
  'cooperativas': 'cooperativas',
  'cooperativa': 'cooperativas',
  'nodos de transporte': 'nodos_transporte',
  'nodo de transporte': 'nodos_transporte',
  'nodos_transporte': 'nodos_transporte',
  'transporte': 'nodos_transporte',
  'transporte y movilidad': 'nodos_transporte',
  'nodo transporte': 'nodos_transporte',
  'nodos transporte': 'nodos_transporte',
  'aeropuerto': 'nodos_transporte',
  'terminal': 'nodos_transporte',
  'terminal de omnibus': 'nodos_transporte',
  'seguridad': 'seguridad',
  'seguridad y justicia': 'seguridad',
  'seguridad & justicia': 'seguridad',
  'justicia': 'seguridad',
  'policia': 'seguridad',
  'policial': 'seguridad',
  'seguridad publica': 'seguridad',
  'tribunales': 'seguridad',
  'tribunales provinciales': 'seguridad',
  'poder judicial': 'seguridad',
  'judicial': 'seguridad',
  'confesionales': 'confesionales',
  'confesional': 'confesionales',
  'instituciones confesionales': 'confesionales',
  'culto': 'confesionales',
  'cultos': 'confesionales',
  'religioso': 'confesionales',
  'religiosos': 'confesionales',
  'religiosa': 'confesionales',
  'religiosas': 'confesionales',
  'iglesia': 'confesionales',
  'iglesias': 'confesionales',
  'parroquia': 'confesionales',
  'parroquias': 'confesionales',
  'centros municipales de integracion social': 'centros_integradores',
  'centro municipal de integracion social': 'centros_integradores',
  'centros de integracion social municipales': 'centros_integradores',
  'centros de integracion social municipal': 'centros_integradores',
  'centros de integracion social': 'centros_integradores',
  'centros de itegracion social municipales': 'centros_integradores',
  'centros integradores': 'centros_integradores',
  'centro integrador': 'centros_integradores',
  'centros integradores y refugio': 'centros_integradores',
  'integracion': 'centros_integradores',
  'integracion social': 'centros_integradores',
  'integracion comunitaria': 'centros_integradores',
  'cim': 'centros_integradores',
  'cic': 'centros_integradores',
  'refugio': 'centros_integradores',
  'refugio municipal': 'centros_integradores',
  'tinkunako': 'centros_integradores',
  'centro de inclusion municipal': 'centros_integradores',
  'centros de inclusion municipal': 'centros_integradores',
  'inclusion municipal': 'centros_integradores',
  'adultos mayores': 'adultos_mayores',
  'adultos_mayores': 'adultos_mayores',
  'adulto mayor': 'adultos_mayores',
  'adultos': 'adultos_mayores',
  'jubilados': 'adultos_mayores',
  'jubilado': 'adultos_mayores',
  'pensionados': 'adultos_mayores',
  'tercera edad': 'adultos_mayores',
};

function normalizeCategory(slug){
  if(!slug) return null;
  if(CATEGORY_ALIASES[slug]) return CATEGORY_ALIASES[slug];
  if(CATEGORY_META[slug]) return slug;
  if(slug.includes('transporte') || slug.includes('aeropuerto') || slug.includes('terminal')) return 'nodos_transporte';
  if(slug.includes('integrador') || slug.includes('tinkunako') || (slug.includes('refugio') && !slug.includes('animal'))) return 'centros_integradores';
  if(slug.includes('confesion') || slug.includes('culto') || slug.includes('religio')) return 'confesionales';
  if((slug.includes('segurid') || slug.includes('polic') || slug.includes('justic') || slug.includes('tribunal') || slug.includes('bombero') || slug.includes('defensa civil')) && !slug.includes('cuentas')) return 'seguridad';
  if(slug.includes('adult') || slug.includes('jubila') || slug.includes('mayor') || slug.includes('pensionad')) return 'adultos_mayores';
  if(slug.includes('ciencia') || slug.includes('tecnol')) return 'ciencia_tecnologia';
  if(slug.includes('cementer')) return 'cementerio';
  if(slug.includes('sociedad')) return 'sociedades_estado';
  if(slug.includes('cooperativ')) return 'cooperativas';
  return null;
}

// Escapa caracteres especiales de HTML para prevenir inyección o fallos de renderizado.
function escapeHTML(str){
  return (str || '').toString().replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

// "Coordenadas" llega como texto libre, ej. "-33.12312807816235, -64.34675726365937".
// Se extraen los dos primeros números con signo/decimales en orden lat, lng.
function parseCoordenadas(raw){
  const nums = (raw || '').toString().match(/-?\d+(\.\d+)?/g);
  if(!nums || nums.length < 2) return { lat: NaN, lng: NaN };
  return { lat: parseFloat(nums[0]), lng: parseFloat(nums[1]) };
}

// Nombres a mostrar distintos de lo que dice la columna "Centro" en la hoja.
const NAME_OVERRIDES = {
  'Centro Asistencial de Adicciones': 'Centro de Día e Integración Social (CEDIS)',
  'Taller Escuela de Carpintería Municipal': 'Escuela Municipal de Capacitación en Oficios (EMCO)',
  'Palacio Mójica': { name: 'Gobierno de Río Cuarto', subtitle: 'Palacio Mójica' },
  'Taller Protegido Tobar García': 'Taller Protegido Carolina Tobar García',
  'Refugio Municipal Tinkunako': { name: 'Centro de Inclusión Municipal', subtitle: 'Refugio' },
  'Centro de Inclusión Municipal': { name: 'Centro de Inclusión Municipal', subtitle: 'Refugio' },
  'Centro de Reinserción Municipal': 'Centro de Reinserción Municipal (De caninos, felinos y equinos)',
  'Centro de Reinserción': 'Centro de Reinserción Municipal (De caninos, felinos y equinos)',
  'Universidad Nacional de Río Cuarto': {
    name: 'Universidad Nacional de Río Cuarto (UNRC)',
    subtitle: 'Campus Universitario',
    sector: 'Este',
    barrio: 'Campus Universitario',
    address: 'Ruta Nac. 36 Km. 601, X5804BYA Río Cuarto, Córdoba',
    regimen: 'Público Nacional',
    isNonMunicipal: true
  },
  'Aeropuerto Río Cuarto-Las Higueras': {
    name: 'Aeropuerto Río Cuarto - Las Higueras',
    subtitle: 'Aeropuerto Metropolitano',
    sector: 'Este',
    barrio: 'Las Higueras',
    address: 'Ruta Nac. 158 Km. 280, Las Higueras, Córdoba',
    regimen: 'Público Nacional',
    isNonMunicipal: false
  },
  'Terminal de Ómnibus de Río Cuarto': {
    name: 'Terminal de Ómnibus de Río Cuarto',
    subtitle: 'Bicentenario de la Patria',
    sector: 'Centro',
    barrio: 'José de Calasanz',
    address: 'Av. Gral. San Martín 1500 / Pedernera 100, Río Cuarto',
    regimen: 'Público Municipal',
    isNonMunicipal: false
  },
};

// Instituciones explícitamente excluidas del tablero
const EXCLUDED_INSTITUTIONS = [
  name => /espacio integrador cristo obrero/i.test(name),
];

// Reasigna categorías según correspondencia en el tablero.
const CATEGORY_OVERRIDES = [
  { match: name => /espacio integrador cristo obrero/i.test(name), categories: [] },
  { match: name => /palacio m[oó]jica|gobierno de r[ií]o cuarto/i.test(name), categories: ['gobierno'] },
  { match: name => /^centro integrador (municipal|comunitario)\b|refugio municipal|tinkunako|centro de inclusi[oó]n municipal|tobar garc[ií]a/i.test(name), categories: ['centros_integradores'] },
  { match: name => /terminal de [oó]mnibus|aeropuerto/i.test(name), categories: ['nodos_transporte'] },
  { match: name => /direcci[oó]n general de medioambiente/i.test(name), categories: ['ambiente'] },
  { match: name => /direcci[oó]n general de zoonosis|subsecretar[ií]a de tr[aá]nsito|promoci[oó]n social/i.test(name), categories: ['gobierno'] },
  { match: name => /ministerio mahanaim|sociedad b[ií]blica|los dos olivos|m\.e\.d\.e\.a|restauraci[oó]n y vida/i.test(name), categories: ['confesionales'] },
  { match: name => /universidad nacional|unrc\b/i.test(name), categories: ['educacion'] },
];

// Mapea encabezados de columnas por nombre para no depender de posiciones fijas
function buildColumnIndexMap(headerRow){
  const map = {};
  headerRow.forEach((colName, index) => {
    const slug = slugify(colName);
    if(slug.includes('centro') || slug.includes('nombre') || slug.includes('institucion') || slug.includes('espacio') || slug.includes('establecimiento')) map.name = index;
    else if(slug.includes('tipo') || slug.includes('categoria') || slug.includes('rubro')) map.type = index;
    else if(slug.includes('coordenada') || slug.includes('lat') || slug.includes('ubicacion')) map.coords = index;
    else if(slug.includes('domicilio') || slug.includes('direccion') || slug.includes('calle')) map.address = index;
    else if(slug.includes('sector') || slug.includes('zona')) map.sector = index;
    else if(slug.includes('barrio')) map.barrio = index;
    else if(slug.includes('telefono') || slug.includes('fijo')) map.phone = index;
    else if(slug.includes('whatsapp') || slug.includes('wa') || slug.includes('celular') || slug.includes('movil')) map.whatsapp = index;
    else if(slug.includes('correo') || slug.includes('email') || slug.includes('mail')) map.email = index;
    else if(slug.includes('instagram') || slug.includes('ig') || slug.includes('redes')) map.instagram = index;
    else if(slug.includes('dias')) map.attentionDays = index;
    else if(slug.includes('apertura') || slug.includes('inicio')) map.openTime = index;
    else if(slug.includes('cierre') || slug.includes('fin')) map.closeTime = index;
    else if(slug.includes('horario') && map.openTime == null) map.openTime = index;
    else if(slug.includes('servicio')) map.services = index;
    else if(slug.includes('programa')) map.programs = index;
    else if(slug.includes('tamano') || slug.includes('superficie') || slug.includes('m2') || slug.includes('metro')) map.size = index;
    else if(slug.includes('contacto') && map.phone == null) map.phone = index;
  });
  return map;
}

// Convierte filas crudas de la hoja (array de arrays) a objetos institución.
function rowsToInstitutions(rows){
  if(!rows || !rows.length) return [];

  let dataRows = rows;
  let colMap = null;

  // Verificar si la primera fila es un encabezado real
  const col0 = slugify(rows[0][0] || '');
  const col1 = slugify(rows[0][1] || '');
  const isHeaderRow = (
    col0.includes('centro') || col0.includes('nombre') || col0.includes('institucion') || col0.includes('espacio') || col0.includes('establecimiento') || col0.includes('edificio')
  ) && (
    col1.includes('tipo') || col1.includes('categoria') || col1.includes('rubro') || col1.includes('seccion')
  );

  if(isHeaderRow){
    colMap = buildColumnIndexMap(rows[0]);
    dataRows = rows.slice(1);
  }

  const rawInstitutions = dataRows
    .filter(r => r[0] && r[0].toString().trim())
    .filter(r => !EXCLUDED_INSTITUTIONS.some(fn => fn(r[0])))
    .map(r => {
      const getVal = (key, fallbackIdx) => {
        const idx = (colMap && colMap[key] != null) ? colMap[key] : fallbackIdx;
        return (r[idx] || '').trim();
      };

      const rawName = getVal('name', 0);
      const rawCategories = Array.from(new Set(
        getVal('type', 1).split(',')
          .map(slugify)
          .map(normalizeCategory)
          .filter(Boolean)
      ));
      const { lat, lng } = parseCoordenadas(getVal('coords', 2));
      const override = NAME_OVERRIDES[rawName];
      const isOverrideObj = override && typeof override === 'object';
      const finalName = isOverrideObj ? override.name : (override || rawName);
      const categoryOverride = CATEGORY_OVERRIDES.find(c => c.match(finalName) || c.match(rawName));
      const categories = categoryOverride ? categoryOverride.categories : rawCategories;

      let phone = getVal('phone', 6);
      let whatsapp = getVal('whatsapp', 7);
      let email = getVal('email', 8);
      let instagram = getVal('instagram', 9);
      let attentionDays = getVal('attentionDays', 10);
      let openTime = getVal('openTime', 11);
      let closeTime = getVal('closeTime', 12);
      let services = getVal('services', 13);
      let programs = getVal('programs', 14);
      let size = getVal('size', 15);

      const address = (getVal('address', 3) || (isOverrideObj && override.address ? override.address : '')).trim();
      const sector = (getVal('sector', 4) || (isOverrideObj && override.sector ? override.sector : '')).trim();
      const barrio = (getVal('barrio', 5) || (isOverrideObj && override.barrio ? override.barrio : '')).trim();

      // Si es el formato antiguo de 12 columnas (donde col 7 era Días de Atención)
      if(!colMap && r.length === 12){
        const col7Slug = slugify(r[7]);
        if(col7Slug.includes('lunes') || col7Slug.includes('dias') || col7Slug.includes('habil') || col7Slug.includes('viernes')){
          phone = getVal('contact', 6);
          whatsapp = ''; email = ''; instagram = '';
          attentionDays = getVal('attentionDays', 7);
          openTime = getVal('openTime', 8);
          closeTime = getVal('closeTime', 9);
          services = getVal('services', 10);
          programs = '';
          size = getVal('size', 11);
        }
      }

      const isCentroCivicoProvincial = /centro c[ií]vico provincial/i.test(rawName) || /centro c[ií]vico provincial/i.test(finalName);
      let isNonMunicipal = isCentroCivicoProvincial || categories.some(c => CATEGORY_META[c] && CATEGORY_META[c].isNonMunicipal);
      if(isOverrideObj && override.isNonMunicipal !== undefined) isNonMunicipal = override.isNonMunicipal;
      let regimen = 'Público Municipal';
      if(categories.includes('seguridad')) regimen = 'Público Provincial';
      else if(categories.includes('confesionales')) regimen = 'Privado / Confesional';
      else if(categories.includes('adultos_mayores')) regimen = 'Privado / Comunitario';
      else if(isCentroCivicoProvincial) regimen = 'Público Provincial';
      else if(isNonMunicipal) regimen = 'No Municipal';
      if(isOverrideObj && override.regimen) regimen = override.regimen;

      return {
        name: finalName,
        nameSubtitle: isOverrideObj && override.subtitle ? override.subtitle : '',
        categories,
        isNonMunicipal,
        regimen,
        address,
        sector,
        barrio,
        phone, whatsapp, email, instagram,
        attentionDays, openTime, closeTime, services, programs, size,
        lat, lng,
      };
    })
    .filter(item => item.categories.length > 0);

  // Deduplica registros idénticos combinando los datos completos
  const deduplicated = [];
  const seen = new Map();
  rawInstitutions.forEach(it => {
    const key = slugify(it.name) + '__' + slugify((it.address || '').split(',')[0]);
    if(seen.has(key)){
      const existing = seen.get(key);
      if(!existing.sector && it.sector) existing.sector = it.sector;
      if(!existing.barrio && it.barrio) existing.barrio = it.barrio;
      if(!existing.address && it.address) existing.address = it.address;
      if(!existing.phone && it.phone) existing.phone = it.phone;
      if(!existing.whatsapp && it.whatsapp) existing.whatsapp = it.whatsapp;
      if(!existing.email && it.email) existing.email = it.email;
      if(!existing.instagram && it.instagram) existing.instagram = it.instagram;
      if(!existing.attentionDays && it.attentionDays) existing.attentionDays = it.attentionDays;
      if(!existing.openTime && it.openTime) existing.openTime = it.openTime;
      if(!existing.closeTime && it.closeTime) existing.closeTime = it.closeTime;
      if(!existing.services && it.services) existing.services = it.services;
      if(!existing.programs && it.programs) existing.programs = it.programs;
      if(!existing.size && it.size) existing.size = it.size;
      if(!existing.regimen && it.regimen) existing.regimen = it.regimen;
      if(existing.isNonMunicipal == null && it.isNonMunicipal != null) existing.isNonMunicipal = it.isNonMunicipal;
      if((!Number.isFinite(existing.lat) || !Number.isFinite(existing.lng)) && Number.isFinite(it.lat) && Number.isFinite(it.lng)){
        existing.lat = it.lat; existing.lng = it.lng;
      }
    } else {
      seen.set(key, it);
      deduplicated.push(it);
    }
  });

  return deduplicated;
}

// Construye una fila de detalle (icono + etiqueta + valor)
function statRow(icon, label, value, isSvg){
  if(!value) return '';
  if(isSvg){
    return '<div class="stat-row"><span class="stat-svg-wrap">'+icon+'</span><span class="label">'+label+'</span><span class="val">'+value+'</span></div>';
  }
  return '<div class="stat-row"><span class="material-symbols-outlined">'+icon+'</span><span class="label">'+label+'</span><span class="val">'+value+'</span></div>';
}

const WHATSAPP_SVG = '<svg class="stat-icon-svg" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M13.6 2.4A7.9 7.9 0 0 0 8 0C3.6 0 .02 3.6.02 8c0 1.4.37 2.78 1.08 4L0 16l4.1-1.07A7.94 7.94 0 0 0 8 16c4.4 0 8-3.6 8-8 0-2.14-.83-4.14-2.4-5.6zM8 14.65c-1.19 0-2.35-.32-3.37-.93l-.24-.14-2.5.66.67-2.44-.16-.25A6.57 6.57 0 0 1 1.42 8c0-3.63 2.95-6.58 6.58-6.58 1.76 0 3.41.69 4.65 1.93a6.52 6.52 0 0 1 1.93 4.65c0 3.63-2.95 6.65-6.58 6.65zm3.6-4.93c-.2-.1-.17-.12-1.15-.6-.12-.06-.2-.09-.28.09-.08.18-.32.41-.39.49-.07.08-.14.1-.33 0-.2-.1-.83-.31-1.58-.98-.58-.52-.98-1.16-1.09-1.36-.11-.2 0-.3.09-.4.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.47-1.14-.65-1.56-.17-.4-.35-.35-.48-.35h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.59.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3-.25-.13-.25-.13-.25-.13z"/></svg>';

const INSTAGRAM_SVG = '<svg class="stat-icon-svg" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M8 1.44c2.14 0 2.39.01 3.23.05 2.26.1 3.28 1.14 3.38 3.38.04.84.05 1.09.05 3.23s-.01 2.39-.05 3.23c-.1 2.24-1.12 3.28-3.38 3.38-.84.04-1.09.05-3.23.05s-2.39-.01-3.23-.05c-2.26-.1-3.28-1.14-3.38-3.38-.04-.84-.05-1.09-.05-3.23s.01-2.39.05-3.23c.1-2.25 1.12-3.28 3.38-3.38.84-.04 1.09-.05 3.23-.05M8 0C5.82 0 5.55.01 4.7.05 1.58.19.19 1.58.05 4.7.01 5.55 0 5.82 0 8s.01 2.45.05 3.3c.14 3.12 1.53 4.51 4.65 4.65.85.04 1.12.05 3.3.05s2.45-.01 3.3-.05c3.12-.14 4.51-1.53 4.65-4.65.04-.85.05-1.12.05-3.3s-.01-2.45-.05-3.3c-.14-3.12-1.53-4.51-4.65-4.65C10.45.01 10.18 0 8 0zm0 3.89A4.11 4.11 0 1 0 12.11 8 4.11 4.11 0 0 0 8 3.89zm0 6.78A2.67 2.67 0 1 1 10.67 8 2.67 2.67 0 0 1 8 10.67zm5.24-7.06a.96.96 0 1 0-.96-.96.96.96 0 0 0 .96.96z"/></svg>';

// Genera formateo interactivo para WhatsApp
function formatWhatsAppLink(rawWa){
  if(!rawWa) return '';
  const digits = rawWa.replace(/\D/g, '');
  if(!digits) return rawWa;
  let num = digits;
  if(num.length === 10 && !num.startsWith('54')) num = '549' + num;
  else if(num.length === 11 && num.startsWith('0')) num = '549' + num.substring(1);
  return '<a href="https://wa.me/'+num+'" target="_blank" rel="noopener" class="detail-link wa-link">'+rawWa+'</a>';
}

// Genera formateo interactivo para Email
function formatEmailLink(rawEmail){
  if(!rawEmail) return '';
  const mail = rawEmail.trim();
  return '<a href="mailto:'+mail+'" class="detail-link mail-link">'+mail+'</a>';
}

// Genera formateo interactivo para Instagram
function formatInstagramLink(rawIg){
  if(!rawIg) return '';
  let handle = rawIg.trim();
  if(handle.startsWith('http')) {
    const parts = handle.split('/');
    handle = '@' + (parts.pop() || parts.pop() || 'instagram');
  } else if(!handle.startsWith('@')) {
    handle = '@' + handle;
  }
  const cleanUser = handle.replace(/^@/, '');
  return '<a href="https://instagram.com/'+cleanUser+'" target="_blank" rel="noopener" class="detail-link ig-link">'+handle+'</a>';
}

// Genera formateo para Teléfono fijo
function formatPhoneLink(rawPhone){
  if(!rawPhone) return '';
  const digits = rawPhone.replace(/\D/g, '');
  if(!digits) return rawPhone;
  return '<a href="tel:'+digits+'" class="detail-link phone-link">'+rawPhone+'</a>';
}

// Selecciona ícono representativo de Material Symbols para cada servicio según su nombre
function pickServiceIcon(name){
  const n = slugify(name);
  if(/odontolog|diente|dentist/i.test(n)) return 'dentistry';
  if(/puerperio|lactancia/i.test(n)) return 'baby_changing_station';
  if(/fetal|corazon|cardio|latido/i.test(n)) return 'monitor_heart';
  if(/ginecolog|obstetric|embaraz|matern|preparto|perinatal/i.test(n)) return 'pregnant_woman';
  if(/anticoncept/i.test(n)) return 'medication';
  if(/pediatr|infantil|nino|bebe/i.test(n)) return 'child_care';
  if(/farmac|remedio|medicamento|pastilla/i.test(n)) return 'medication';
  if(/bioquimic|laboratorio|analisis/i.test(n)) return 'biotech';
  if(/diagnostico|imagen|radiolog|x-ray|ecograf|mamograf/i.test(n)) return 'radiology';
  if(/psicolog|psicosocial|mental|cedis|adicci|psicoterapia|psiquiatr/i.test(n)) return 'psychology';
  if(/escucha|atencion al vecino/i.test(n)) return 'hearing';
  if(/kinesiolog|fisioter|rehabilit/i.test(n)) return 'physical_therapy';
  if(/enfermer|vacun|inyecc|curac/i.test(n)) return 'vaccines';
  if(/emergenc|24\s*hs|24\s*horas|guardia/i.test(n)) return 'emergency';
  if(/subsidio|fondo|pago|ayuda econ/i.test(n)) return 'payments';
  if(/genero|identidad|diversidad|inclusiv|accesib/i.test(n)) return 'diversity_2';
  if(/mantenimiento|efectores|reparac/i.test(n)) return 'handyman';
  if(/social|habilidades|trabajo social/i.test(n)) return 'groups';
  if(/alimenta|nutric|comedor|merienda|vianda|copa de leche|pancita|olla/i.test(n)) return 'restaurant';
  if(/clinica medica|medicina general|medico/i.test(n)) return 'stethoscope';
  if(/salud|integral|atencion primaria|salas medicas/i.test(n)) return 'medical_services';
  if(/pasaporte/i.test(n)) return 'flight';
  if(/licencia|conducir/i.test(n)) return 'directions_car';
  if(/copia|gestoria/i.test(n)) return 'file_copy';
  if(/tramite|reclamo|gestion|registro|document|rectificaci|dni|matrimonio|defuncion|nacimiento|divorcio|union/i.test(n)) return 'assignment';
  if(/taller|capacita|curso|formaci|escuela|ensenan|carpinter/i.test(n)) return 'school';
  if(/deporte|gimnas|pileta|cancha|futbol|actividad fisica|polideport|sum\b|salon de uso/i.test(n)) return 'sports_soccer';
  if(/bibliotec|libro|lectura/i.test(n)) return 'menu_book';
  if(/teatro|arte|muestras|espectacul|audiovisual/i.test(n)) return 'theater_comedy';
  if(/museo|riel/i.test(n)) return 'museum';
  if(/riego|agua/i.test(n)) return 'water_drop';
  if(/higiene|limpieza/i.test(n)) return 'cleaning_services';
  if(/industrial|industria|fabrica/i.test(n)) return 'factory';
  if(/agtech|agro/i.test(n)) return 'agriculture';
  if(/cluster|conocimiento|tecnolog/i.test(n)) return 'memory';
  if(/vinculacion|asesoria|convenio/i.test(n)) return 'handshake';
  if(/vivero|verde|arbol|huerta|ambiente|ecolog/i.test(n)) return 'park';
  return 'task_alt';
}

// Selecciona ícono representativo de Material Symbols para cada programa según su nombre
function pickProgramIcon(name){
  const n = slugify(name);
  if(/maternando|maternidad/i.test(n)) return 'pregnant_woman';
  if(/latidos|corazon|cardio/i.test(n)) return 'favorite';
  if(/ive\b|interrupcion voluntaria|anticonceptiv|salud sexual|mujer/i.test(n)) return 'female';
  if(/hiv|sifilis|hepatitis|testeo|test\b|analisis/i.test(n)) return 'biotech';
  if(/adiccion|consumo|psicosocial|mental/i.test(n)) return 'psychology_alt';
  if(/prevencion|promocion|campana|concientiz/i.test(n)) return 'campaign';
  if(/nutre|nutric|aliment/i.test(n)) return 'nutrition';
  if(/deporte|deportiv|movete/i.test(n)) return 'sports_score';
  if(/verde|eco|ambient|huerta/i.test(n)) return 'eco';
  if(/yoga|origami|arte|artistica/i.test(n)) return 'palette';
  if(/karaoke|musica|canto/i.test(n)) return 'mic';
  if(/alfabetiz|lectura/i.test(n)) return 'spellcheck';
  if(/oficio|emco|carpinter/i.test(n)) return 'handyman';
  if(/negocio|franquicia|comercial/i.test(n)) return 'business_center';
  if(/empleo|trabajo|emprend/i.test(n)) return 'work';
  if(/exportad|global|internacional|conecta/i.test(n)) return 'public';
  if(/primeros pasos|primeros anos|infancia|nino/i.test(n)) return 'child_friendly';
  if(/barrio|comunitari|vecin|muni en tu barrio/i.test(n)) return 'location_city';
  if(/cultur|show|teatro/i.test(n)) return 'theater_comedy';
  if(/salud|prevenci/i.test(n)) return 'health_and_safety';
  return 'auto_awesome';
}

// Genera una lista desplegable (dropdown accordion) para Servicios o Programas
function renderCollapsibleList(type, iconHeader, label, rawString){
  const items = (rawString || '')
    .split(/[,\n;\r\u2022\u25cf|]+|\s+\/\s+/)
    .map(s => s.replace(/^[-*\u2022\u25cf\s]+/, '').trim())
    .filter(Boolean);

  let titleText = '';
  let contentHTML = '';

  if(items.length > 0){
    titleText = label + ' (' + items.length + ')';
    contentHTML = items.map(item => {
      const icon = type === 'program' ? pickProgramIcon(item) : pickServiceIcon(item);
      return '<div class="accordion-item-chip">' +
        '<span class="material-symbols-outlined">'+icon+'</span>' +
        '<span>'+escapeHTML(item)+'</span>' +
      '</div>';
    }).join('');
  } else {
    titleText = label + ' (En desarrollo)';
    contentHTML = '<div class="accordion-item-chip chip-en-desarrollo">' +
      '<span class="material-symbols-outlined">construction</span>' +
      '<span>EN DESARROLLO</span>' +
    '</div>';
  }

  return '<details class="detail-accordion">' +
    '<summary class="accordion-header">' +
      '<span class="material-symbols-outlined header-icon">'+iconHeader+'</span>' +
      '<span class="accordion-title">'+titleText+'</span>' +
      '<span class="material-symbols-outlined accordion-arrow">expand_more</span>' +
    '</summary>' +
    '<div class="accordion-content">' + contentHTML + '</div>' +
  '</details>';
}

// ── Comprobación rigurosa de Gestión Municipal ──
function isMunicipalInstitution(item) {
  if (!item) return false;
  // Si está explícitamente marcado como No Municipal
  if (item.isNonMunicipal === true) return false;
  // Si su régimen no es municipal (ej. 'Público Provincial', 'Privado', 'Privado / Confesional', 'Privado / Comunitario', 'No Municipal')
  if (item.regimen && item.regimen !== 'Público Municipal' && !/municipal/i.test(item.regimen)) return false;
  
  const n = slugify(item.name || '');
  // Exclusiones explícitas de instituciones provinciales, nacionales o privadas si tuvieran categorías salud/educacion
  if (/hospital (san antonio de |regional |provincial )?padua/i.test(n) ||
      /centro c[ií]vico provincial/i.test(n) ||
      (/\b(ipem|ipet|ipea|cenma|cenpa|ceija|universidad|unrc|utn|colegio|instituto|escuela normal)\b/i.test(n) && !/municipal|matern|emco|carpinter/i.test(n))) {
    return false;
  }
  return true;
}

// ── Tipo de gestión de las instituciones educativas ──
// Se usa para el filtro "Tipo de gestión" de Educación en mapa.html.
// - municipal: régimen 'Público Municipal' (jardines, salas cuna, EMCO…)
// - publica:   régimen público no municipal ('Público Provincial', 'Público Nacional')
// - privada:   cualquier régimen privado ('Privado', 'Privado / Confesional', 'Privado / Comunitario')
const GESTION_EDUCATIVA_META = {
  municipal: { label: 'Municipal',                       icon: 'location_city' },
  publica:   { label: 'Pública (provincial / nacional)', icon: 'account_balance' },
  privada:   { label: 'Privada',                         icon: 'domain' }
};

function getGestionEducativa(item) {
  if (!item) return null;
  const reg = (item.regimen || '').toLowerCase();
  if (/privad/.test(reg)) return 'privada';
  if (/municipal/.test(reg) || (!reg && item.isNonMunicipal !== true)) return 'municipal';
  return 'publica';
}

// ── Resolución de Satisfacción Ciudadana (NPS) EXCLUSIVAMENTE para Salud y Educación de GESTIÓN MUNICIPAL ──
function getInstitutionSatisfaction(item) {
  if (!item || !item.categories) return null;
  const isSalud = item.categories.includes('salud');
  const isEducacion = item.categories.includes('educacion');

  // Solo aplican centros pertenecientes a Salud o Educación
  if (!isSalud && !isEducacion) return null;

  // REGLA FUNDAMENTAL: Solo los centros educativos de gestión municipal y centros de salud de gestión municipal tienen encuestas activas
  if (!isMunicipalInstitution(item)) return null;

  const n = slugify(item.name || '');

  // Maternidad Kowalk (datos consolidados: 140 evaluaciones, NPS +84)
  if (isSalud && (n.includes('maternidad') || n.includes('kowalk'))) {
    return {
      type: 'salud',
      centerId: 'MATERNIDAD_KOWALK',
      centerName: item.name,
      hasData: true,
      npsScore: 84,
      npsFormatted: '+84',
      npsCategory: 'Zona de Excelencia',
      npsTier: 'high',
      evaluationsCount: 140,
      satisfactionRate: '92.1%',
      starRating: '4.8',
      surveyUrl: '../Encuestas de Satisfacción/encuesta-salud.html?centro=MATERNIDAD_KOWALK',
      dashboardUrl: '../Encuestas de Satisfacción/tablero-salud.html?centro=MATERNIDAD_KOWALK',
      statusText: '140 evaluaciones registradas'
    };
  }

  // Otros Centros de Salud (CAPS, S24, Postas, etc.)
  if (isSalud) {
    let centerId = 'CS_' + slugify(item.name).toUpperCase().replace(/[^A-Z0-9]/g, '_');
    if (n.includes('s24') && n.includes('alberdi')) centerId = 'S24_ALBERDI';
    else if (n.includes('s24') && (n.includes('banda') || n.includes('norte'))) centerId = 'S24_BANDA_NORTE';
    else if (n.includes('s24') && n.includes('sur')) centerId = 'S24_SUR';
    else if (n.includes('cabrera') || (n.includes('centro de salud') && !n.includes('caps'))) centerId = 'CS_CABRERA';

    return {
      type: 'salud',
      centerId: centerId,
      centerName: item.name,
      hasData: false,
      npsScore: null,
      npsFormatted: 'En curso',
      npsCategory: 'Relevamiento Activo',
      npsTier: 'active',
      evaluationsCount: 0,
      satisfactionRate: '—',
      starRating: '—',
      surveyUrl: '../Encuestas de Satisfacción/encuesta-salud.html?centro=' + encodeURIComponent(centerId),
      dashboardUrl: '../Encuestas de Satisfacción/tablero-salud.html',
      statusText: 'Encuesta ciudadana en curso'
    };
  }

  // Centros Educativos (Jardines, Salas Cuna, EMCO)
  if (isEducacion) {
    const centerId = 'EDU_' + slugify(item.name).toUpperCase().replace(/[^A-Z0-9]/g, '_');
    return {
      type: 'educacion',
      centerId: centerId,
      centerName: item.name,
      hasData: false,
      npsScore: null,
      npsFormatted: 'En curso',
      npsCategory: 'Relevamiento Activo',
      npsTier: 'active',
      evaluationsCount: 0,
      satisfactionRate: '—',
      starRating: '—',
      surveyUrl: '../Encuestas de Satisfacción/encuesta-educacion.html?centro=' + encodeURIComponent(centerId),
      dashboardUrl: '../Encuestas de Satisfacción/tablero-educacion.html',
      statusText: 'Encuesta ciudadana en curso'
    };
  }

  return null;
}

// Genera HTML de la tarjeta de Satisfacción & NPS en el detalle
function renderSatisfactionCardHTML(sat) {
  if (!sat) return '';

  const scoreVal = sat.hasData ? sat.npsFormatted : '—';
  const scoreColor = sat.hasData ? '#059669' : 'var(--ink-soft)';
  const badgeClass = sat.hasData ? 'tier-high' : 'tier-active';
  const badgeText = sat.hasData ? sat.npsCategory : 'Encuesta Abierta';
  const evalCount = sat.hasData ? sat.evaluationsCount : '0';
  const satRate = sat.hasData ? sat.satisfactionRate : '—';
  const starRate = sat.hasData ? sat.starRating + ' ★' : '—';
  const cardBorderClass = sat.hasData ? 'nps-card-active' : 'nps-card-survey';

  return '<div class="nps-detail-card ' + cardBorderClass + '">' +
    '<div class="nps-card-head">' +
      '<div class="nps-card-title">' +
        '<span class="material-symbols-outlined nps-head-icon">rate_review</span>' +
        '<span>Satisfacción Ciudadana (NPS)</span>' +
      '</div>' +
      '<span class="nps-tier-badge ' + badgeClass + '">' + badgeText + '</span>' +
    '</div>' +
    '<div class="nps-card-body">' +
      '<div class="nps-score-display">' +
        '<div class="nps-score-value" style="color:' + scoreColor + '">' + scoreVal + '</div>' +
        '<div class="nps-score-lbl">Net Promoter</div>' +
      '</div>' +
      '<div class="nps-meta-grid">' +
        '<div class="nps-meta-item">' +
          '<span class="nps-meta-val">' + evalCount + '</span>' +
          '<span class="nps-meta-lbl">Evaluaciones</span>' +
        '</div>' +
        '<div class="nps-meta-item">' +
          '<span class="nps-meta-val">' + satRate + '</span>' +
          '<span class="nps-meta-lbl">Promotores</span>' +
        '</div>' +
        '<div class="nps-meta-item">' +
          '<span class="nps-meta-val">' + starRate + '</span>' +
          '<span class="nps-meta-lbl">Calidad</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="nps-actions">' +
      '<a href="' + sat.dashboardUrl + '" target="_blank" rel="noopener" class="nps-link-tablero">' +
        '<span class="material-symbols-outlined">analytics</span>' +
        '<span>Ver Tablero de Satisfacción</span>' +
      '</a>' +
    '</div>' +
  '</div>';
}

// HTML de detalle completo de UNA institución.
function institutionDetailHTML(item){
  const chips = item.categories.map(c => {
    const meta = CATEGORY_META[c];
    if(!meta) return '';
    return '<span class="cat-chip '+meta.chip+'">'+categoryIconHTML(meta, item)+meta.label+'</span>';
  }).join('');
  let regChipClass = 'tint-cemento';
  let regIcon = 'account_tree';
  if(item.categories.includes('seguridad')) { regChipClass = 'tint-seguridad'; regIcon = 'local_police'; }
  else if(item.categories.includes('confesionales')) { regChipClass = 'tint-confesional'; regIcon = 'church'; }
  else if(item.categories.includes('adultos_mayores')) { regChipClass = 'tint-adultos'; regIcon = 'elderly'; }
  else if(item.categories.includes('gobierno') && item.isNonMunicipal) { regChipClass = 'tint-amarillo'; regIcon = 'account_balance'; }
  else if(item.categories.includes('educacion') && item.isNonMunicipal) { regChipClass = 'tint-verde'; regIcon = 'school'; }
  else if(item.categories.includes('nodos_transporte') && item.isNonMunicipal) { regChipClass = 'tint-transporte'; regIcon = 'commute'; }
  const regimenChip = item.isNonMunicipal ? '<span class="cat-chip '+regChipClass+'" style="border:1px solid currentColor"><span class="material-symbols-outlined">'+regIcon+'</span>'+escapeHTML(item.regimen || 'No Municipal')+'</span>' : '';
  const schedule = (item.openTime && item.closeTime) ? (item.openTime + ' a ' + item.closeTime) : (item.openTime || item.closeTime || '');
  const sat = getInstitutionSatisfaction(item);
  const satCardHTML = renderSatisfactionCardHTML(sat);

  return '<h2 class="detail-name">'+escapeHTML(item.name)+'</h2>' +
    (item.nameSubtitle ? '<div class="detail-name-sub">'+escapeHTML(item.nameSubtitle)+'</div>' : '') +
    '<div class="chip-row">'+chips+regimenChip+'</div>' +
    satCardHTML +
    (item.regimen ? statRow('account_balance', 'Régimen institucional', escapeHTML(item.regimen)) : '') +
    statRow('location_on', 'Domicilio', escapeHTML(item.address)) +
    statRow('signpost', 'Barrio', item.barrio ? '<button class="barrio-link-btn" id="panelBarrioLink" onclick="if(typeof selectBarrioByName===\'function\') selectBarrioByName(\''+escapeHTML(item.barrio).replace(/'/g, "\\'")+'\')"><span>'+escapeHTML(item.barrio)+'</span><span class="material-symbols-outlined" style="font-size:14px;margin:0">travel_explore</span></button>' : '') +
    (item.resolvedSectorPP ? statRow('how_to_vote', 'Sector PP', '<button class="barrio-link-btn" id="panelSectorPPLink" style="background:#f3e8ff;color:#6b21a8" onclick="if(typeof selectSectorPPByName===\'function\'){ if(typeof closeInstitutionModal===\'function\') closeInstitutionModal(); selectSectorPPByName(\''+escapeHTML(item.resolvedSectorPP).replace(/'/g, "\\'")+'\'); }"><span>'+escapeHTML(item.resolvedSectorPP)+'</span><span class="material-symbols-outlined" style="font-size:14px;margin:0">how_to_vote</span></button>') : '') +
    statRow('layers', 'Sector', escapeHTML(item.sector)) +
    statRow('call', 'Teléfono fijo', formatPhoneLink(item.phone)) +
    statRow(WHATSAPP_SVG, 'WhatsApp', formatWhatsAppLink(item.whatsapp), true) +
    statRow('mail', 'Correo electrónico', formatEmailLink(item.email)) +
    statRow(INSTAGRAM_SVG, 'Instagram', formatInstagramLink(item.instagram), true) +
    statRow('event', 'Días de atención', escapeHTML(item.attentionDays)) +
    statRow('schedule', 'Horario', escapeHTML(schedule)) +
    renderCollapsibleList('service', 'checklist', 'Servicios', item.services) +
    renderCollapsibleList('program', 'auto_awesome', 'Programas', item.programs) +
    statRow('square_foot', 'Superficie', item.size ? (escapeHTML(item.size) + ' m²') : '');
}

// ── Normalización y parsing para la base de datos de instituciones educativas ──
function normalizeGreekLookalikes(str) {
  return (str || '')
    .replace(/[\u0399\u03B9]/g, 'I')
    .replace(/[\u03A1\u03C1]/g, 'P')
    .replace(/[\u0395\u03B5]/g, 'E')
    .replace(/[\u039C\u03BC]/g, 'M')
    .replace(/[\u0391\u03B1]/g, 'A')
    .replace(/[\u03A4\u03C4]/g, 'T')
    .replace(/[\u039D\u03BD]/g, 'N')
    .replace(/[\u0392\u03B2]/g, 'B')
    .replace(/[\u039F\u03BF]/g, 'O')
    .replace(/[\u0421\u0441]/g, 'C')
    .replace(/№/g, 'N°');
}

function toTitleCase(str) {
  if(!str) return '';
  const words = str.split(/\s+/);
  return words.map((w, idx) => {
    if(!w) return '';
    const upper = w.toUpperCase().replace(/[^A-Z0-9°º]/g, '');
    if(['N°', 'Nº', 'N', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'IPEM', 'IPET', 'IPEA', 'CENMA', 'CENPA', 'CEIJA', 'EMCO', 'UTN', 'UNRC', 'FPA', 'CAP', 'S24', 'CAPS', 'CIM', 'CIC', 'CGM'].includes(upper)) {
      return w.toUpperCase();
    }
    const lower = w.toLowerCase();
    if(idx > 0 && ['de', 'del', 'la', 'las', 'el', 'los', 'y', 'en', 'e', 'al', 'a', 'da', 'di'].includes(lower)) {
      return lower;
    }
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }).join(' ');
}

function cleanEduName(raw) {
  let n = normalizeGreekLookalikes((raw || '').toString().trim());
  n = n.replace(/^J\.?\s*DE\s*INF(?:\.|\b)\s*/i, 'Jardín de Infantes ')
       .replace(/^ESC(?:\.|\b)\s*(?!UELA)/i, 'Escuela ')
       .replace(/^COL(?:\.|\b)\s*(?!EGIO)/i, 'Colegio ')
       .replace(/^INST(?:\.|\b)\s*(?!ITUTO)/i, 'Instituto ')
       .replace(/^C\.?E\.?N\.?M\.?A(?:\.|\b)\s*/i, 'CENMA ')
       .replace(/^C\.?E\.?N\.?P\.?A(?:\.|\b)\s*/i, 'CENPA ')
       .replace(/^I\.?P\.?E\.?M(?:\.|\b)\s*/i, 'IPEM ')
       .replace(/^I\.?P\.?E\.?T(?:\.|\b)\s*/i, 'IPET ')
       .replace(/^I\.?P\.?E\.?A(?:\.|\b)\s*/i, 'IPEA ')
       .replace(/^C\.?E\.?I\.?J\.?A(?:\.|\b)\s*/i, 'CEIJA ')
       .replace(/^E\.?E\.?E(?:\.|\b)\s*/i, 'Escuela Especial ');
  if(!/^jard[ií]n|^escuela|^colegio|^instituto|^cenma|^cenpa|^ipem|^ipet|^ipea|^ceija|^universidad|^conservatorio|^academia|^centro/i.test(n)){
    n = 'Escuela ' + n;
  }
  return toTitleCase(n);
}

function cleanEduPhone(raw) {
  if (!raw) return '';
  const s = raw.toString().replace(/[_–—\s]+/g, ' ').trim();
  if (!s || s.length < 6 || /^0+$/.test(s) || /^[_\-]+$/.test(s)) return '';
  return s;
}

function cleanEduEmail(raw) {
  if (!raw) return '';
  const parts = raw.split(/[\/\s,;]+/).map(p => p.trim()).filter(p => p.includes('@'));
  return parts.length > 0 ? parts[0] : '';
}

function parseEduCSV(text) {
  const rows = [];
  let row = [];
  let inQuotes = false;
  let curVal = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const nextC = text[i+1];
    if (c === '"') {
      if (inQuotes && nextC === '"') {
        curVal += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      row.push(curVal);
      curVal = '';
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && nextC === '\n') i++;
      row.push(curVal);
      curVal = '';
      if (row.length > 1 || (row.length === 1 && row[0] !== '')) {
        rows.push(row);
      }
      row = [];
    } else {
      curVal += c;
    }
  }
  if (curVal || row.length > 0) {
    row.push(curVal);
    rows.push(row);
  }
  return rows;
}

function parseEduInstitutions(rows, existingMainData) {
  if (!rows || rows.length <= 1) return [];
  const dataRows = rows.slice(1);
  const existingKeys = new Set(
    (existingMainData || []).map(it => slugify(it.name) + '__' + slugify((it.address || '').split(',')[0]))
  );

  return dataRows
    .filter(r => {
      const sec = (r[2] || '').trim().toLowerCase();
      // Excluir administración municipal para no duplicar jardines/salas cuna municipales
      return sec !== 'municipal' && r[10] && r[10].trim();
    })
    .map(r => {
      const mod = (r[0] || '').trim();
      const niv = (r[1] || '').trim();
      const sec = (r[2] || '').trim();
      const cue = (r[4] || '').trim();
      const name = cleanEduName(r[10]);
      const { lat, lng } = parseCoordenadas(r[11]);
      const address = (r[12] || '').trim();
      const barrio = (r[14] || '').trim();
      const phone = cleanEduPhone(r[16]) || cleanEduPhone(r[19]);
      const email = cleanEduEmail(r[17]);
      const turno = (r[9] || '').trim();

      const regimen = sec === 'Privado' ? 'Privado' : 'Público Provincial';

      const servicesArr = [];
      if (niv) servicesArr.push(`Nivel: ${niv}`);
      if (mod && mod !== 'Común') servicesArr.push(`Modalidad: ${mod}`);
      if (turno) servicesArr.push(`Turno: ${turno}`);
      if (cue) servicesArr.push(`CUE: ${cue}`);

      return {
        name,
        categories: ['educacion'],
        isNonMunicipal: true,
        regimen,
        address,
        barrio: barrio && barrio !== 'No Aplica' ? barrio : '',
        sector: '',
        phone,
        whatsapp: '',
        email,
        instagram: '',
        attentionDays: turno ? `Turno ${turno}` : 'Lunes a viernes',
        openTime: '',
        closeTime: '',
        services: servicesArr.join(', '),
        programs: cue ? `CUE: ${cue}` : '',
        size: '',
        lat,
        lng
      };
    })
    .filter(it => {
      const key = slugify(it.name) + '__' + slugify((it.address || '').split(',')[0]);
      return !existingKeys.has(key);
    });
}

// Carga instituciones desde el Web App de Apps Script y desde la base complementaria
// de instituciones educativas provinciales y privadas (con carga concurrente y timeout rápido).
async function loadInstitutions(){
  let mainData = EXAMPLE_DATA;
  let isExample = true;

  if(!APPS_SCRIPT_URL && !EDU_CSV_URL){
    IS_EXAMPLE_DATA = true;
    return { data: mainData, isExample: true };
  }

  const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tid = ctl ? setTimeout(() => ctl.abort(), 1200) : null;

  try {
    const promises = [
      APPS_SCRIPT_URL
        ? fetch(APPS_SCRIPT_URL, ctl ? { signal: ctl.signal } : undefined)
            .then(res => res.ok ? res.json() : null)
            .catch(() => null)
        : Promise.resolve(null),
      EDU_CSV_URL
        ? fetch(EDU_CSV_URL, ctl ? { signal: ctl.signal } : undefined)
            .then(res => res.ok ? res.text() : null)
            .catch(() => null)
        : Promise.resolve(null)
    ];

    const [mainRes, eduRes] = await Promise.allSettled(promises);
    if(tid) clearTimeout(tid);

    if(mainRes.status === 'fulfilled' && Array.isArray(mainRes.value) && mainRes.value.length > 0){
      const parsed = rowsToInstitutions(mainRes.value);
      if(parsed.length){
        mainData = parsed;
        isExample = false;
      }
    }

    if(eduRes.status === 'fulfilled' && typeof eduRes.value === 'string' && eduRes.value.trim().length > 0){
      try {
        const eduRows = parseEduCSV(eduRes.value);
        const nonMuniEdu = parseEduInstitutions(eduRows, mainData);
        const seen = new Set(mainData.map(it => slugify(it.name) + '__' + slugify((it.address || '').split(',')[0])));
        nonMuniEdu.forEach(it => {
          const key = slugify(it.name) + '__' + slugify((it.address || '').split(',')[0]);
          if(!seen.has(key)){
            seen.add(key);
            mainData.push(it);
          }
        });
      } catch(errEdu){
        console.warn('Error al procesar base complementaria educativa:', errEdu);
      }
    }
  } catch(err){
    if(tid) clearTimeout(tid);
    console.warn('No se pudo cargar Apps Script a tiempo, se muestran datos locales optimizados:', err);
  }

  IS_EXAMPLE_DATA = isExample;
  return { data: mainData, isExample };
}

if(typeof module !== 'undefined'){
  module.exports = {
    CATEGORY_META,
    GROUP_RULES,
    ICON_RULES,
    EXAMPLE_DATA,
    pickIcon,
    iconSpanHTML,
    rowsToInstitutions,
    institutionDetailHTML,
    isMunicipalInstitution,
    GESTION_EDUCATIVA_META,
    getGestionEducativa,
    getInstitutionSatisfaction,
    renderSatisfactionCardHTML,
    pickServiceIcon,
    TEOSOFICA_ICON_SVG,
    categoryIconHTML,
    pickProgramIcon,
    normalizeCategory,
    loadInstitutions
  };
}
