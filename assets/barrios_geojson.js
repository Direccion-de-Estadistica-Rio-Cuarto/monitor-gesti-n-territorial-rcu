// Capa Oficial de Barrios Estandarizados de Río Cuarto (Fuente: Repositorio Mapas)
const BARRIOS_GEOJSON = {
  "type": "FeatureCollection",
  "name": "2026_barrios_estandarizados",
  "crs": {
    "type": "name",
    "properties": {
      "name": "urn:ogc:def:crs:OGC:1.3:CRS84"
    }
  },
  "features": [
    {
      "type": "Feature",
      "properties": {
        "fid": 1,
        "codvec": 44,
        "nombre": "Jardín Norte",
        "nombre_oficial": "Bo. Jardín Norte",
        "id_oficial": 44,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1801,
        "hogares": 548,
        "area_km2": 0.557,
        "center": [
          -33.090342,
          -64.333651
        ],
        "stats": {
          "demografia": {
            "Total Población": 1801,
            "Total Población Femenina": 916,
            "Total Población Masculina": 885,
            "Total Hogares": 548,
            "Total Viviendas": 565,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 515,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1171,
            "Población de Adultos Mayores (65 años y más)": 115,
            "Pob >= 65": 115,
            "Pob < 15": 515,
            "Poblacion Femenina en %": 0.5086063298167685,
            "Poblacion Masculina en %": 0.49139367018323155,
            "Indice de Feminidad": 103.50282485875707,
            "Indice de Envejecimiento": 22.330097087378643
          },
          "habitacional": {
            "Total Hogares": 548,
            "Total Viviendas": 565,
            "Casa": 524,
            "Rancho": 2,
            "Casilla": 3,
            "Departamento": 34,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 96.99115044247787
          },
          "educacion": {
            "Total Población": 1801,
            "Total Población que Asiste": 689,
            "Total Población que Nunca Asistió": 101,
            "Total Población que No Asiste pero Asistió": 1011,
            "Total Hombres que Asisten": 333,
            "Total Mujeres que Asisten": 356,
            "Total Hombres que Nunca Asisteron": 49,
            "Total Mujeres que Nunca Asisteron": 52,
            "Total Hombres que No Asisten pero Asistieron": 504,
            "Total Mujeres que No Asisten pero Asistieron": 507,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 53,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 59,
            "Poblacion Total que Asiste a Primario": 227,
            "Poblacion Total que Asiste a Secundario": 254,
            "Poblacion Total que Asiste a Terciario No Universitario": 26,
            "Poblacion Total que Asiste a Universitario de Grado": 64,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 142,
            "Mujeres con Bajo Nivel Educativo": 67,
            "Hombres con Bajo Nivel Educativo": 75,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 989,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 518,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 471,
            "Poblacion con Secundario Completo o mas": 436,
            "Mujeres con Secundario Completo o mas": 258,
            "Hombres con Secundario Completo o mas": 178,
            "Poblacion con Superior Completo": 121,
            "Mujeres con Superior Completo": 75,
            "Hombres con Superior Completo": 46
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1254,
            "Población En Edad Laboral Ocupada": 812,
            "Población En Edad Laboral Desocupada": 72,
            "Población En Edad Laboral Inactiva": 370,
            "Hombres en Edad Laboral": 606,
            "Hombres en Edad Laboral Ocupados": 458,
            "Hombres en Edad Laboral Desocupados": 23,
            "Hombres en Edad Laboral Inactivos": 125,
            "Mujeres en Edad Laboral": 649,
            "Mujeres en Edad Laboral Ocupadas": 354,
            "Mujeres en Edad Laboral Desocupadas": 49,
            "Mujeres en Edad Laboral Inactivas": 246,
            "Total Ocupados en Servicio Domestico": 96,
            "Total Ocupados en Empleada(o) u obrera(o)": 425,
            "Total Ocupados en Cuenta Propia": 219,
            "Total Ocupados en Patrón(a) o empleador(a)": 32,
            "Total Ocupados en Trabajador(a) familiar": 22,
            "Total Ocupados en Ignorado": 18,
            "Total Mujeres Ocupadas en Servicio Domestico": 93,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 159,
            "Total Mujeres Ocupadas en Cuenta Propia": 74,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 10,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 11,
            "Total Mujeres Ocupadas en Ignorado": 7,
            "Total Hombres Ocupados en Servicio Domestico": 3,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 266,
            "Total Hombres Ocupados en Cuenta Propia": 145,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 22,
            "Total Hombres Ocupados en Trabajador(a) familiar": 11,
            "Total Hombres Ocupados en Ignorado": 11,
            "Nini_Total": 9.090909090909092,
            "Nini_Femenino": 14.285714285714285,
            "Nini_Masculino": 4
          },
          "salud": {
            "Total Población": 1801,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1048,
            "Total Poblacion con Programas o planes estatales de salud": 120,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 633,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 335,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 603,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 110,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 51,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 68,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 229,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 398,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 6
          },
          "vulnerabilidad": {
            "Total Hogares": 548,
            "NBI general": 31,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 6,
            "NBI Hacinamiento": 22,
            "NBI Calidad de la vivienda": 2,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3356984453069,
              -33.09249555684667
            ],
            [
              -64.33737716967251,
              -33.09250146786804
            ],
            [
              -64.34019737564095,
              -33.09251134728868
            ],
            [
              -64.34020638214227,
              -33.09251137873696
            ],
            [
              -64.34033450234993,
              -33.09251182602779
            ],
            [
              -64.34033700060785,
              -33.09251183474834
            ],
            [
              -64.34030045552188,
              -33.09055048731864
            ],
            [
              -64.3402817214452,
              -33.089484940045566
            ],
            [
              -64.34026228823473,
              -33.08837325097317
            ],
            [
              -64.33882477554616,
              -33.088376824244904
            ],
            [
              -64.33749818793126,
              -33.088380270289925
            ],
            [
              -64.33612418308928,
              -33.08838582975266
            ],
            [
              -64.33451097149424,
              -33.08838880753445
            ],
            [
              -64.33317861198267,
              -33.088392269359396
            ],
            [
              -64.33252012922144,
              -33.08839418254235
            ],
            [
              -64.33185397356871,
              -33.088397523579275
            ],
            [
              -64.33119097028387,
              -33.088397319004635
            ],
            [
              -64.32997916786823,
              -33.08840161815199
            ],
            [
              -64.32886072566467,
              -33.08838898741289
            ],
            [
              -64.32733475635875,
              -33.0883947204512
            ],
            [
              -64.32723546735927,
              -33.08840117525143
            ],
            [
              -64.32724335896553,
              -33.08879835278623
            ],
            [
              -64.3272206857254,
              -33.08946573446317
            ],
            [
              -64.32716161058491,
              -33.09052698681739
            ],
            [
              -64.32716169884341,
              -33.090618204877806
            ],
            [
              -64.32716848300586,
              -33.092465172220514
            ],
            [
              -64.32902815717219,
              -33.09247184635495
            ],
            [
              -64.3313509006256,
              -33.09248014340181
            ],
            [
              -64.33135796705804,
              -33.092480168577666
            ],
            [
              -64.3336411621136,
              -33.092488282023574
            ],
            [
              -64.33569663379791,
              -33.09249555045589
            ],
            [
              -64.3356984453069,
              -33.09249555684667
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 2,
        "codvec": 31,
        "nombre": "Cabrales (José Antonio y José Mario Cabral)",
        "nombre_oficial": "Bo. Cabrales (José Antonio y José Mario Cabral)",
        "id_oficial": 31,
        "zona": "Banda Norte",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.108,
        "center": [
          -33.093614,
          -64.338296
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3356984453069,
              -33.09249555684667
            ],
            [
              -64.33592659011842,
              -33.09271105226952
            ],
            [
              -64.33702320548453,
              -33.09373173578432
            ],
            [
              -64.3381318850867,
              -33.09474474935145
            ],
            [
              -64.33829882724008,
              -33.094897283413836
            ],
            [
              -64.33924375117678,
              -33.095758387463675
            ],
            [
              -64.34008349077928,
              -33.09511314862321
            ],
            [
              -64.3416714132403,
              -33.09389315051378
            ],
            [
              -64.34020638214227,
              -33.09251137873696
            ],
            [
              -64.34019737564095,
              -33.09251134728868
            ],
            [
              -64.33737716967251,
              -33.09250146786804
            ],
            [
              -64.3356984453069,
              -33.09249555684667
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 3,
        "codvec": 53,
        "nombre": "Parque Alihuén",
        "nombre_oficial": "Bo. Parque Alihuén",
        "id_oficial": 53,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 585,
        "hogares": 182,
        "area_km2": 0.303,
        "center": [
          -33.095376,
          -64.341061
        ],
        "stats": {
          "demografia": {
            "Total Población": 585,
            "Total Población Femenina": 320,
            "Total Población Masculina": 265,
            "Total Hogares": 182,
            "Total Viviendas": 186,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 131,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 413,
            "Población de Adultos Mayores (65 años y más)": 41,
            "Pob >= 65": 41,
            "Pob < 15": 131,
            "Poblacion Femenina en %": 0.5470085470085471,
            "Poblacion Masculina en %": 0.452991452991453,
            "Indice de Feminidad": 120.75471698113208,
            "Indice de Envejecimiento": 31.297709923664126
          },
          "habitacional": {
            "Total Hogares": 182,
            "Total Viviendas": 186,
            "Casa": 174,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 12,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 97.84946236559139
          },
          "educacion": {
            "Total Población": 585,
            "Total Población que Asiste": 208,
            "Total Población que Nunca Asistió": 19,
            "Total Población que No Asiste pero Asistió": 358,
            "Total Hombres que Asisten": 82,
            "Total Mujeres que Asisten": 126,
            "Total Hombres que Nunca Asisteron": 12,
            "Total Mujeres que Nunca Asisteron": 7,
            "Total Hombres que No Asisten pero Asistieron": 170,
            "Total Mujeres que No Asisten pero Asistieron": 188,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 8,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 17,
            "Poblacion Total que Asiste a Primario": 61,
            "Poblacion Total que Asiste a Secundario": 74,
            "Poblacion Total que Asiste a Terciario No Universitario": 11,
            "Poblacion Total que Asiste a Universitario de Grado": 35,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 2,
            "Población con Bajo Nivel Educativo": 32,
            "Mujeres con Bajo Nivel Educativo": 15,
            "Hombres con Bajo Nivel Educativo": 17,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 344,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 187,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 157,
            "Poblacion con Secundario Completo o mas": 122,
            "Mujeres con Secundario Completo o mas": 76,
            "Hombres con Secundario Completo o mas": 46,
            "Poblacion con Superior Completo": 23,
            "Mujeres con Superior Completo": 15,
            "Hombres con Superior Completo": 8
          },
          "trabajo": {
            "Población Total en Edad Laboral": 445,
            "Población En Edad Laboral Ocupada": 300,
            "Población En Edad Laboral Desocupada": 21,
            "Población En Edad Laboral Inactiva": 124,
            "Hombres en Edad Laboral": 198,
            "Hombres en Edad Laboral Ocupados": 161,
            "Hombres en Edad Laboral Desocupados": 5,
            "Hombres en Edad Laboral Inactivos": 32,
            "Mujeres en Edad Laboral": 246,
            "Mujeres en Edad Laboral Ocupadas": 139,
            "Mujeres en Edad Laboral Desocupadas": 15,
            "Mujeres en Edad Laboral Inactivas": 92,
            "Total Ocupados en Servicio Domestico": 42,
            "Total Ocupados en Empleada(o) u obrera(o)": 158,
            "Total Ocupados en Cuenta Propia": 68,
            "Total Ocupados en Patrón(a) o empleador(a)": 7,
            "Total Ocupados en Trabajador(a) familiar": 9,
            "Total Ocupados en Ignorado": 16,
            "Total Mujeres Ocupadas en Servicio Domestico": 42,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 50,
            "Total Mujeres Ocupadas en Cuenta Propia": 29,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 3,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 4,
            "Total Mujeres Ocupadas en Ignorado": 11,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 108,
            "Total Hombres Ocupados en Cuenta Propia": 39,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 4,
            "Total Hombres Ocupados en Trabajador(a) familiar": 5,
            "Total Hombres Ocupados en Ignorado": 5,
            "Nini_Total": 7.2727272727272725,
            "Nini_Femenino": 9.523809523809524,
            "Nini_Masculino": 4.25531914893617
          },
          "salud": {
            "Total Población": 585,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 362,
            "Total Poblacion con Programas o planes estatales de salud": 33,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 190,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 94,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 230,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 39,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 12,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 19,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 2,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 62,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 128,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 0
          },
          "vulnerabilidad": {
            "Total Hogares": 182,
            "NBI general": 6,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 4,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34020638214227,
              -33.09251137873696
            ],
            [
              -64.3416714132403,
              -33.09389315051378
            ],
            [
              -64.34008349077928,
              -33.09511314862321
            ],
            [
              -64.33924375117678,
              -33.095758387463675
            ],
            [
              -64.33683557959438,
              -33.09758125224242
            ],
            [
              -64.33793198216208,
              -33.098581943249805
            ],
            [
              -64.33873128408057,
              -33.09934808221831
            ],
            [
              -64.33885837069903,
              -33.09946157843422
            ],
            [
              -64.33966227526845,
              -33.09886853953803
            ],
            [
              -64.34007020398822,
              -33.09855405658385
            ],
            [
              -64.34137332819782,
              -33.09754942032918
            ],
            [
              -64.34367133151093,
              -33.09581324405149
            ],
            [
              -64.34603400855919,
              -33.094013088062155
            ],
            [
              -64.34793975286264,
              -33.09251825668252
            ],
            [
              -64.3445757887394,
              -33.0925265587588
            ],
            [
              -64.34238658269634,
              -33.09251897225807
            ],
            [
              -64.34033700060785,
              -33.09251183474834
            ],
            [
              -64.34033450234993,
              -33.09251182602779
            ],
            [
              -64.34020638214227,
              -33.09251137873696
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 6,
        "codvec": 40,
        "nombre": "Valacco",
        "nombre_oficial": "Bo. Valacco",
        "id_oficial": 40,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2821,
        "hogares": 1094,
        "area_km2": 1.188,
        "center": [
          -33.100355,
          -64.316647
        ],
        "stats": {
          "demografia": {
            "Total Población": 2821,
            "Total Población Femenina": 1478,
            "Total Población Masculina": 1343,
            "Total Hogares": 1094,
            "Total Viviendas": 1195,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 606,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1960,
            "Población de Adultos Mayores (65 años y más)": 255,
            "Pob >= 65": 255,
            "Pob < 15": 606,
            "Poblacion Femenina en %": 0.5239276852180078,
            "Poblacion Masculina en %": 0.4760723147819922,
            "Indice de Feminidad": 110.05212211466866,
            "Indice de Envejecimiento": 42.07920792079208
          },
          "habitacional": {
            "Total Hogares": 1094,
            "Total Viviendas": 1195,
            "Casa": 892,
            "Rancho": 3,
            "Casilla": 1,
            "Departamento": 294,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 91.54811715481172
          },
          "educacion": {
            "Total Población": 2821,
            "Total Población que Asiste": 1047,
            "Total Población que Nunca Asistió": 103,
            "Total Población que No Asiste pero Asistió": 1671,
            "Total Hombres que Asisten": 474,
            "Total Mujeres que Asisten": 573,
            "Total Hombres que Nunca Asisteron": 54,
            "Total Mujeres que Nunca Asisteron": 49,
            "Total Hombres que No Asisten pero Asistieron": 814,
            "Total Mujeres que No Asisten pero Asistieron": 857,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 74,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 82,
            "Poblacion Total que Asiste a Primario": 253,
            "Poblacion Total que Asiste a Secundario": 262,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 286,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 40,
            "Población con Bajo Nivel Educativo": 138,
            "Mujeres con Bajo Nivel Educativo": 77,
            "Hombres con Bajo Nivel Educativo": 61,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1760,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 932,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 828,
            "Poblacion con Secundario Completo o mas": 1133,
            "Mujeres con Secundario Completo o mas": 621,
            "Hombres con Secundario Completo o mas": 512,
            "Poblacion con Superior Completo": 473,
            "Mujeres con Superior Completo": 278,
            "Hombres con Superior Completo": 195
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2190,
            "Población En Edad Laboral Ocupada": 1438,
            "Población En Edad Laboral Desocupada": 112,
            "Población En Edad Laboral Inactiva": 640,
            "Hombres en Edad Laboral": 1031,
            "Hombres en Edad Laboral Ocupados": 770,
            "Hombres en Edad Laboral Desocupados": 39,
            "Hombres en Edad Laboral Inactivos": 222,
            "Mujeres en Edad Laboral": 1158,
            "Mujeres en Edad Laboral Ocupadas": 668,
            "Mujeres en Edad Laboral Desocupadas": 73,
            "Mujeres en Edad Laboral Inactivas": 417,
            "Total Ocupados en Servicio Domestico": 104,
            "Total Ocupados en Empleada(o) u obrera(o)": 702,
            "Total Ocupados en Cuenta Propia": 485,
            "Total Ocupados en Patrón(a) o empleador(a)": 65,
            "Total Ocupados en Trabajador(a) familiar": 34,
            "Total Ocupados en Ignorado": 48,
            "Total Mujeres Ocupadas en Servicio Domestico": 100,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 308,
            "Total Mujeres Ocupadas en Cuenta Propia": 205,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 20,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 15,
            "Total Mujeres Ocupadas en Ignorado": 20,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 394,
            "Total Hombres Ocupados en Cuenta Propia": 280,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 45,
            "Total Hombres Ocupados en Trabajador(a) familiar": 19,
            "Total Hombres Ocupados en Ignorado": 28,
            "Nini_Total": 3.9647577092511015,
            "Nini_Femenino": 4.149377593360995,
            "Nini_Masculino": 3.755868544600939
          },
          "salud": {
            "Total Población": 2821,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2044,
            "Total Poblacion con Programas o planes estatales de salud": 72,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 704,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 483,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1321,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 241,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 25,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 43,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 197,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 497,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 10
          },
          "vulnerabilidad": {
            "Total Hogares": 1094,
            "NBI general": 33,
            "NBI Escolaridad": 4,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 19,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 4
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32057596130514,
              -33.09242542617306
            ],
            [
              -64.31096627761897,
              -33.092452949815254
            ],
            [
              -64.31084690732372,
              -33.10254479545105
            ],
            [
              -64.30977650678615,
              -33.103463026083745
            ],
            [
              -64.31126385863544,
              -33.10485558647652
            ],
            [
              -64.3112600517394,
              -33.105166374927144
            ],
            [
              -64.31174940073484,
              -33.105616458870934
            ],
            [
              -64.31254423615044,
              -33.10635020693316
            ],
            [
              -64.31398725352447,
              -33.10767960648329
            ],
            [
              -64.31571182311713,
              -33.10629753414404
            ],
            [
              -64.31623213803937,
              -33.10591354585187
            ],
            [
              -64.31679226284105,
              -33.10549250644654
            ],
            [
              -64.318614581218,
              -33.1041068384593
            ],
            [
              -64.32042359131174,
              -33.10272075458861
            ],
            [
              -64.3182327792753,
              -33.10068561180368
            ],
            [
              -64.31804482675416,
              -33.100827296268655
            ],
            [
              -64.31606983590333,
              -33.098996274274654
            ],
            [
              -64.31589879382778,
              -33.09882437197632
            ],
            [
              -64.32327235370586,
              -33.093218762681445
            ],
            [
              -64.32329643150064,
              -33.09320045613995
            ],
            [
              -64.32427917538816,
              -33.09245325774004
            ],
            [
              -64.32246451449585,
              -33.092439633381964
            ],
            [
              -64.32057596130514,
              -33.09242542617306
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 7,
        "codvec": 35,
        "nombre": "Pueblo Nuevo",
        "nombre_oficial": "Bo. Pueblo Nuevo",
        "id_oficial": 35,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4040,
        "hogares": 1571,
        "area_km2": 0.976,
        "center": [
          -33.095507,
          -64.331333
        ],
        "stats": {
          "demografia": {
            "Total Población": 4040,
            "Total Población Femenina": 2099,
            "Total Población Masculina": 1941,
            "Total Hogares": 1571,
            "Total Viviendas": 1768,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 740,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2683,
            "Población de Adultos Mayores (65 años y más)": 617,
            "Pob >= 65": 617,
            "Pob < 15": 740,
            "Poblacion Femenina en %": 0.5195544554455446,
            "Poblacion Masculina en %": 0.48044554455445543,
            "Indice de Feminidad": 108.14013395157136,
            "Indice de Envejecimiento": 83.37837837837839
          },
          "habitacional": {
            "Total Hogares": 1571,
            "Total Viviendas": 1768,
            "Casa": 1474,
            "Rancho": 1,
            "Casilla": 1,
            "Departamento": 283,
            "Pieza en inquilinato, hotel familiar o pensión": 7,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 88.85746606334841
          },
          "educacion": {
            "Total Población": 4040,
            "Total Población que Asiste": 1327,
            "Total Población que Nunca Asistió": 132,
            "Total Población que No Asiste pero Asistió": 2581,
            "Total Hombres que Asisten": 606,
            "Total Mujeres que Asisten": 721,
            "Total Hombres que Nunca Asisteron": 66,
            "Total Mujeres que Nunca Asisteron": 66,
            "Total Hombres que No Asisten pero Asistieron": 1269,
            "Total Mujeres que No Asisten pero Asistieron": 1312,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 89,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 92,
            "Poblacion Total que Asiste a Primario": 339,
            "Poblacion Total que Asiste a Secundario": 388,
            "Poblacion Total que Asiste a Terciario No Universitario": 66,
            "Poblacion Total que Asiste a Universitario de Grado": 327,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 26,
            "Población con Bajo Nivel Educativo": 222,
            "Mujeres con Bajo Nivel Educativo": 118,
            "Hombres con Bajo Nivel Educativo": 104,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2671,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1424,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1247,
            "Poblacion con Secundario Completo o mas": 1521,
            "Mujeres con Secundario Completo o mas": 848,
            "Hombres con Secundario Completo o mas": 673,
            "Poblacion con Superior Completo": 526,
            "Mujeres con Superior Completo": 328,
            "Hombres con Superior Completo": 198
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3247,
            "Población En Edad Laboral Ocupada": 2061,
            "Población En Edad Laboral Desocupada": 147,
            "Población En Edad Laboral Inactiva": 1039,
            "Hombres en Edad Laboral": 1532,
            "Hombres en Edad Laboral Ocupados": 1125,
            "Hombres en Edad Laboral Desocupados": 57,
            "Hombres en Edad Laboral Inactivos": 350,
            "Mujeres en Edad Laboral": 1715,
            "Mujeres en Edad Laboral Ocupadas": 936,
            "Mujeres en Edad Laboral Desocupadas": 90,
            "Mujeres en Edad Laboral Inactivas": 689,
            "Total Ocupados en Servicio Domestico": 160,
            "Total Ocupados en Empleada(o) u obrera(o)": 995,
            "Total Ocupados en Cuenta Propia": 648,
            "Total Ocupados en Patrón(a) o empleador(a)": 106,
            "Total Ocupados en Trabajador(a) familiar": 72,
            "Total Ocupados en Ignorado": 80,
            "Total Mujeres Ocupadas en Servicio Domestico": 156,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 426,
            "Total Mujeres Ocupadas en Cuenta Propia": 255,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 30,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 30,
            "Total Mujeres Ocupadas en Ignorado": 39,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 569,
            "Total Hombres Ocupados en Cuenta Propia": 393,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 76,
            "Total Hombres Ocupados en Trabajador(a) familiar": 42,
            "Total Hombres Ocupados en Ignorado": 41,
            "Nini_Total": 3.97456279809221,
            "Nini_Femenino": 4.38871473354232,
            "Nini_Masculino": 3.5483870967741935
          },
          "salud": {
            "Total Población": 4040,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2865,
            "Total Poblacion con Programas o planes estatales de salud": 137,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1038,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 612,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1651,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 602,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 39,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 91,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 6,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 259,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 770,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 9
          },
          "vulnerabilidad": {
            "Total Hogares": 1571,
            "NBI general": 30,
            "NBI Escolaridad": 5,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 15,
            "NBI Calidad de la vivienda": 8,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32427917538816,
              -33.09245325774004
            ],
            [
              -64.32329643150064,
              -33.09320045613995
            ],
            [
              -64.32369316717421,
              -33.09355210958592
            ],
            [
              -64.32542527611233,
              -33.095161505366406
            ],
            [
              -64.32544916597041,
              -33.0951836798538
            ],
            [
              -64.32653078396584,
              -33.09618761720955
            ],
            [
              -64.32764183701165,
              -33.09721922362679
            ],
            [
              -64.32873156402555,
              -33.09823099503789
            ],
            [
              -64.33201470465316,
              -33.10125565617016
            ],
            [
              -64.33386113069385,
              -33.10295877595387
            ],
            [
              -64.33392113675848,
              -33.10301523697133
            ],
            [
              -64.33398904854617,
              -33.10296290723501
            ],
            [
              -64.33752095256683,
              -33.10026842735629
            ],
            [
              -64.33873128408057,
              -33.09934808221831
            ],
            [
              -64.33793198216208,
              -33.098581943249805
            ],
            [
              -64.33683557959438,
              -33.09758125224242
            ],
            [
              -64.33924375117678,
              -33.095758387463675
            ],
            [
              -64.33829882724008,
              -33.094897283413836
            ],
            [
              -64.3381318850867,
              -33.09474474935145
            ],
            [
              -64.33702320548453,
              -33.09373173578432
            ],
            [
              -64.33592659011842,
              -33.09271105226952
            ],
            [
              -64.3356984453069,
              -33.09249555684667
            ],
            [
              -64.33569663379791,
              -33.09249555045589
            ],
            [
              -64.3336411621136,
              -33.092488282023574
            ],
            [
              -64.33135796705804,
              -33.092480168577666
            ],
            [
              -64.3313509006256,
              -33.09248014340181
            ],
            [
              -64.32902815717219,
              -33.09247184635495
            ],
            [
              -64.32716848300586,
              -33.092465172220514
            ],
            [
              -64.32673357683719,
              -33.09246360739293
            ],
            [
              -64.3246630999431,
              -33.092456136832965
            ],
            [
              -64.32457175990956,
              -33.09245545197117
            ],
            [
              -64.32427917538816,
              -33.09245325774004
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 8,
        "codvec": 43,
        "nombre": "General San Martín",
        "nombre_oficial": "Bo. General San Martín",
        "id_oficial": 43,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4057,
        "hogares": 1424,
        "area_km2": 1.165,
        "center": [
          -33.098727,
          -64.34714
        ],
        "stats": {
          "demografia": {
            "Total Población": 4057,
            "Total Población Femenina": 2077,
            "Total Población Masculina": 1980,
            "Total Hogares": 1424,
            "Total Viviendas": 1553,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 835,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2668,
            "Población de Adultos Mayores (65 años y más)": 554,
            "Pob >= 65": 554,
            "Pob < 15": 835,
            "Poblacion Femenina en %": 0.5119546462903624,
            "Poblacion Masculina en %": 0.48804535370963764,
            "Indice de Feminidad": 104.8989898989899,
            "Indice de Envejecimiento": 66.34730538922156
          },
          "habitacional": {
            "Total Hogares": 1424,
            "Total Viviendas": 1553,
            "Casa": 1441,
            "Rancho": 14,
            "Casilla": 0,
            "Departamento": 97,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.69349645846748
          },
          "educacion": {
            "Total Población": 4057,
            "Total Población que Asiste": 1265,
            "Total Población que Nunca Asistió": 192,
            "Total Población que No Asiste pero Asistió": 2600,
            "Total Hombres que Asisten": 616,
            "Total Mujeres que Asisten": 649,
            "Total Hombres que Nunca Asisteron": 97,
            "Total Mujeres que Nunca Asisteron": 95,
            "Total Hombres que No Asisten pero Asistieron": 1267,
            "Total Mujeres que No Asisten pero Asistieron": 1333,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 65,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 113,
            "Poblacion Total que Asiste a Primario": 371,
            "Poblacion Total que Asiste a Secundario": 416,
            "Poblacion Total que Asiste a Terciario No Universitario": 57,
            "Poblacion Total que Asiste a Universitario de Grado": 221,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 22,
            "Población con Bajo Nivel Educativo": 321,
            "Mujeres con Bajo Nivel Educativo": 165,
            "Hombres con Bajo Nivel Educativo": 156,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2625,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1385,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1240,
            "Poblacion con Secundario Completo o mas": 1232,
            "Mujeres con Secundario Completo o mas": 699,
            "Hombres con Secundario Completo o mas": 533,
            "Poblacion con Superior Completo": 389,
            "Mujeres con Superior Completo": 255,
            "Hombres con Superior Completo": 134
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3169,
            "Población En Edad Laboral Ocupada": 1933,
            "Población En Edad Laboral Desocupada": 131,
            "Población En Edad Laboral Inactiva": 1105,
            "Hombres en Edad Laboral": 1519,
            "Hombres en Edad Laboral Ocupados": 1080,
            "Hombres en Edad Laboral Desocupados": 38,
            "Hombres en Edad Laboral Inactivos": 401,
            "Mujeres en Edad Laboral": 1650,
            "Mujeres en Edad Laboral Ocupadas": 853,
            "Mujeres en Edad Laboral Desocupadas": 93,
            "Mujeres en Edad Laboral Inactivas": 704,
            "Total Ocupados en Servicio Domestico": 178,
            "Total Ocupados en Empleada(o) u obrera(o)": 944,
            "Total Ocupados en Cuenta Propia": 585,
            "Total Ocupados en Patrón(a) o empleador(a)": 74,
            "Total Ocupados en Trabajador(a) familiar": 53,
            "Total Ocupados en Ignorado": 99,
            "Total Mujeres Ocupadas en Servicio Domestico": 175,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 370,
            "Total Mujeres Ocupadas en Cuenta Propia": 217,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 21,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 23,
            "Total Mujeres Ocupadas en Ignorado": 47,
            "Total Hombres Ocupados en Servicio Domestico": 3,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 574,
            "Total Hombres Ocupados en Cuenta Propia": 368,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 53,
            "Total Hombres Ocupados en Trabajador(a) familiar": 30,
            "Total Hombres Ocupados en Ignorado": 52,
            "Nini_Total": 8.528428093645484,
            "Nini_Femenino": 11.724137931034482,
            "Nini_Masculino": 5.51948051948052
          },
          "salud": {
            "Total Población": 4057,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2558,
            "Total Poblacion con Programas o planes estatales de salud": 243,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1257,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 511,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1513,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 534,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 93,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 145,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 404,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 837,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 16
          },
          "vulnerabilidad": {
            "Total Hogares": 1424,
            "NBI general": 50,
            "NBI Escolaridad": 8,
            "NBI Condiciones Sanitarias": 7,
            "NBI Hacinamiento": 32,
            "NBI Calidad de la vivienda": 2,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34793975286264,
              -33.09251825668252
            ],
            [
              -64.34603400855919,
              -33.094013088062155
            ],
            [
              -64.34367133151093,
              -33.09581324405149
            ],
            [
              -64.34137332819782,
              -33.09754942032918
            ],
            [
              -64.34007020398822,
              -33.09855405658385
            ],
            [
              -64.33966227526845,
              -33.09886853953803
            ],
            [
              -64.33885837069903,
              -33.09946157843422
            ],
            [
              -64.33902031878901,
              -33.09960571444857
            ],
            [
              -64.34011816477098,
              -33.10061180979782
            ],
            [
              -64.34121618537532,
              -33.101629651157495
            ],
            [
              -64.34450437543086,
              -33.1046804395772
            ],
            [
              -64.34665425598257,
              -33.106662560034124
            ],
            [
              -64.34673521305568,
              -33.10659797622246
            ],
            [
              -64.34757392818584,
              -33.10553356516558
            ],
            [
              -64.34682686094683,
              -33.10475972747681
            ],
            [
              -64.34799463795493,
              -33.103845701515255
            ],
            [
              -64.3492189595952,
              -33.10292635214733
            ],
            [
              -64.35277105514005,
              -33.100278138239915
            ],
            [
              -64.3532244752949,
              -33.10002359075272
            ],
            [
              -64.35316822499485,
              -33.10158649302304
            ],
            [
              -64.35538544815087,
              -33.09968059383913
            ],
            [
              -64.35346950095129,
              -33.09777504524236
            ],
            [
              -64.35348005501247,
              -33.096720217373665
            ],
            [
              -64.35231948448816,
              -33.09563279011269
            ],
            [
              -64.35037402746221,
              -33.09385487395949
            ],
            [
              -64.3490035204732,
              -33.092527005183335
            ],
            [
              -64.3489804150932,
              -33.09252731660708
            ],
            [
              -64.34834752667668,
              -33.092535845269616
            ],
            [
              -64.3482769122886,
              -33.09253279954169
            ],
            [
              -64.34793975286264,
              -33.09251825668252
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 9,
        "codvec": 38,
        "nombre": "Alto Privado Norte",
        "nombre_oficial": "Bo. Alto Privado Norte",
        "id_oficial": 38,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 701,
        "hogares": 222,
        "area_km2": 0.391,
        "center": [
          -33.094546,
          -64.354285
        ],
        "stats": {
          "demografia": {
            "Total Población": 701,
            "Total Población Femenina": 349,
            "Total Población Masculina": 352,
            "Total Hogares": 222,
            "Total Viviendas": 228,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 190,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 453,
            "Población de Adultos Mayores (65 años y más)": 58,
            "Pob >= 65": 58,
            "Pob < 15": 190,
            "Poblacion Femenina en %": 0.4978601997146933,
            "Poblacion Masculina en %": 0.5021398002853067,
            "Indice de Feminidad": 99.14772727272727,
            "Indice de Envejecimiento": 30.526315789473685
          },
          "habitacional": {
            "Total Hogares": 222,
            "Total Viviendas": 228,
            "Casa": 215,
            "Rancho": 6,
            "Casilla": 0,
            "Departamento": 6,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 97.36842105263158
          },
          "educacion": {
            "Total Población": 701,
            "Total Población que Asiste": 250,
            "Total Población que Nunca Asistió": 43,
            "Total Población que No Asiste pero Asistió": 408,
            "Total Hombres que Asisten": 128,
            "Total Mujeres que Asisten": 122,
            "Total Hombres que Nunca Asisteron": 23,
            "Total Mujeres que Nunca Asisteron": 20,
            "Total Hombres que No Asisten pero Asistieron": 202,
            "Total Mujeres que No Asisten pero Asistieron": 206,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 10,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 24,
            "Poblacion Total que Asiste a Primario": 97,
            "Poblacion Total que Asiste a Secundario": 84,
            "Poblacion Total que Asiste a Terciario No Universitario": 9,
            "Poblacion Total que Asiste a Universitario de Grado": 22,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 4,
            "Población con Bajo Nivel Educativo": 75,
            "Mujeres con Bajo Nivel Educativo": 38,
            "Hombres con Bajo Nivel Educativo": 37,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 408,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 214,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 194,
            "Poblacion con Secundario Completo o mas": 148,
            "Mujeres con Secundario Completo o mas": 91,
            "Hombres con Secundario Completo o mas": 57,
            "Poblacion con Superior Completo": 34,
            "Mujeres con Superior Completo": 23,
            "Hombres con Superior Completo": 11
          },
          "trabajo": {
            "Población Total en Edad Laboral": 498,
            "Población En Edad Laboral Ocupada": 320,
            "Población En Edad Laboral Desocupada": 23,
            "Población En Edad Laboral Inactiva": 155,
            "Hombres en Edad Laboral": 239,
            "Hombres en Edad Laboral Ocupados": 181,
            "Hombres en Edad Laboral Desocupados": 4,
            "Hombres en Edad Laboral Inactivos": 54,
            "Mujeres en Edad Laboral": 259,
            "Mujeres en Edad Laboral Ocupadas": 139,
            "Mujeres en Edad Laboral Desocupadas": 19,
            "Mujeres en Edad Laboral Inactivas": 101,
            "Total Ocupados en Servicio Domestico": 37,
            "Total Ocupados en Empleada(o) u obrera(o)": 157,
            "Total Ocupados en Cuenta Propia": 86,
            "Total Ocupados en Patrón(a) o empleador(a)": 12,
            "Total Ocupados en Trabajador(a) familiar": 8,
            "Total Ocupados en Ignorado": 20,
            "Total Mujeres Ocupadas en Servicio Domestico": 37,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 53,
            "Total Mujeres Ocupadas en Cuenta Propia": 33,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 6,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 4,
            "Total Mujeres Ocupadas en Ignorado": 6,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 104,
            "Total Hombres Ocupados en Cuenta Propia": 53,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 6,
            "Total Hombres Ocupados en Trabajador(a) familiar": 4,
            "Total Hombres Ocupados en Ignorado": 14,
            "Nini_Total": 6.862745098039216,
            "Nini_Femenino": 12,
            "Nini_Masculino": 1.9230769230769231
          },
          "salud": {
            "Total Población": 701,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 319,
            "Total Poblacion con Programas o planes estatales de salud": 63,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 319,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 70,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 194,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 55,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 25,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 37,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 130,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 187,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 2
          },
          "vulnerabilidad": {
            "Total Hogares": 222,
            "NBI general": 15,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 10,
            "NBI Calidad de la vivienda": 1,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3490035204732,
              -33.092527005183335
            ],
            [
              -64.35037402746221,
              -33.09385487395949
            ],
            [
              -64.35231948448816,
              -33.09563279011269
            ],
            [
              -64.35348005501247,
              -33.096720217373665
            ],
            [
              -64.35346950095129,
              -33.09777504524236
            ],
            [
              -64.35538544815087,
              -33.09968059383913
            ],
            [
              -64.35636336369369,
              -33.0983971602527
            ],
            [
              -64.35784015694014,
              -33.09592459673853
            ],
            [
              -64.35851589967737,
              -33.09489860664438
            ],
            [
              -64.35873783925716,
              -33.09434183314
            ],
            [
              -64.35929896890592,
              -33.092539346193945
            ],
            [
              -64.35929898230242,
              -33.09253916462234
            ],
            [
              -64.35435120812795,
              -33.092454811623696
            ],
            [
              -64.3534596783791,
              -33.09246686317867
            ],
            [
              -64.35122004822755,
              -33.09249710999897
            ],
            [
              -64.35071630831926,
              -33.092503907599756
            ],
            [
              -64.3490035204732,
              -33.092527005183335
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 11,
        "codvec": 41,
        "nombre": "Residencial Norte",
        "nombre_oficial": "Bo. Residencial Norte",
        "id_oficial": 41,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1573,
        "hogares": 627,
        "area_km2": 0.554,
        "center": [
          -33.097867,
          -64.322735
        ],
        "stats": {
          "demografia": {
            "Total Población": 1573,
            "Total Población Femenina": 817,
            "Total Población Masculina": 756,
            "Total Hogares": 627,
            "Total Viviendas": 692,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 298,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1089,
            "Población de Adultos Mayores (65 años y más)": 186,
            "Pob >= 65": 186,
            "Pob < 15": 298,
            "Poblacion Femenina en %": 0.5193897012078831,
            "Poblacion Masculina en %": 0.480610298792117,
            "Indice de Feminidad": 108.06878306878306,
            "Indice de Envejecimiento": 62.41610738255034
          },
          "habitacional": {
            "Total Hogares": 627,
            "Total Viviendas": 692,
            "Casa": 575,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 115,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.60693641618496
          },
          "educacion": {
            "Total Población": 1573,
            "Total Población que Asiste": 509,
            "Total Población que Nunca Asistió": 50,
            "Total Población que No Asiste pero Asistió": 1014,
            "Total Hombres que Asisten": 239,
            "Total Mujeres que Asisten": 270,
            "Total Hombres que Nunca Asisteron": 28,
            "Total Mujeres que Nunca Asisteron": 22,
            "Total Hombres que No Asisten pero Asistieron": 490,
            "Total Mujeres que No Asisten pero Asistieron": 524,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 29,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 33,
            "Poblacion Total que Asiste a Primario": 134,
            "Poblacion Total que Asiste a Secundario": 134,
            "Poblacion Total que Asiste a Terciario No Universitario": 30,
            "Poblacion Total que Asiste a Universitario de Grado": 131,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 18,
            "Población con Bajo Nivel Educativo": 59,
            "Mujeres con Bajo Nivel Educativo": 35,
            "Hombres con Bajo Nivel Educativo": 24,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1058,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 571,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 487,
            "Poblacion con Secundario Completo o mas": 696,
            "Mujeres con Secundario Completo o mas": 389,
            "Hombres con Secundario Completo o mas": 307,
            "Poblacion con Superior Completo": 301,
            "Mujeres con Superior Completo": 185,
            "Hombres con Superior Completo": 116
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1258,
            "Población En Edad Laboral Ocupada": 807,
            "Población En Edad Laboral Desocupada": 57,
            "Población En Edad Laboral Inactiva": 394,
            "Hombres en Edad Laboral": 589,
            "Hombres en Edad Laboral Ocupados": 433,
            "Hombres en Edad Laboral Desocupados": 20,
            "Hombres en Edad Laboral Inactivos": 136,
            "Mujeres en Edad Laboral": 668,
            "Mujeres en Edad Laboral Ocupadas": 374,
            "Mujeres en Edad Laboral Desocupadas": 36,
            "Mujeres en Edad Laboral Inactivas": 258,
            "Total Ocupados en Servicio Domestico": 49,
            "Total Ocupados en Empleada(o) u obrera(o)": 436,
            "Total Ocupados en Cuenta Propia": 246,
            "Total Ocupados en Patrón(a) o empleador(a)": 35,
            "Total Ocupados en Trabajador(a) familiar": 19,
            "Total Ocupados en Ignorado": 22,
            "Total Mujeres Ocupadas en Servicio Domestico": 49,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 194,
            "Total Mujeres Ocupadas en Cuenta Propia": 104,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 11,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 6,
            "Total Mujeres Ocupadas en Ignorado": 10,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 242,
            "Total Hombres Ocupados en Cuenta Propia": 142,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 24,
            "Total Hombres Ocupados en Trabajador(a) familiar": 13,
            "Total Hombres Ocupados en Ignorado": 12,
            "Nini_Total": 5.5045871559633035,
            "Nini_Femenino": 5.660377358490567,
            "Nini_Masculino": 5.357142857142857
          },
          "salud": {
            "Total Población": 1573,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1260,
            "Total Poblacion con Programas o planes estatales de salud": 32,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 281,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 273,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 807,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 180,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 11,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 20,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 69,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 208,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 4
          },
          "vulnerabilidad": {
            "Total Hogares": 627,
            "NBI general": 6,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 2,
            "NBI Calidad de la vivienda": 2,
            "NBI Capacidad de subsistencia": 0
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32764183701165,
              -33.09721922362679
            ],
            [
              -64.32653078396584,
              -33.09618761720955
            ],
            [
              -64.32544916597041,
              -33.0951836798538
            ],
            [
              -64.32542527611233,
              -33.095161505366406
            ],
            [
              -64.32369316717421,
              -33.09355210958592
            ],
            [
              -64.32329643150064,
              -33.09320045613995
            ],
            [
              -64.32327235370586,
              -33.093218762681445
            ],
            [
              -64.31589879382778,
              -33.09882437197632
            ],
            [
              -64.31606983590333,
              -33.098996274274654
            ],
            [
              -64.31804482675416,
              -33.100827296268655
            ],
            [
              -64.3182327792753,
              -33.10068561180368
            ],
            [
              -64.32042359131174,
              -33.10272075458861
            ],
            [
              -64.32159525325875,
              -33.10179683906666
            ],
            [
              -64.3228043814744,
              -33.10086914175078
            ],
            [
              -64.32403079174925,
              -33.09996054170838
            ],
            [
              -64.32644218113876,
              -33.09812069718186
            ],
            [
              -64.32764183701165,
              -33.09721922362679
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 12,
        "codvec": 9,
        "nombre": "Las Quintas",
        "nombre_oficial": "Bo. Las Quintas",
        "id_oficial": 9,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1952,
        "hogares": 671,
        "area_km2": 1.406,
        "center": [
          -33.102163,
          -64.362736
        ],
        "stats": {
          "demografia": {
            "Total Población": 1952,
            "Total Población Femenina": 1000,
            "Total Población Masculina": 952,
            "Total Hogares": 671,
            "Total Viviendas": 722,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 501,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1297,
            "Población de Adultos Mayores (65 años y más)": 154,
            "Pob >= 65": 154,
            "Pob < 15": 501,
            "Poblacion Femenina en %": 0.5122950819672131,
            "Poblacion Masculina en %": 0.48770491803278687,
            "Indice de Feminidad": 105.0420168067227,
            "Indice de Envejecimiento": 30.738522954091817
          },
          "habitacional": {
            "Total Hogares": 671,
            "Total Viviendas": 722,
            "Casa": 632,
            "Rancho": 2,
            "Casilla": 6,
            "Departamento": 80,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 92.93628808864266
          },
          "educacion": {
            "Total Población": 1952,
            "Total Población que Asiste": 683,
            "Total Población que Nunca Asistió": 97,
            "Total Población que No Asiste pero Asistió": 1172,
            "Total Hombres que Asisten": 327,
            "Total Mujeres que Asisten": 356,
            "Total Hombres que Nunca Asisteron": 50,
            "Total Mujeres que Nunca Asisteron": 47,
            "Total Hombres que No Asisten pero Asistieron": 575,
            "Total Mujeres que No Asisten pero Asistieron": 597,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 53,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 68,
            "Poblacion Total que Asiste a Primario": 217,
            "Poblacion Total que Asiste a Secundario": 231,
            "Poblacion Total que Asiste a Terciario No Universitario": 21,
            "Poblacion Total que Asiste a Universitario de Grado": 85,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 8,
            "Población con Bajo Nivel Educativo": 154,
            "Mujeres con Bajo Nivel Educativo": 69,
            "Hombres con Bajo Nivel Educativo": 85,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1154,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 595,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 559,
            "Poblacion con Secundario Completo o mas": 598,
            "Mujeres con Secundario Completo o mas": 328,
            "Hombres con Secundario Completo o mas": 270,
            "Poblacion con Superior Completo": 266,
            "Mujeres con Superior Completo": 157,
            "Hombres con Superior Completo": 109
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1414,
            "Población En Edad Laboral Ocupada": 946,
            "Población En Edad Laboral Desocupada": 78,
            "Población En Edad Laboral Inactiva": 390,
            "Hombres en Edad Laboral": 684,
            "Hombres en Edad Laboral Ocupados": 534,
            "Hombres en Edad Laboral Desocupados": 25,
            "Hombres en Edad Laboral Inactivos": 125,
            "Mujeres en Edad Laboral": 730,
            "Mujeres en Edad Laboral Ocupadas": 412,
            "Mujeres en Edad Laboral Desocupadas": 53,
            "Mujeres en Edad Laboral Inactivas": 265,
            "Total Ocupados en Servicio Domestico": 96,
            "Total Ocupados en Empleada(o) u obrera(o)": 454,
            "Total Ocupados en Cuenta Propia": 317,
            "Total Ocupados en Patrón(a) o empleador(a)": 35,
            "Total Ocupados en Trabajador(a) familiar": 21,
            "Total Ocupados en Ignorado": 23,
            "Total Mujeres Ocupadas en Servicio Domestico": 93,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 169,
            "Total Mujeres Ocupadas en Cuenta Propia": 120,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 8,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 9,
            "Total Mujeres Ocupadas en Ignorado": 13,
            "Total Hombres Ocupados en Servicio Domestico": 3,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 285,
            "Total Hombres Ocupados en Cuenta Propia": 197,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 27,
            "Total Hombres Ocupados en Trabajador(a) familiar": 12,
            "Total Hombres Ocupados en Ignorado": 10,
            "Nini_Total": 12.794612794612794,
            "Nini_Femenino": 16.129032258064516,
            "Nini_Masculino": 9.15492957746479
          },
          "salud": {
            "Total Población": 1952,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1155,
            "Total Poblacion con Programas o planes estatales de salud": 101,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 697,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 289,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 731,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 135,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 40,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 58,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 3,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 271,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 410,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 16
          },
          "vulnerabilidad": {
            "Total Hogares": 671,
            "NBI general": 36,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 7,
            "NBI Hacinamiento": 22,
            "NBI Calidad de la vivienda": 5,
            "NBI Capacidad de subsistencia": 4
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36059923837377,
              -33.094507624673916
            ],
            [
              -64.36040352202609,
              -33.09517998721971
            ],
            [
              -64.35993413327431,
              -33.095259383181315
            ],
            [
              -64.35781116740733,
              -33.10041979797676
            ],
            [
              -64.35729348097847,
              -33.1004687633802
            ],
            [
              -64.35667609688106,
              -33.10103556696252
            ],
            [
              -64.35690818360092,
              -33.10221000707418
            ],
            [
              -64.35632978617325,
              -33.10308737013251
            ],
            [
              -64.35598488618893,
              -33.10397357681455
            ],
            [
              -64.35596205780469,
              -33.10406719011612
            ],
            [
              -64.35731435998211,
              -33.103924618602214
            ],
            [
              -64.35840340522515,
              -33.10709427602742
            ],
            [
              -64.35884139794295,
              -33.10836127925564
            ],
            [
              -64.3627144947328,
              -33.10743820576344
            ],
            [
              -64.36490496697836,
              -33.106911589493805
            ],
            [
              -64.36642810983021,
              -33.106527363736156
            ],
            [
              -64.36792178687233,
              -33.10614377743145
            ],
            [
              -64.3694584498169,
              -33.1057783369403
            ],
            [
              -64.36943651902605,
              -33.10576399238615
            ],
            [
              -64.36903594416192,
              -33.10453167410087
            ],
            [
              -64.36882703098132,
              -33.10389381180843
            ],
            [
              -64.36861269738412,
              -33.103255285355786
            ],
            [
              -64.36818225788741,
              -33.10197233175988
            ],
            [
              -64.36759282771496,
              -33.100278087466855
            ],
            [
              -64.36729588217975,
              -33.099405297832305
            ],
            [
              -64.36669476780764,
              -33.0976778712022
            ],
            [
              -64.36642942597162,
              -33.09689774050778
            ],
            [
              -64.36059923837377,
              -33.094507624673916
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 13,
        "codvec": 39,
        "nombre": "Jardín",
        "nombre_oficial": "Bo. Jardín",
        "id_oficial": 39,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 5892,
        "hogares": 2209,
        "area_km2": 1.527,
        "center": [
          -33.106246,
          -64.32427
        ],
        "stats": {
          "demografia": {
            "Total Población": 5892,
            "Total Población Femenina": 3107,
            "Total Población Masculina": 2785,
            "Total Hogares": 2209,
            "Total Viviendas": 2399,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1175,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 4026,
            "Población de Adultos Mayores (65 años y más)": 691,
            "Pob >= 65": 691,
            "Pob < 15": 1175,
            "Poblacion Femenina en %": 0.5273251866938221,
            "Poblacion Masculina en %": 0.4726748133061779,
            "Indice de Feminidad": 111.56193895870736,
            "Indice de Envejecimiento": 58.808510638297875
          },
          "habitacional": {
            "Total Hogares": 2209,
            "Total Viviendas": 2399,
            "Casa": 1992,
            "Rancho": 2,
            "Casilla": 1,
            "Departamento": 399,
            "Pieza en inquilinato, hotel familiar o pensión": 5,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 92.08003334722801
          },
          "educacion": {
            "Total Población": 5892,
            "Total Población que Asiste": 1930,
            "Total Población que Nunca Asistió": 220,
            "Total Población que No Asiste pero Asistió": 3742,
            "Total Hombres que Asisten": 875,
            "Total Mujeres que Asisten": 1055,
            "Total Hombres que Nunca Asisteron": 110,
            "Total Mujeres que Nunca Asisteron": 110,
            "Total Hombres que No Asisten pero Asistieron": 1800,
            "Total Mujeres que No Asisten pero Asistieron": 1942,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 104,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 152,
            "Poblacion Total que Asiste a Primario": 532,
            "Poblacion Total que Asiste a Secundario": 594,
            "Poblacion Total que Asiste a Terciario No Universitario": 92,
            "Poblacion Total que Asiste a Universitario de Grado": 414,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 42,
            "Población con Bajo Nivel Educativo": 364,
            "Mujeres con Bajo Nivel Educativo": 187,
            "Hombres con Bajo Nivel Educativo": 177,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3840,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 2056,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1784,
            "Poblacion con Secundario Completo o mas": 2139,
            "Mujeres con Secundario Completo o mas": 1202,
            "Hombres con Secundario Completo o mas": 937,
            "Poblacion con Superior Completo": 802,
            "Mujeres con Superior Completo": 492,
            "Hombres con Superior Completo": 310
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4632,
            "Población En Edad Laboral Ocupada": 2948,
            "Población En Edad Laboral Desocupada": 235,
            "Población En Edad Laboral Inactiva": 1449,
            "Hombres en Edad Laboral": 2167,
            "Hombres en Edad Laboral Ocupados": 1583,
            "Hombres en Edad Laboral Desocupados": 87,
            "Hombres en Edad Laboral Inactivos": 497,
            "Mujeres en Edad Laboral": 2466,
            "Mujeres en Edad Laboral Ocupadas": 1365,
            "Mujeres en Edad Laboral Desocupadas": 149,
            "Mujeres en Edad Laboral Inactivas": 952,
            "Total Ocupados en Servicio Domestico": 276,
            "Total Ocupados en Empleada(o) u obrera(o)": 1493,
            "Total Ocupados en Cuenta Propia": 858,
            "Total Ocupados en Patrón(a) o empleador(a)": 148,
            "Total Ocupados en Trabajador(a) familiar": 78,
            "Total Ocupados en Ignorado": 95,
            "Total Mujeres Ocupadas en Servicio Domestico": 270,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 600,
            "Total Mujeres Ocupadas en Cuenta Propia": 369,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 48,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 34,
            "Total Mujeres Ocupadas en Ignorado": 44,
            "Total Hombres Ocupados en Servicio Domestico": 6,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 893,
            "Total Hombres Ocupados en Cuenta Propia": 489,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 100,
            "Total Hombres Ocupados en Trabajador(a) familiar": 44,
            "Total Hombres Ocupados en Ignorado": 51,
            "Nini_Total": 5.359179019384264,
            "Nini_Femenino": 6.23608017817372,
            "Nini_Masculino": 4.439252336448598
          },
          "salud": {
            "Total Población": 5892,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 4149,
            "Total Poblacion con Programas o planes estatales de salud": 234,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1510,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 907,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 2565,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 677,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 83,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 147,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 427,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1072,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 2209,
            "NBI general": 51,
            "NBI Escolaridad": 6,
            "NBI Condiciones Sanitarias": 10,
            "NBI Hacinamiento": 26,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 5
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32764183701165,
              -33.09721922362679
            ],
            [
              -64.32644218113876,
              -33.09812069718186
            ],
            [
              -64.32403079174925,
              -33.09996054170838
            ],
            [
              -64.3228043814744,
              -33.10086914175078
            ],
            [
              -64.32159525325875,
              -33.10179683906666
            ],
            [
              -64.32042359131174,
              -33.10272075458861
            ],
            [
              -64.318614581218,
              -33.1041068384593
            ],
            [
              -64.31679226284105,
              -33.10549250644654
            ],
            [
              -64.31623213803937,
              -33.10591354585187
            ],
            [
              -64.31571182311713,
              -33.10629753414404
            ],
            [
              -64.31398725352447,
              -33.10767960648329
            ],
            [
              -64.31472338686349,
              -33.10835775698998
            ],
            [
              -64.31613423445437,
              -33.10969470733344
            ],
            [
              -64.31637984221221,
              -33.10992744474549
            ],
            [
              -64.31817409834841,
              -33.111548853140576
            ],
            [
              -64.31903107002765,
              -33.11234931262751
            ],
            [
              -64.31987307907966,
              -33.113135775776946
            ],
            [
              -64.32048943585727,
              -33.113680126991106
            ],
            [
              -64.32053614444915,
              -33.11372137846763
            ],
            [
              -64.32338154072313,
              -33.11158630300747
            ],
            [
              -64.3239927004035,
              -33.11114214501179
            ],
            [
              -64.3244363142375,
              -33.11055446756081
            ],
            [
              -64.3249007501727,
              -33.10994163642127
            ],
            [
              -64.32548898946148,
              -33.109495020169405
            ],
            [
              -64.32551408152679,
              -33.10947573395458
            ],
            [
              -64.32788237557797,
              -33.10765536052934
            ],
            [
              -64.3278840686948,
              -33.107654060417644
            ],
            [
              -64.32848575605472,
              -33.107192032494275
            ],
            [
              -64.32904710347786,
              -33.106760974204015
            ],
            [
              -64.32907472418971,
              -33.10673976410742
            ],
            [
              -64.32938984749654,
              -33.1064974192518
            ],
            [
              -64.33029261394894,
              -33.10580313717434
            ],
            [
              -64.33030796104751,
              -33.105791334177276
            ],
            [
              -64.33140694660365,
              -33.104945781476694
            ],
            [
              -64.33353165491786,
              -33.10331535208678
            ],
            [
              -64.33392113675848,
              -33.10301523697133
            ],
            [
              -64.33386113069385,
              -33.10295877595387
            ],
            [
              -64.33201470465316,
              -33.10125565617016
            ],
            [
              -64.32873156402555,
              -33.09823099503789
            ],
            [
              -64.32764183701165,
              -33.09721922362679
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 14,
        "codvec": 17,
        "nombre": "Villa Dalcar",
        "nombre_oficial": "Bo. Villa Dalcar",
        "id_oficial": 17,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1324,
        "hogares": 467,
        "area_km2": 0.567,
        "center": [
          -33.104479,
          -64.374181
        ],
        "stats": {
          "demografia": {
            "Total Población": 1324,
            "Total Población Femenina": 672,
            "Total Población Masculina": 652,
            "Total Hogares": 467,
            "Total Viviendas": 498,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 263,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 918,
            "Población de Adultos Mayores (65 años y más)": 143,
            "Pob >= 65": 143,
            "Pob < 15": 263,
            "Poblacion Femenina en %": 0.5075528700906344,
            "Poblacion Masculina en %": 0.49244712990936557,
            "Indice de Feminidad": 103.06748466257669,
            "Indice de Envejecimiento": 54.372623574144484
          },
          "habitacional": {
            "Total Hogares": 467,
            "Total Viviendas": 498,
            "Casa": 470,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 26,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 93.77510040160642
          },
          "educacion": {
            "Total Población": 1324,
            "Total Población que Asiste": 457,
            "Total Población que Nunca Asistió": 36,
            "Total Población que No Asiste pero Asistió": 831,
            "Total Hombres que Asisten": 213,
            "Total Mujeres que Asisten": 244,
            "Total Hombres que Nunca Asisteron": 20,
            "Total Mujeres que Nunca Asisteron": 16,
            "Total Hombres que No Asisten pero Asistieron": 419,
            "Total Mujeres que No Asisten pero Asistieron": 412,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 31,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 31,
            "Poblacion Total que Asiste a Primario": 118,
            "Poblacion Total que Asiste a Secundario": 155,
            "Poblacion Total que Asiste a Terciario No Universitario": 25,
            "Poblacion Total que Asiste a Universitario de Grado": 82,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 15,
            "Población con Bajo Nivel Educativo": 70,
            "Mujeres con Bajo Nivel Educativo": 35,
            "Hombres con Bajo Nivel Educativo": 35,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 843,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 435,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 408,
            "Poblacion con Secundario Completo o mas": 571,
            "Mujeres con Secundario Completo o mas": 314,
            "Hombres con Secundario Completo o mas": 257,
            "Poblacion con Superior Completo": 284,
            "Mujeres con Superior Completo": 165,
            "Hombres con Superior Completo": 119
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1037,
            "Población En Edad Laboral Ocupada": 664,
            "Población En Edad Laboral Desocupada": 38,
            "Población En Edad Laboral Inactiva": 335,
            "Hombres en Edad Laboral": 499,
            "Hombres en Edad Laboral Ocupados": 363,
            "Hombres en Edad Laboral Desocupados": 17,
            "Hombres en Edad Laboral Inactivos": 119,
            "Mujeres en Edad Laboral": 538,
            "Mujeres en Edad Laboral Ocupadas": 301,
            "Mujeres en Edad Laboral Desocupadas": 21,
            "Mujeres en Edad Laboral Inactivas": 216,
            "Total Ocupados en Servicio Domestico": 38,
            "Total Ocupados en Empleada(o) u obrera(o)": 258,
            "Total Ocupados en Cuenta Propia": 276,
            "Total Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Ocupados en Trabajador(a) familiar": 21,
            "Total Ocupados en Ignorado": 23,
            "Total Mujeres Ocupadas en Servicio Domestico": 38,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 111,
            "Total Mujeres Ocupadas en Cuenta Propia": 120,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 13,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 8,
            "Total Mujeres Ocupadas en Ignorado": 11,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 147,
            "Total Hombres Ocupados en Cuenta Propia": 156,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 35,
            "Total Hombres Ocupados en Trabajador(a) familiar": 13,
            "Total Hombres Ocupados en Ignorado": 12,
            "Nini_Total": 5.0228310502283104,
            "Nini_Femenino": 3.4782608695652173,
            "Nini_Masculino": 6.730769230769231
          },
          "salud": {
            "Total Población": 1324,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1060,
            "Total Poblacion con Programas o planes estatales de salud": 50,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 214,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 259,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 663,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 138,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 19,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 28,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 3,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 60,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 151,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 3
          },
          "vulnerabilidad": {
            "Total Hogares": 467,
            "NBI general": 10,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 5,
            "NBI Calidad de la vivienda": 2,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3773278695988,
              -33.10390099201495
            ],
            [
              -64.37716679849679,
              -33.103458508283765
            ],
            [
              -64.37702924946213,
              -33.103134321801754
            ],
            [
              -64.37691132207613,
              -33.10289230285918
            ],
            [
              -64.37677038739285,
              -33.10263521063221
            ],
            [
              -64.37658782008559,
              -33.10233834350311
            ],
            [
              -64.37639167491263,
              -33.10204545786031
            ],
            [
              -64.37622391618825,
              -33.10181548380577
            ],
            [
              -64.37600562754943,
              -33.101557328384686
            ],
            [
              -64.37576199201406,
              -33.10128029311902
            ],
            [
              -64.37572263400904,
              -33.10124049310244
            ],
            [
              -64.37554291548318,
              -33.10105431386001
            ],
            [
              -64.37531437001583,
              -33.10084284289986
            ],
            [
              -64.37508244524241,
              -33.10064676718725
            ],
            [
              -64.37484819693348,
              -33.10045685974128
            ],
            [
              -64.3747521751418,
              -33.10038483553132
            ],
            [
              -64.37421658473367,
              -33.10053355722274
            ],
            [
              -64.3727212078177,
              -33.10087285618714
            ],
            [
              -64.37060841468892,
              -33.10137803035979
            ],
            [
              -64.36970201562025,
              -33.10159340964547
            ],
            [
              -64.36818225788741,
              -33.10197233175988
            ],
            [
              -64.36861269738412,
              -33.103255285355786
            ],
            [
              -64.36882703098132,
              -33.10389381180843
            ],
            [
              -64.36903594416192,
              -33.10453167410087
            ],
            [
              -64.36943651902605,
              -33.10576399238615
            ],
            [
              -64.3694584498169,
              -33.1057783369403
            ],
            [
              -64.36992604948449,
              -33.10706048851846
            ],
            [
              -64.37044293494489,
              -33.10832016156266
            ],
            [
              -64.37092611217828,
              -33.109613769582346
            ],
            [
              -64.37114966111065,
              -33.11018338642896
            ],
            [
              -64.37146465672612,
              -33.11058232662486
            ],
            [
              -64.37269278610783,
              -33.11001121465316
            ],
            [
              -64.3731066024936,
              -33.10960779404155
            ],
            [
              -64.3734095213622,
              -33.10910400811106
            ],
            [
              -64.37375208922263,
              -33.10859585164221
            ],
            [
              -64.37398979495654,
              -33.10825599408248
            ],
            [
              -64.37446404343626,
              -33.107651996735164
            ],
            [
              -64.37485119934568,
              -33.10715711023373
            ],
            [
              -64.3753829183449,
              -33.106493483497566
            ],
            [
              -64.3759971633041,
              -33.10572865715293
            ],
            [
              -64.37610553128184,
              -33.105636023167015
            ],
            [
              -64.37634650640598,
              -33.10535708336082
            ],
            [
              -64.3765344111609,
              -33.10512100689237
            ],
            [
              -64.37670603939428,
              -33.104890025876955
            ],
            [
              -64.37704269952607,
              -33.10445468243621
            ],
            [
              -64.37716995197344,
              -33.10437462042472
            ],
            [
              -64.37719925490222,
              -33.104367575790086
            ],
            [
              -64.37746740578015,
              -33.10430311002257
            ],
            [
              -64.37734115081787,
              -33.10393747706979
            ],
            [
              -64.3773278695988,
              -33.10390099201495
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 16,
        "codvec": 20,
        "nombre": "San Antonio de Padua",
        "nombre_oficial": "Bo. San Antonio de Padua",
        "id_oficial": 20,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2492,
        "hogares": 954,
        "area_km2": 0.483,
        "center": [
          -33.110701,
          -64.35671
        ],
        "stats": {
          "demografia": {
            "Total Población": 2492,
            "Total Población Femenina": 1304,
            "Total Población Masculina": 1188,
            "Total Hogares": 954,
            "Total Viviendas": 1089,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 436,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1797,
            "Población de Adultos Mayores (65 años y más)": 259,
            "Pob >= 65": 259,
            "Pob < 15": 436,
            "Poblacion Femenina en %": 0.5232744783306581,
            "Poblacion Masculina en %": 0.4767255216693419,
            "Indice de Feminidad": 109.76430976430977,
            "Indice de Envejecimiento": 59.403669724770644
          },
          "habitacional": {
            "Total Hogares": 954,
            "Total Viviendas": 1089,
            "Casa": 723,
            "Rancho": 3,
            "Casilla": 0,
            "Departamento": 359,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 87.60330578512396
          },
          "educacion": {
            "Total Población": 2492,
            "Total Población que Asiste": 792,
            "Total Población que Nunca Asistió": 98,
            "Total Población que No Asiste pero Asistió": 1602,
            "Total Hombres que Asisten": 370,
            "Total Mujeres que Asisten": 422,
            "Total Hombres que Nunca Asisteron": 40,
            "Total Mujeres que Nunca Asisteron": 58,
            "Total Hombres que No Asisten pero Asistieron": 777,
            "Total Mujeres que No Asisten pero Asistieron": 825,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 31,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 48,
            "Poblacion Total que Asiste a Primario": 191,
            "Poblacion Total que Asiste a Secundario": 242,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 215,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 15,
            "Población con Bajo Nivel Educativo": 192,
            "Mujeres con Bajo Nivel Educativo": 92,
            "Hombres con Bajo Nivel Educativo": 100,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1616,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 862,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 754,
            "Poblacion con Secundario Completo o mas": 895,
            "Mujeres con Secundario Completo o mas": 509,
            "Hombres con Secundario Completo o mas": 386,
            "Poblacion con Superior Completo": 359,
            "Mujeres con Superior Completo": 233,
            "Hombres con Superior Completo": 126
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2020,
            "Población En Edad Laboral Ocupada": 1278,
            "Población En Edad Laboral Desocupada": 89,
            "Población En Edad Laboral Inactiva": 653,
            "Hombres en Edad Laboral": 964,
            "Hombres en Edad Laboral Ocupados": 705,
            "Hombres en Edad Laboral Desocupados": 35,
            "Hombres en Edad Laboral Inactivos": 224,
            "Mujeres en Edad Laboral": 1056,
            "Mujeres en Edad Laboral Ocupadas": 573,
            "Mujeres en Edad Laboral Desocupadas": 54,
            "Mujeres en Edad Laboral Inactivas": 429,
            "Total Ocupados en Servicio Domestico": 104,
            "Total Ocupados en Empleada(o) u obrera(o)": 664,
            "Total Ocupados en Cuenta Propia": 380,
            "Total Ocupados en Patrón(a) o empleador(a)": 45,
            "Total Ocupados en Trabajador(a) familiar": 36,
            "Total Ocupados en Ignorado": 49,
            "Total Mujeres Ocupadas en Servicio Domestico": 99,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 283,
            "Total Mujeres Ocupadas en Cuenta Propia": 133,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 22,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 15,
            "Total Mujeres Ocupadas en Ignorado": 21,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 381,
            "Total Hombres Ocupados en Cuenta Propia": 247,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 23,
            "Total Hombres Ocupados en Trabajador(a) familiar": 21,
            "Total Hombres Ocupados en Ignorado": 28,
            "Nini_Total": 7.2727272727272725,
            "Nini_Femenino": 6.6350710900473935,
            "Nini_Masculino": 7.860262008733625
          },
          "salud": {
            "Total Población": 2492,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1685,
            "Total Poblacion con Programas o planes estatales de salud": 93,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 715,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 312,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1125,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 248,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 29,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 60,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 197,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 511,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 7
          },
          "vulnerabilidad": {
            "Total Hogares": 954,
            "NBI general": 24,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 14,
            "NBI Calidad de la vivienda": 5,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35596205780469,
              -33.10406719011612
            ],
            [
              -64.3558957953601,
              -33.10433891420046
            ],
            [
              -64.35580973587889,
              -33.10468144561572
            ],
            [
              -64.35526556435472,
              -33.10644725208943
            ],
            [
              -64.35486816061659,
              -33.10792712949377
            ],
            [
              -64.35451169168444,
              -33.10935832908616
            ],
            [
              -64.35424799611421,
              -33.11089578114155
            ],
            [
              -64.35376897951008,
              -33.111380442367675
            ],
            [
              -64.35381163184933,
              -33.111405709550674
            ],
            [
              -64.35384904285142,
              -33.112325811318186
            ],
            [
              -64.35392118201779,
              -33.113894251127235
            ],
            [
              -64.35384441293735,
              -33.114083084138095
            ],
            [
              -64.35337151951096,
              -33.11531850093197
            ],
            [
              -64.35535026389945,
              -33.11509539585354
            ],
            [
              -64.3553616994248,
              -33.11505866240372
            ],
            [
              -64.35610053483774,
              -33.11482157018069
            ],
            [
              -64.3563391321347,
              -33.11554479719883
            ],
            [
              -64.35713753096626,
              -33.11524582749673
            ],
            [
              -64.35772840265845,
              -33.11461454452731
            ],
            [
              -64.35803381899917,
              -33.11433784123315
            ],
            [
              -64.35891504566213,
              -33.113528883006325
            ],
            [
              -64.3601969462679,
              -33.11242981832626
            ],
            [
              -64.36018746796641,
              -33.11240282808768
            ],
            [
              -64.36011159067363,
              -33.11218676063277
            ],
            [
              -64.35967633725178,
              -33.11091901758777
            ],
            [
              -64.35949215857266,
              -33.11036073084686
            ],
            [
              -64.35925336155577,
              -33.109644830852396
            ],
            [
              -64.35904999746259,
              -33.10901097556291
            ],
            [
              -64.35884357197826,
              -33.10836756809484
            ],
            [
              -64.35884139794295,
              -33.10836127925564
            ],
            [
              -64.35840340522515,
              -33.10709427602742
            ],
            [
              -64.35731435998211,
              -33.103924618602214
            ],
            [
              -64.35596205780469,
              -33.10406719011612
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 18,
        "codvec": 33,
        "nombre": "La Agustina",
        "nombre_oficial": "Bo. La Agustina",
        "id_oficial": 33,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6043,
        "hogares": 2279,
        "area_km2": 1.345,
        "center": [
          -33.112725,
          -64.329213
        ],
        "stats": {
          "demografia": {
            "Total Población": 6043,
            "Total Población Femenina": 3127,
            "Total Población Masculina": 2916,
            "Total Hogares": 2279,
            "Total Viviendas": 2537,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1258,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 4070,
            "Población de Adultos Mayores (65 años y más)": 715,
            "Pob >= 65": 715,
            "Pob < 15": 1258,
            "Poblacion Femenina en %": 0.5174582161178223,
            "Poblacion Masculina en %": 0.4825417838821777,
            "Indice de Feminidad": 107.23593964334705,
            "Indice de Envejecimiento": 56.836248012718606
          },
          "habitacional": {
            "Total Hogares": 2279,
            "Total Viviendas": 2537,
            "Casa": 1842,
            "Rancho": 13,
            "Casilla": 1,
            "Departamento": 670,
            "Pieza en inquilinato, hotel familiar o pensión": 10,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 89.83050847457628
          },
          "educacion": {
            "Total Población": 6043,
            "Total Población que Asiste": 2046,
            "Total Población que Nunca Asistió": 230,
            "Total Población que No Asiste pero Asistió": 3767,
            "Total Hombres que Asisten": 957,
            "Total Mujeres que Asisten": 1089,
            "Total Hombres que Nunca Asisteron": 101,
            "Total Mujeres que Nunca Asisteron": 129,
            "Total Hombres que No Asisten pero Asistieron": 1858,
            "Total Mujeres que No Asisten pero Asistieron": 1909,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 126,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 160,
            "Poblacion Total que Asiste a Primario": 564,
            "Poblacion Total que Asiste a Secundario": 587,
            "Poblacion Total que Asiste a Terciario No Universitario": 98,
            "Poblacion Total que Asiste a Universitario de Grado": 445,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 66,
            "Población con Bajo Nivel Educativo": 363,
            "Mujeres con Bajo Nivel Educativo": 189,
            "Hombres con Bajo Nivel Educativo": 174,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3922,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 2061,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1861,
            "Poblacion con Secundario Completo o mas": 2354,
            "Mujeres con Secundario Completo o mas": 1277,
            "Hombres con Secundario Completo o mas": 1077,
            "Poblacion con Superior Completo": 944,
            "Mujeres con Superior Completo": 574,
            "Hombres con Superior Completo": 370
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4693,
            "Población En Edad Laboral Ocupada": 2948,
            "Población En Edad Laboral Desocupada": 237,
            "Población En Edad Laboral Inactiva": 1508,
            "Hombres en Edad Laboral": 2246,
            "Hombres en Edad Laboral Ocupados": 1630,
            "Hombres en Edad Laboral Desocupados": 95,
            "Hombres en Edad Laboral Inactivos": 521,
            "Mujeres en Edad Laboral": 2447,
            "Mujeres en Edad Laboral Ocupadas": 1318,
            "Mujeres en Edad Laboral Desocupadas": 142,
            "Mujeres en Edad Laboral Inactivas": 987,
            "Total Ocupados en Servicio Domestico": 232,
            "Total Ocupados en Empleada(o) u obrera(o)": 1519,
            "Total Ocupados en Cuenta Propia": 908,
            "Total Ocupados en Patrón(a) o empleador(a)": 126,
            "Total Ocupados en Trabajador(a) familiar": 81,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 225,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 624,
            "Total Mujeres Ocupadas en Cuenta Propia": 365,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 34,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 29,
            "Total Mujeres Ocupadas en Ignorado": 41,
            "Total Hombres Ocupados en Servicio Domestico": 7,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 895,
            "Total Hombres Ocupados en Cuenta Propia": 543,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 92,
            "Total Hombres Ocupados en Trabajador(a) familiar": 52,
            "Total Hombres Ocupados en Ignorado": 41,
            "Nini_Total": 6.60486674391657,
            "Nini_Femenino": 8.256880733944955,
            "Nini_Masculino": 4.918032786885246
          },
          "salud": {
            "Total Población": 6043,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 4223,
            "Total Poblacion con Programas o planes estatales de salud": 228,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1593,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 967,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 2565,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 690,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 74,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 146,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 8,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 473,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1102,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 18
          },
          "vulnerabilidad": {
            "Total Hogares": 2279,
            "NBI general": 75,
            "NBI Escolaridad": 7,
            "NBI Condiciones Sanitarias": 15,
            "NBI Hacinamiento": 38,
            "NBI Calidad de la vivienda": 12,
            "NBI Capacidad de subsistencia": 5
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32938984749654,
              -33.1064974192518
            ],
            [
              -64.32907472418971,
              -33.10673976410742
            ],
            [
              -64.32904710347786,
              -33.106760974204015
            ],
            [
              -64.32848575605472,
              -33.107192032494275
            ],
            [
              -64.3278840686948,
              -33.107654060417644
            ],
            [
              -64.32788237557797,
              -33.10765536052934
            ],
            [
              -64.32551408152679,
              -33.10947573395458
            ],
            [
              -64.32548898946148,
              -33.109495020169405
            ],
            [
              -64.3249007501727,
              -33.10994163642127
            ],
            [
              -64.3244363142375,
              -33.11055446756081
            ],
            [
              -64.3239927004035,
              -33.11114214501179
            ],
            [
              -64.32338154072313,
              -33.11158630300747
            ],
            [
              -64.32053614444915,
              -33.11372137846763
            ],
            [
              -64.32113302445701,
              -33.11424851799776
            ],
            [
              -64.32225485191192,
              -33.1152829107193
            ],
            [
              -64.32330229578561,
              -33.11627374836539
            ],
            [
              -64.32440579805369,
              -33.11717920958536
            ],
            [
              -64.325446602324,
              -33.11803319834515
            ],
            [
              -64.32615114195771,
              -33.11868777326099
            ],
            [
              -64.32941147660163,
              -33.12171670763128
            ],
            [
              -64.33088259182992,
              -33.120609623014204
            ],
            [
              -64.33207215282546,
              -33.119708177540936
            ],
            [
              -64.33207142154669,
              -33.119677526522786
            ],
            [
              -64.33329190963597,
              -33.118758502284145
            ],
            [
              -64.33377632169034,
              -33.11839694335252
            ],
            [
              -64.33418977085222,
              -33.1174525952087
            ],
            [
              -64.33536799140782,
              -33.11654533928266
            ],
            [
              -64.33657191553016,
              -33.115619588096386
            ],
            [
              -64.33657419349022,
              -33.115617860407305
            ],
            [
              -64.33777463107323,
              -33.114707389204696
            ],
            [
              -64.33777838458839,
              -33.114704445645266
            ],
            [
              -64.33274810156566,
              -33.11007636879536
            ],
            [
              -64.33189497805617,
              -33.1092770455179
            ],
            [
              -64.330590929605,
              -33.10810086230888
            ],
            [
              -64.3304772129649,
              -33.10800216962506
            ],
            [
              -64.33079705354358,
              -33.10774684012523
            ],
            [
              -64.33071635935738,
              -33.1076756293435
            ],
            [
              -64.33023116818039,
              -33.107245525050644
            ],
            [
              -64.32938984749654,
              -33.1064974192518
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 19,
        "codvec": 12,
        "nombre": "Buena Vista",
        "nombre_oficial": "Bo. Buena Vista",
        "id_oficial": 12,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4230,
        "hogares": 2036,
        "area_km2": 0.628,
        "center": [
          -33.115844,
          -64.359074
        ],
        "stats": {
          "demografia": {
            "Total Población": 4230,
            "Total Población Femenina": 2311,
            "Total Población Masculina": 1919,
            "Total Hogares": 2036,
            "Total Viviendas": 2565,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 605,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2886,
            "Población de Adultos Mayores (65 años y más)": 739,
            "Pob >= 65": 739,
            "Pob < 15": 605,
            "Poblacion Femenina en %": 0.5463356973995271,
            "Poblacion Masculina en %": 0.4536643026004728,
            "Indice de Feminidad": 120.42730588848359,
            "Indice de Envejecimiento": 122.14876033057851
          },
          "habitacional": {
            "Total Hogares": 2036,
            "Total Viviendas": 2565,
            "Casa": 1449,
            "Rancho": 4,
            "Casilla": 1,
            "Departamento": 1100,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 3,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 79.37621832358674
          },
          "educacion": {
            "Total Población": 4230,
            "Total Población que Asiste": 1287,
            "Total Población que Nunca Asistió": 133,
            "Total Población que No Asiste pero Asistió": 2810,
            "Total Hombres que Asisten": 586,
            "Total Mujeres que Asisten": 701,
            "Total Hombres que Nunca Asisteron": 64,
            "Total Mujeres que Nunca Asisteron": 69,
            "Total Hombres que No Asisten pero Asistieron": 1268,
            "Total Mujeres que No Asisten pero Asistieron": 1542,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 67,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 86,
            "Poblacion Total que Asiste a Primario": 270,
            "Poblacion Total que Asiste a Secundario": 294,
            "Poblacion Total que Asiste a Terciario No Universitario": 77,
            "Poblacion Total que Asiste a Universitario de Grado": 445,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 48,
            "Población con Bajo Nivel Educativo": 164,
            "Mujeres con Bajo Nivel Educativo": 88,
            "Hombres con Bajo Nivel Educativo": 76,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2974,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1672,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1302,
            "Poblacion con Secundario Completo o mas": 2036,
            "Mujeres con Secundario Completo o mas": 1174,
            "Hombres con Secundario Completo o mas": 862,
            "Poblacion con Superior Completo": 806,
            "Mujeres con Superior Completo": 525,
            "Hombres con Superior Completo": 281
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3578,
            "Población En Edad Laboral Ocupada": 2191,
            "Población En Edad Laboral Desocupada": 159,
            "Población En Edad Laboral Inactiva": 1228,
            "Hombres en Edad Laboral": 1585,
            "Hombres en Edad Laboral Ocupados": 1111,
            "Hombres en Edad Laboral Desocupados": 72,
            "Hombres en Edad Laboral Inactivos": 402,
            "Mujeres en Edad Laboral": 1992,
            "Mujeres en Edad Laboral Ocupadas": 1080,
            "Mujeres en Edad Laboral Desocupadas": 86,
            "Mujeres en Edad Laboral Inactivas": 826,
            "Total Ocupados en Servicio Domestico": 118,
            "Total Ocupados en Empleada(o) u obrera(o)": 1121,
            "Total Ocupados en Cuenta Propia": 730,
            "Total Ocupados en Patrón(a) o empleador(a)": 89,
            "Total Ocupados en Trabajador(a) familiar": 60,
            "Total Ocupados en Ignorado": 73,
            "Total Mujeres Ocupadas en Servicio Domestico": 115,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 524,
            "Total Mujeres Ocupadas en Cuenta Propia": 335,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 38,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 31,
            "Total Mujeres Ocupadas en Ignorado": 37,
            "Total Hombres Ocupados en Servicio Domestico": 3,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 597,
            "Total Hombres Ocupados en Cuenta Propia": 395,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 51,
            "Total Hombres Ocupados en Trabajador(a) familiar": 29,
            "Total Hombres Ocupados en Ignorado": 36,
            "Nini_Total": 5.846153846153846,
            "Nini_Femenino": 7.331378299120235,
            "Nini_Masculino": 4.207119741100324
          },
          "salud": {
            "Total Población": 4230,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3279,
            "Total Poblacion con Programas o planes estatales de salud": 116,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 835,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 535,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 2020,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 723,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 27,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 83,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 6,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 173,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 652,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 10
          },
          "vulnerabilidad": {
            "Total Hogares": 2036,
            "NBI general": 27,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 3,
            "NBI Hacinamiento": 8,
            "NBI Calidad de la vivienda": 12,
            "NBI Capacidad de subsistencia": 4
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36268780563141,
              -33.11493530736325
            ],
            [
              -64.3626822522928,
              -33.11494062018827
            ],
            [
              -64.36250664494216,
              -33.11445216049803
            ],
            [
              -64.36216349531075,
              -33.11346885163265
            ],
            [
              -64.36180501491644,
              -33.11243475025857
            ],
            [
              -64.36143488853176,
              -33.11139149275363
            ],
            [
              -64.3613954093213,
              -33.11142377684857
            ],
            [
              -64.36124331620599,
              -33.111547148406224
            ],
            [
              -64.36073020090534,
              -33.11196577778646
            ],
            [
              -64.36047726690026,
              -33.11217138956899
            ],
            [
              -64.36018746796641,
              -33.11240282808768
            ],
            [
              -64.3601969462679,
              -33.11242981832626
            ],
            [
              -64.35891504566213,
              -33.113528883006325
            ],
            [
              -64.35803381899917,
              -33.11433784123315
            ],
            [
              -64.35772840265845,
              -33.11461454452731
            ],
            [
              -64.35713753096626,
              -33.11524582749673
            ],
            [
              -64.3563391321347,
              -33.11554479719883
            ],
            [
              -64.35610053483774,
              -33.11482157018069
            ],
            [
              -64.3553616994248,
              -33.11505866240372
            ],
            [
              -64.35535026389945,
              -33.11509539585354
            ],
            [
              -64.35337151951096,
              -33.11531850093197
            ],
            [
              -64.35262380973738,
              -33.116585131876185
            ],
            [
              -64.35258577853814,
              -33.116649556204706
            ],
            [
              -64.35317883381398,
              -33.11852217664606
            ],
            [
              -64.35425690927721,
              -33.12189957152157
            ],
            [
              -64.35625795242964,
              -33.121419319295526
            ],
            [
              -64.35818966299288,
              -33.12094299033708
            ],
            [
              -64.35787835793042,
              -33.120052085102
            ],
            [
              -64.35774406007715,
              -33.119667740003905
            ],
            [
              -64.35774368433059,
              -33.1196666508711
            ],
            [
              -64.35926081047782,
              -33.119314020931114
            ],
            [
              -64.36075775118144,
              -33.11896108521383
            ],
            [
              -64.36229223455841,
              -33.118593253018695
            ],
            [
              -64.36381608775058,
              -33.11823165872381
            ],
            [
              -64.36381485670884,
              -33.1182273537176
            ],
            [
              -64.36315967207707,
              -33.11630669584891
            ],
            [
              -64.36269846774232,
              -33.11497119986886
            ],
            [
              -64.36268780563141,
              -33.11493530736325
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 20,
        "codvec": 18,
        "nombre": "Lomitas de Oro",
        "nombre_oficial": "Bo. Lomitas de Oro",
        "id_oficial": 18,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2550,
        "hogares": 1015,
        "area_km2": 0.449,
        "center": [
          -33.114631,
          -64.368398
        ],
        "stats": {
          "demografia": {
            "Total Población": 2550,
            "Total Población Femenina": 1382,
            "Total Población Masculina": 1168,
            "Total Hogares": 1015,
            "Total Viviendas": 1149,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 460,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1664,
            "Población de Adultos Mayores (65 años y más)": 426,
            "Pob >= 65": 426,
            "Pob < 15": 460,
            "Poblacion Femenina en %": 0.5419607843137255,
            "Poblacion Masculina en %": 0.45803921568627454,
            "Indice de Feminidad": 118.32191780821917,
            "Indice de Envejecimiento": 92.6086956521739
          },
          "habitacional": {
            "Total Hogares": 1015,
            "Total Viviendas": 1149,
            "Casa": 938,
            "Rancho": 2,
            "Casilla": 0,
            "Departamento": 204,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 2,
            "Hogares por vivienda": 88.33768494342907
          },
          "educacion": {
            "Total Población": 2550,
            "Total Población que Asiste": 767,
            "Total Población que Nunca Asistió": 86,
            "Total Población que No Asiste pero Asistió": 1697,
            "Total Hombres que Asisten": 348,
            "Total Mujeres que Asisten": 419,
            "Total Hombres que Nunca Asisteron": 40,
            "Total Mujeres que Nunca Asisteron": 46,
            "Total Hombres que No Asisten pero Asistieron": 780,
            "Total Mujeres que No Asisten pero Asistieron": 917,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 51,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 51,
            "Poblacion Total que Asiste a Primario": 206,
            "Poblacion Total que Asiste a Secundario": 232,
            "Poblacion Total que Asiste a Terciario No Universitario": 45,
            "Poblacion Total que Asiste a Universitario de Grado": 163,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 19,
            "Población con Bajo Nivel Educativo": 132,
            "Mujeres con Bajo Nivel Educativo": 73,
            "Hombres con Bajo Nivel Educativo": 59,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1749,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 964,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 785,
            "Poblacion con Secundario Completo o mas": 1065,
            "Mujeres con Secundario Completo o mas": 614,
            "Hombres con Secundario Completo o mas": 451,
            "Poblacion con Superior Completo": 398,
            "Mujeres con Superior Completo": 253,
            "Hombres con Superior Completo": 145
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2057,
            "Población En Edad Laboral Ocupada": 1256,
            "Población En Edad Laboral Desocupada": 95,
            "Población En Edad Laboral Inactiva": 706,
            "Hombres en Edad Laboral": 932,
            "Hombres en Edad Laboral Ocupados": 675,
            "Hombres en Edad Laboral Desocupados": 29,
            "Hombres en Edad Laboral Inactivos": 228,
            "Mujeres en Edad Laboral": 1126,
            "Mujeres en Edad Laboral Ocupadas": 581,
            "Mujeres en Edad Laboral Desocupadas": 66,
            "Mujeres en Edad Laboral Inactivas": 479,
            "Total Ocupados en Servicio Domestico": 81,
            "Total Ocupados en Empleada(o) u obrera(o)": 629,
            "Total Ocupados en Cuenta Propia": 432,
            "Total Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Ocupados en Trabajador(a) familiar": 38,
            "Total Ocupados en Ignorado": 28,
            "Total Mujeres Ocupadas en Servicio Domestico": 79,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 272,
            "Total Mujeres Ocupadas en Cuenta Propia": 186,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 14,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 16,
            "Total Mujeres Ocupadas en Ignorado": 14,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 357,
            "Total Hombres Ocupados en Cuenta Propia": 246,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 34,
            "Total Hombres Ocupados en Trabajador(a) familiar": 22,
            "Total Hombres Ocupados en Ignorado": 14,
            "Nini_Total": 4.105571847507331,
            "Nini_Femenino": 6.145251396648044,
            "Nini_Masculino": 1.8518518518518516
          },
          "salud": {
            "Total Población": 2550,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1974,
            "Total Poblacion con Programas o planes estatales de salud": 79,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 497,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 409,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1154,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 410,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 24,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 52,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 117,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 369,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 1015,
            "NBI general": 14,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 6,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36893037771999,
              -33.11175718228731
            ],
            [
              -64.36830997657401,
              -33.11204437829887
            ],
            [
              -64.36687095075878,
              -33.112700986998775
            ],
            [
              -64.3654424599806,
              -33.11335451506281
            ],
            [
              -64.3640221225465,
              -33.11400096649608
            ],
            [
              -64.3634356562708,
              -33.114219837972726
            ],
            [
              -64.36268780563141,
              -33.11493530736325
            ],
            [
              -64.36269846774232,
              -33.11497119986886
            ],
            [
              -64.36315967207707,
              -33.11630669584891
            ],
            [
              -64.36381485670884,
              -33.1182273537176
            ],
            [
              -64.3642594490502,
              -33.1195127685244
            ],
            [
              -64.36577157535247,
              -33.119140000976564
            ],
            [
              -64.36729870723762,
              -33.11878573017709
            ],
            [
              -64.36881363957848,
              -33.11841308569687
            ],
            [
              -64.3694040868164,
              -33.1182565593483
            ],
            [
              -64.37032225901,
              -33.118014698158625
            ],
            [
              -64.37106007638279,
              -33.117827267411805
            ],
            [
              -64.37178488457512,
              -33.11764241517908
            ],
            [
              -64.37182689795212,
              -33.11763220977612
            ],
            [
              -64.3705627079563,
              -33.11391791405545
            ],
            [
              -64.37046870535042,
              -33.113940792198406
            ],
            [
              -64.37027459469925,
              -33.11398800472091
            ],
            [
              -64.37017720456569,
              -33.11401161455146
            ],
            [
              -64.37007914492463,
              -33.11403523166834
            ],
            [
              -64.36988369493044,
              -33.11408245831421
            ],
            [
              -64.36975995736583,
              -33.114112555668214
            ],
            [
              -64.36974627729575,
              -33.11411552341032
            ],
            [
              -64.36969446847314,
              -33.11396987224262
            ],
            [
              -64.3696933943368,
              -33.113965376283026
            ],
            [
              -64.36962616260341,
              -33.113775098680165
            ],
            [
              -64.36956449224836,
              -33.11359800147026
            ],
            [
              -64.36954874762621,
              -33.11355422379336
            ],
            [
              -64.36950287024105,
              -33.11342400278032
            ],
            [
              -64.36945241427333,
              -33.11327918182177
            ],
            [
              -64.36943668288322,
              -33.11323624918796
            ],
            [
              -64.36938409641006,
              -33.113083563015486
            ],
            [
              -64.36940444456448,
              -33.11307883161833
            ],
            [
              -64.3693212119352,
              -33.11282815652128
            ],
            [
              -64.36927727369505,
              -33.112693406321476
            ],
            [
              -64.36920983413317,
              -33.11248960740727
            ],
            [
              -64.36912448072434,
              -33.11223163031956
            ],
            [
              -64.36909579534564,
              -33.11223842542416
            ],
            [
              -64.36893037771999,
              -33.11175718228731
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 21,
        "codvec": 34,
        "nombre": "Paraiso",
        "nombre_oficial": "Bo. Paraiso",
        "id_oficial": 34,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 114,
        "hogares": 39,
        "area_km2": 0.068,
        "center": [
          -33.114629,
          -64.319888
        ],
        "stats": {
          "demografia": {
            "Total Población": 114,
            "Total Población Femenina": 58,
            "Total Población Masculina": 56,
            "Total Hogares": 39,
            "Total Viviendas": 41,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 29,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 74,
            "Población de Adultos Mayores (65 años y más)": 11,
            "Pob >= 65": 11,
            "Pob < 15": 29,
            "Poblacion Femenina en %": 0.5087719298245614,
            "Poblacion Masculina en %": 0.49122807017543857,
            "Indice de Feminidad": 103.57142857142858,
            "Indice de Envejecimiento": 37.93103448275862
          },
          "habitacional": {
            "Total Hogares": 39,
            "Total Viviendas": 41,
            "Casa": 37,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 4,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.1219512195122
          },
          "educacion": {
            "Total Población": 114,
            "Total Población que Asiste": 37,
            "Total Población que Nunca Asistió": 5,
            "Total Población que No Asiste pero Asistió": 72,
            "Total Hombres que Asisten": 18,
            "Total Mujeres que Asisten": 19,
            "Total Hombres que Nunca Asisteron": 2,
            "Total Mujeres que Nunca Asisteron": 3,
            "Total Hombres que No Asisten pero Asistieron": 36,
            "Total Mujeres que No Asisten pero Asistieron": 36,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 2,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 4,
            "Poblacion Total que Asiste a Primario": 12,
            "Poblacion Total que Asiste a Secundario": 10,
            "Poblacion Total que Asiste a Terciario No Universitario": 1,
            "Poblacion Total que Asiste a Universitario de Grado": 7,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 1,
            "Población con Bajo Nivel Educativo": 4,
            "Mujeres con Bajo Nivel Educativo": 2,
            "Hombres con Bajo Nivel Educativo": 2,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 72,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 38,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 34,
            "Poblacion con Secundario Completo o mas": 44,
            "Mujeres con Secundario Completo o mas": 25,
            "Hombres con Secundario Completo o mas": 19,
            "Poblacion con Superior Completo": 17,
            "Mujeres con Superior Completo": 10,
            "Hombres con Superior Completo": 7
          },
          "trabajo": {
            "Población Total en Edad Laboral": 84,
            "Población En Edad Laboral Ocupada": 55,
            "Población En Edad Laboral Desocupada": 3,
            "Población En Edad Laboral Inactiva": 26,
            "Hombres en Edad Laboral": 40,
            "Hombres en Edad Laboral Ocupados": 31,
            "Hombres en Edad Laboral Desocupados": 1,
            "Hombres en Edad Laboral Inactivos": 8,
            "Mujeres en Edad Laboral": 45,
            "Mujeres en Edad Laboral Ocupadas": 24,
            "Mujeres en Edad Laboral Desocupadas": 3,
            "Mujeres en Edad Laboral Inactivas": 18,
            "Total Ocupados en Servicio Domestico": 4,
            "Total Ocupados en Empleada(o) u obrera(o)": 28,
            "Total Ocupados en Cuenta Propia": 17,
            "Total Ocupados en Patrón(a) o empleador(a)": 3,
            "Total Ocupados en Trabajador(a) familiar": 2,
            "Total Ocupados en Ignorado": 1,
            "Total Mujeres Ocupadas en Servicio Domestico": 4,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 11,
            "Total Mujeres Ocupadas en Cuenta Propia": 6,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 1,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 1,
            "Total Mujeres Ocupadas en Ignorado": 1,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 17,
            "Total Hombres Ocupados en Cuenta Propia": 11,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 2,
            "Total Hombres Ocupados en Trabajador(a) familiar": 1,
            "Total Hombres Ocupados en Ignorado": 0,
            "Nini_Total": 7.6923076923076925,
            "Nini_Femenino": 14.285714285714285,
            "Nini_Masculino": 0
          },
          "salud": {
            "Total Población": 114,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 77,
            "Total Poblacion con Programas o planes estatales de salud": 4,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 32,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 21,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 46,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 11,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 2,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 2,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 10,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 21,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 1
          },
          "vulnerabilidad": {
            "Total Hogares": 39,
            "NBI general": 1,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 0,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 0
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32048943585727,
              -33.113680126991106
            ],
            [
              -64.31987307907966,
              -33.113135775776946
            ],
            [
              -64.31903107002765,
              -33.11234931262751
            ],
            [
              -64.31899121436848,
              -33.11680528712603
            ],
            [
              -64.32045238922106,
              -33.11812573275979
            ],
            [
              -64.32048943585727,
              -33.113680126991106
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 22,
        "codvec": 26,
        "nombre": "Nueva Argentina",
        "nombre_oficial": "Bo. Nueva Argentina",
        "id_oficial": 26,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3696,
        "hogares": 1038,
        "area_km2": 1.055,
        "center": [
          -33.130503,
          -64.315279
        ],
        "stats": {
          "demografia": {
            "Total Población": 3696,
            "Total Población Femenina": 1878,
            "Total Población Masculina": 1818,
            "Total Hogares": 1038,
            "Total Viviendas": 1071,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1075,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2305,
            "Población de Adultos Mayores (65 años y más)": 316,
            "Pob >= 65": 316,
            "Pob < 15": 1075,
            "Poblacion Femenina en %": 0.5081168831168831,
            "Poblacion Masculina en %": 0.49188311688311687,
            "Indice de Feminidad": 103.30033003300329,
            "Indice de Envejecimiento": 29.3953488372093
          },
          "habitacional": {
            "Total Hogares": 1038,
            "Total Viviendas": 1071,
            "Casa": 1056,
            "Rancho": 6,
            "Casilla": 0,
            "Departamento": 6,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 96.9187675070028
          },
          "educacion": {
            "Total Población": 3696,
            "Total Población que Asiste": 1295,
            "Total Población que Nunca Asistió": 290,
            "Total Población que No Asiste pero Asistió": 2111,
            "Total Hombres que Asisten": 604,
            "Total Mujeres que Asisten": 691,
            "Total Hombres que Nunca Asisteron": 147,
            "Total Mujeres que Nunca Asisteron": 143,
            "Total Hombres que No Asisten pero Asistieron": 1067,
            "Total Mujeres que No Asisten pero Asistieron": 1044,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 73,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 115,
            "Poblacion Total que Asiste a Primario": 496,
            "Poblacion Total que Asiste a Secundario": 500,
            "Poblacion Total que Asiste a Terciario No Universitario": 31,
            "Poblacion Total que Asiste a Universitario de Grado": 71,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 9,
            "Población con Bajo Nivel Educativo": 400,
            "Mujeres con Bajo Nivel Educativo": 196,
            "Hombres con Bajo Nivel Educativo": 204,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1996,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1014,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 982,
            "Poblacion con Secundario Completo o mas": 456,
            "Mujeres con Secundario Completo o mas": 277,
            "Hombres con Secundario Completo o mas": 179,
            "Poblacion con Superior Completo": 62,
            "Mujeres con Superior Completo": 42,
            "Hombres con Superior Completo": 20
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2555,
            "Población En Edad Laboral Ocupada": 1531,
            "Población En Edad Laboral Desocupada": 168,
            "Población En Edad Laboral Inactiva": 856,
            "Hombres en Edad Laboral": 1237,
            "Hombres en Edad Laboral Ocupados": 914,
            "Hombres en Edad Laboral Desocupados": 52,
            "Hombres en Edad Laboral Inactivos": 271,
            "Mujeres en Edad Laboral": 1320,
            "Mujeres en Edad Laboral Ocupadas": 617,
            "Mujeres en Edad Laboral Desocupadas": 117,
            "Mujeres en Edad Laboral Inactivas": 586,
            "Total Ocupados en Servicio Domestico": 206,
            "Total Ocupados en Empleada(o) u obrera(o)": 789,
            "Total Ocupados en Cuenta Propia": 391,
            "Total Ocupados en Patrón(a) o empleador(a)": 60,
            "Total Ocupados en Trabajador(a) familiar": 38,
            "Total Ocupados en Ignorado": 47,
            "Total Mujeres Ocupadas en Servicio Domestico": 204,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 232,
            "Total Mujeres Ocupadas en Cuenta Propia": 128,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 12,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 13,
            "Total Mujeres Ocupadas en Ignorado": 28,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 557,
            "Total Hombres Ocupados en Cuenta Propia": 263,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Hombres Ocupados en Trabajador(a) familiar": 25,
            "Total Hombres Ocupados en Ignorado": 19,
            "Nini_Total": 12.779552715654951,
            "Nini_Femenino": 17.10914454277286,
            "Nini_Masculino": 7.665505226480835
          },
          "salud": {
            "Total Población": 3696,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1578,
            "Total Poblacion con Programas o planes estatales de salud": 280,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1838,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 432,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 852,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 294,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 108,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 168,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 3,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 742,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1077,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 19
          },
          "vulnerabilidad": {
            "Total Hogares": 1038,
            "NBI general": 85,
            "NBI Escolaridad": 9,
            "NBI Condiciones Sanitarias": 16,
            "NBI Hacinamiento": 57,
            "NBI Calidad de la vivienda": 3,
            "NBI Capacidad de subsistencia": 14
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3184432860704,
              -33.12976008048363
            ],
            [
              -64.31787741910075,
              -33.129568400906685
            ],
            [
              -64.31739291088066,
              -33.129662961806936
            ],
            [
              -64.31691144063034,
              -33.12979155972687
            ],
            [
              -64.31635703087628,
              -33.129950738639764
            ],
            [
              -64.31591109992544,
              -33.12991712000343
            ],
            [
              -64.31553145852538,
              -33.12974651618465
            ],
            [
              -64.31500163377217,
              -33.12951787244464
            ],
            [
              -64.31416278183232,
              -33.12927119231798
            ],
            [
              -64.31360904786386,
              -33.128966134988445
            ],
            [
              -64.31321587524775,
              -33.128736042294676
            ],
            [
              -64.31275602169545,
              -33.12827667212585
            ],
            [
              -64.31252814952786,
              -33.12792984579662
            ],
            [
              -64.31237125289593,
              -33.12742043412243
            ],
            [
              -64.31235309265513,
              -33.127220458391996
            ],
            [
              -64.31238496971767,
              -33.12698162575886
            ],
            [
              -64.31249320091413,
              -33.12677180073772
            ],
            [
              -64.3125553784856,
              -33.12652838996241
            ],
            [
              -64.31250185238248,
              -33.12616269089863
            ],
            [
              -64.31245192639933,
              -33.12552864479076
            ],
            [
              -64.31225340940506,
              -33.12494301145331
            ],
            [
              -64.31190649455218,
              -33.12441856453835
            ],
            [
              -64.31104046594213,
              -33.12309455735599
            ],
            [
              -64.31103891777974,
              -33.123220968767164
            ],
            [
              -64.31102976805238,
              -33.12396807050588
            ],
            [
              -64.3116304555533,
              -33.126338367561836
            ],
            [
              -64.3116519561412,
              -33.12952127003252
            ],
            [
              -64.31173678141168,
              -33.142049141640506
            ],
            [
              -64.31401722709303,
              -33.141557132750975
            ],
            [
              -64.31867864155794,
              -33.14047235295216
            ],
            [
              -64.32020099836737,
              -33.14010749856968
            ],
            [
              -64.32170387255809,
              -33.13976328128269
            ],
            [
              -64.3213078039679,
              -33.13847175063047
            ],
            [
              -64.3204777294061,
              -33.13592731874251
            ],
            [
              -64.3200447966678,
              -33.13463250208213
            ],
            [
              -64.31930247771596,
              -33.13480470496932
            ],
            [
              -64.31887846334348,
              -33.1335249117383
            ],
            [
              -64.31963098280603,
              -33.133339106588004
            ],
            [
              -64.31935751453672,
              -33.13250682293679
            ],
            [
              -64.3184432860704,
              -33.12976008048363
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 23,
        "codvec": 27,
        "nombre": "Quintitas Golf",
        "nombre_oficial": "Bo. Quintitas Golf",
        "id_oficial": 27,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1789,
        "hogares": 578,
        "area_km2": 0.865,
        "center": [
          -33.108977,
          -64.381416
        ],
        "stats": {
          "demografia": {
            "Total Población": 1789,
            "Total Población Femenina": 916,
            "Total Población Masculina": 873,
            "Total Hogares": 578,
            "Total Viviendas": 625,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 402,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1175,
            "Población de Adultos Mayores (65 años y más)": 212,
            "Pob >= 65": 212,
            "Pob < 15": 402,
            "Poblacion Femenina en %": 0.5120178870877585,
            "Poblacion Masculina en %": 0.4879821129122415,
            "Indice de Feminidad": 104.92554410080184,
            "Indice de Envejecimiento": 52.736318407960205
          },
          "habitacional": {
            "Total Hogares": 578,
            "Total Viviendas": 625,
            "Casa": 583,
            "Rancho": 1,
            "Casilla": 1,
            "Departamento": 39,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 92.47999999999999
          },
          "educacion": {
            "Total Población": 1789,
            "Total Población que Asiste": 577,
            "Total Población que Nunca Asistió": 109,
            "Total Población que No Asiste pero Asistió": 1103,
            "Total Hombres que Asisten": 286,
            "Total Mujeres que Asisten": 291,
            "Total Hombres que Nunca Asisteron": 43,
            "Total Mujeres que Nunca Asisteron": 66,
            "Total Hombres que No Asisten pero Asistieron": 544,
            "Total Mujeres que No Asisten pero Asistieron": 559,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 38,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 44,
            "Poblacion Total que Asiste a Primario": 197,
            "Poblacion Total que Asiste a Secundario": 195,
            "Poblacion Total que Asiste a Terciario No Universitario": 29,
            "Poblacion Total que Asiste a Universitario de Grado": 68,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 173,
            "Mujeres con Bajo Nivel Educativo": 81,
            "Hombres con Bajo Nivel Educativo": 92,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1102,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 572,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 530,
            "Poblacion con Secundario Completo o mas": 519,
            "Mujeres con Secundario Completo o mas": 305,
            "Hombres con Secundario Completo o mas": 214,
            "Poblacion con Superior Completo": 200,
            "Mujeres con Superior Completo": 123,
            "Hombres con Superior Completo": 77
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1348,
            "Población En Edad Laboral Ocupada": 843,
            "Población En Edad Laboral Desocupada": 58,
            "Población En Edad Laboral Inactiva": 447,
            "Hombres en Edad Laboral": 652,
            "Hombres en Edad Laboral Ocupados": 466,
            "Hombres en Edad Laboral Desocupados": 20,
            "Hombres en Edad Laboral Inactivos": 166,
            "Mujeres en Edad Laboral": 696,
            "Mujeres en Edad Laboral Ocupadas": 377,
            "Mujeres en Edad Laboral Desocupadas": 38,
            "Mujeres en Edad Laboral Inactivas": 281,
            "Total Ocupados en Servicio Domestico": 125,
            "Total Ocupados en Empleada(o) u obrera(o)": 355,
            "Total Ocupados en Cuenta Propia": 270,
            "Total Ocupados en Patrón(a) o empleador(a)": 51,
            "Total Ocupados en Trabajador(a) familiar": 23,
            "Total Ocupados en Ignorado": 19,
            "Total Mujeres Ocupadas en Servicio Domestico": 123,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 129,
            "Total Mujeres Ocupadas en Cuenta Propia": 94,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 9,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 11,
            "Total Mujeres Ocupadas en Ignorado": 11,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 226,
            "Total Hombres Ocupados en Cuenta Propia": 176,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 42,
            "Total Hombres Ocupados en Trabajador(a) familiar": 12,
            "Total Hombres Ocupados en Ignorado": 8,
            "Nini_Total": 11.228070175438596,
            "Nini_Femenino": 14.285714285714285,
            "Nini_Masculino": 7.971014492753622
          },
          "salud": {
            "Total Población": 1789,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1274,
            "Total Poblacion con Programas o planes estatales de salud": 70,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 445,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 352,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 718,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 204,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 25,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 45,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 118,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 320,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 7
          },
          "vulnerabilidad": {
            "Total Hogares": 578,
            "NBI general": 23,
            "NBI Escolaridad": 4,
            "NBI Condiciones Sanitarias": 3,
            "NBI Hacinamiento": 14,
            "NBI Calidad de la vivienda": 2,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.38606459198424,
              -33.10182371786565
            ],
            [
              -64.38311531329171,
              -33.10251579170854
            ],
            [
              -64.37797204585827,
              -33.10373827650807
            ],
            [
              -64.3773278695988,
              -33.10390099201495
            ],
            [
              -64.37734115081787,
              -33.10393747706979
            ],
            [
              -64.37746740578015,
              -33.10430311002257
            ],
            [
              -64.37751118888568,
              -33.1044299046213
            ],
            [
              -64.37769567151373,
              -33.104968154316275
            ],
            [
              -64.37788025600179,
              -33.10551215015142
            ],
            [
              -64.37817283392357,
              -33.10638065742097
            ],
            [
              -64.37831774528016,
              -33.10683297803604
            ],
            [
              -64.37839331290101,
              -33.107063303982024
            ],
            [
              -64.37866509584315,
              -33.10787608286205
            ],
            [
              -64.37898561054728,
              -33.10883884567221
            ],
            [
              -64.37924700176359,
              -33.1096006662812
            ],
            [
              -64.37936957577153,
              -33.10997293124718
            ],
            [
              -64.37962104781889,
              -33.110713357691225
            ],
            [
              -64.37974683983484,
              -33.111086930097144
            ],
            [
              -64.3799817889413,
              -33.111792596305044
            ],
            [
              -64.38015719315342,
              -33.11231180006512
            ],
            [
              -64.38043931995387,
              -33.11315046803629
            ],
            [
              -64.38063129978508,
              -33.11371147850755
            ],
            [
              -64.38083357268081,
              -33.11433670090749
            ],
            [
              -64.3809333658483,
              -33.11463763008004
            ],
            [
              -64.38102997386873,
              -33.11488400334306
            ],
            [
              -64.38119872090122,
              -33.115392717986865
            ],
            [
              -64.3817033171981,
              -33.115277848617815
            ],
            [
              -64.38181533795319,
              -33.11525234721645
            ],
            [
              -64.3839697017284,
              -33.11476180882358
            ],
            [
              -64.38593297387719,
              -33.11428770017259
            ],
            [
              -64.38591255903972,
              -33.110162264673036
            ],
            [
              -64.38591255556341,
              -33.11016156202212
            ],
            [
              -64.3859098750513,
              -33.10879250776933
            ],
            [
              -64.38593142941681,
              -33.10850027339053
            ],
            [
              -64.3859430734586,
              -33.108342402705205
            ],
            [
              -64.38598018155486,
              -33.10783928584251
            ],
            [
              -64.38600321530132,
              -33.10559757406033
            ],
            [
              -64.38606036632419,
              -33.105595152156525
            ],
            [
              -64.38606459198424,
              -33.10182371786565
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 24,
        "codvec": 11,
        "nombre": "Golf",
        "nombre_oficial": "Bo. Golf",
        "id_oficial": 11,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4310,
        "hogares": 1498,
        "area_km2": 1.448,
        "center": [
          -33.112526,
          -64.37469
        ],
        "stats": {
          "demografia": {
            "Total Población": 4310,
            "Total Población Femenina": 2218,
            "Total Población Masculina": 2092,
            "Total Hogares": 1498,
            "Total Viviendas": 1613,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 900,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2803,
            "Población de Adultos Mayores (65 años y más)": 607,
            "Pob >= 65": 607,
            "Pob < 15": 900,
            "Poblacion Femenina en %": 0.5146171693735498,
            "Poblacion Masculina en %": 0.4853828306264501,
            "Indice de Feminidad": 106.02294455066921,
            "Indice de Envejecimiento": 67.44444444444444
          },
          "habitacional": {
            "Total Hogares": 1498,
            "Total Viviendas": 1613,
            "Casa": 1486,
            "Rancho": 4,
            "Casilla": 0,
            "Departamento": 117,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 3,
            "Hogares por vivienda": 92.87042777433354
          },
          "educacion": {
            "Total Población": 4310,
            "Total Población que Asiste": 1366,
            "Total Población que Nunca Asistió": 186,
            "Total Población que No Asiste pero Asistió": 2758,
            "Total Hombres que Asisten": 662,
            "Total Mujeres que Asisten": 704,
            "Total Hombres que Nunca Asisteron": 92,
            "Total Mujeres que Nunca Asisteron": 94,
            "Total Hombres que No Asisten pero Asistieron": 1338,
            "Total Mujeres que No Asisten pero Asistieron": 1420,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 93,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 113,
            "Poblacion Total que Asiste a Primario": 413,
            "Poblacion Total que Asiste a Secundario": 462,
            "Poblacion Total que Asiste a Terciario No Universitario": 64,
            "Poblacion Total que Asiste a Universitario de Grado": 206,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 15,
            "Población con Bajo Nivel Educativo": 368,
            "Mujeres con Bajo Nivel Educativo": 201,
            "Hombres con Bajo Nivel Educativo": 167,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2752,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1462,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1290,
            "Poblacion con Secundario Completo o mas": 1249,
            "Mujeres con Secundario Completo o mas": 718,
            "Hombres con Secundario Completo o mas": 531,
            "Poblacion con Superior Completo": 391,
            "Mujeres con Superior Completo": 247,
            "Hombres con Superior Completo": 144
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3352,
            "Población En Edad Laboral Ocupada": 2033,
            "Población En Edad Laboral Desocupada": 170,
            "Población En Edad Laboral Inactiva": 1149,
            "Hombres en Edad Laboral": 1593,
            "Hombres en Edad Laboral Ocupados": 1142,
            "Hombres en Edad Laboral Desocupados": 58,
            "Hombres en Edad Laboral Inactivos": 393,
            "Mujeres en Edad Laboral": 1759,
            "Mujeres en Edad Laboral Ocupadas": 891,
            "Mujeres en Edad Laboral Desocupadas": 112,
            "Mujeres en Edad Laboral Inactivas": 756,
            "Total Ocupados en Servicio Domestico": 208,
            "Total Ocupados en Empleada(o) u obrera(o)": 963,
            "Total Ocupados en Cuenta Propia": 649,
            "Total Ocupados en Patrón(a) o empleador(a)": 89,
            "Total Ocupados en Trabajador(a) familiar": 54,
            "Total Ocupados en Ignorado": 70,
            "Total Mujeres Ocupadas en Servicio Domestico": 203,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 343,
            "Total Mujeres Ocupadas en Cuenta Propia": 258,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 27,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 25,
            "Total Mujeres Ocupadas en Ignorado": 35,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 620,
            "Total Hombres Ocupados en Cuenta Propia": 391,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 62,
            "Total Hombres Ocupados en Trabajador(a) familiar": 29,
            "Total Hombres Ocupados en Ignorado": 35,
            "Nini_Total": 7.446808510638298,
            "Nini_Femenino": 9.174311926605505,
            "Nini_Masculino": 5.740181268882175
          },
          "salud": {
            "Total Población": 4310,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2874,
            "Total Poblacion con Programas o planes estatales de salud": 228,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1208,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 653,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1643,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 578,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 84,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 135,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 9,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 362,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 825,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 21
          },
          "vulnerabilidad": {
            "Total Hogares": 1498,
            "NBI general": 52,
            "NBI Escolaridad": 7,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 37,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37746740578015,
              -33.10430311002257
            ],
            [
              -64.37719925490222,
              -33.104367575790086
            ],
            [
              -64.37716995197344,
              -33.10437462042472
            ],
            [
              -64.37704269952607,
              -33.10445468243621
            ],
            [
              -64.37670603939428,
              -33.104890025876955
            ],
            [
              -64.3765344111609,
              -33.10512100689237
            ],
            [
              -64.37634650640598,
              -33.10535708336082
            ],
            [
              -64.37610553128184,
              -33.105636023167015
            ],
            [
              -64.3759971633041,
              -33.10572865715293
            ],
            [
              -64.3753829183449,
              -33.106493483497566
            ],
            [
              -64.37485119934568,
              -33.10715711023373
            ],
            [
              -64.37446404343626,
              -33.107651996735164
            ],
            [
              -64.37398979495654,
              -33.10825599408248
            ],
            [
              -64.37375208922263,
              -33.10859585164221
            ],
            [
              -64.3734095213622,
              -33.10910400811106
            ],
            [
              -64.3731066024936,
              -33.10960779404155
            ],
            [
              -64.37269278610783,
              -33.11001121465316
            ],
            [
              -64.37146465672612,
              -33.11058232662486
            ],
            [
              -64.3713956754894,
              -33.11061440411469
            ],
            [
              -64.37103209893222,
              -33.110784165345606
            ],
            [
              -64.37014569859446,
              -33.11119457190607
            ],
            [
              -64.36966765806575,
              -33.11141587419622
            ],
            [
              -64.36893037771999,
              -33.11175718228731
            ],
            [
              -64.36909579534564,
              -33.11223842542416
            ],
            [
              -64.36912448072434,
              -33.11223163031956
            ],
            [
              -64.36920983413317,
              -33.11248960740727
            ],
            [
              -64.36927727369505,
              -33.112693406321476
            ],
            [
              -64.3693212119352,
              -33.11282815652128
            ],
            [
              -64.36940444456448,
              -33.11307883161833
            ],
            [
              -64.36938409641006,
              -33.113083563015486
            ],
            [
              -64.36943668288322,
              -33.11323624918796
            ],
            [
              -64.36945241427333,
              -33.11327918182177
            ],
            [
              -64.36950287024105,
              -33.11342400278032
            ],
            [
              -64.36954874762621,
              -33.11355422379336
            ],
            [
              -64.36956449224836,
              -33.11359800147026
            ],
            [
              -64.36962616260341,
              -33.113775098680165
            ],
            [
              -64.3696933943368,
              -33.113965376283026
            ],
            [
              -64.36969446847314,
              -33.11396987224262
            ],
            [
              -64.36974627729575,
              -33.11411552341032
            ],
            [
              -64.36975995736583,
              -33.114112555668214
            ],
            [
              -64.36988369493044,
              -33.11408245831421
            ],
            [
              -64.37007914492463,
              -33.11403523166834
            ],
            [
              -64.37017720456569,
              -33.11401161455146
            ],
            [
              -64.37027459469925,
              -33.11398800472091
            ],
            [
              -64.37046870535042,
              -33.113940792198406
            ],
            [
              -64.3705627079563,
              -33.11391791405545
            ],
            [
              -64.37182689795212,
              -33.11763220977612
            ],
            [
              -64.371846673052,
              -33.117627406232195
            ],
            [
              -64.37227129416276,
              -33.11894890125547
            ],
            [
              -64.37268851999228,
              -33.12026246634006
            ],
            [
              -64.3723189763945,
              -33.120335923822616
            ],
            [
              -64.37274781973524,
              -33.12161715938007
            ],
            [
              -64.37312791323795,
              -33.122718122820814
            ],
            [
              -64.37356400446544,
              -33.12397622882008
            ],
            [
              -64.3754808121604,
              -33.123591610983
            ],
            [
              -64.37700117735835,
              -33.12328015712374
            ],
            [
              -64.378554073283,
              -33.12296644037454
            ],
            [
              -64.37931336906523,
              -33.12281328247005
            ],
            [
              -64.38010976446257,
              -33.12265263567521
            ],
            [
              -64.38162212866187,
              -33.12233798626271
            ],
            [
              -64.38162979223617,
              -33.12233640291991
            ],
            [
              -64.37941239184333,
              -33.115811705609985
            ],
            [
              -64.38079953484954,
              -33.11548358947839
            ],
            [
              -64.38094227152635,
              -33.115451096790075
            ],
            [
              -64.38119872090122,
              -33.115392717986865
            ],
            [
              -64.38102997386873,
              -33.11488400334306
            ],
            [
              -64.3809333658483,
              -33.11463763008004
            ],
            [
              -64.38083357268081,
              -33.11433670090749
            ],
            [
              -64.38063129978508,
              -33.11371147850755
            ],
            [
              -64.38043931995387,
              -33.11315046803629
            ],
            [
              -64.38015719315342,
              -33.11231180006512
            ],
            [
              -64.3799817889413,
              -33.111792596305044
            ],
            [
              -64.37974683983484,
              -33.111086930097144
            ],
            [
              -64.37962104781889,
              -33.110713357691225
            ],
            [
              -64.37936957577153,
              -33.10997293124718
            ],
            [
              -64.37924700176359,
              -33.1096006662812
            ],
            [
              -64.37898561054728,
              -33.10883884567221
            ],
            [
              -64.37866509584315,
              -33.10787608286205
            ],
            [
              -64.37839331290101,
              -33.107063303982024
            ],
            [
              -64.37831774528016,
              -33.10683297803604
            ],
            [
              -64.37817283392357,
              -33.10638065742097
            ],
            [
              -64.37788025600179,
              -33.10551215015142
            ],
            [
              -64.37769567151373,
              -33.104968154316275
            ],
            [
              -64.37751118888568,
              -33.1044299046213
            ],
            [
              -64.37746740578015,
              -33.10430311002257
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 25,
        "codvec": 47,
        "nombre": "Villa Golf",
        "nombre_oficial": "Bo. Villa Golf",
        "id_oficial": 47,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1083,
        "hogares": 390,
        "area_km2": 1.125,
        "center": [
          -33.115952,
          -64.389387
        ],
        "stats": {
          "demografia": {
            "Total Población": 1083,
            "Total Población Femenina": 538,
            "Total Población Masculina": 545,
            "Total Hogares": 390,
            "Total Viviendas": 430,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 180,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 764,
            "Población de Adultos Mayores (65 años y más)": 139,
            "Pob >= 65": 139,
            "Pob < 15": 180,
            "Poblacion Femenina en %": 0.4967682363804247,
            "Poblacion Masculina en %": 0.5032317636195752,
            "Indice de Feminidad": 98.71559633027523,
            "Indice de Envejecimiento": 77.22222222222223
          },
          "habitacional": {
            "Total Hogares": 390,
            "Total Viviendas": 430,
            "Casa": 427,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 3,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.69767441860465
          },
          "educacion": {
            "Total Población": 1083,
            "Total Población que Asiste": 364,
            "Total Población que Nunca Asistió": 21,
            "Total Población que No Asiste pero Asistió": 698,
            "Total Hombres que Asisten": 203,
            "Total Mujeres que Asisten": 161,
            "Total Hombres que Nunca Asisteron": 9,
            "Total Mujeres que Nunca Asisteron": 12,
            "Total Hombres que No Asisten pero Asistieron": 334,
            "Total Mujeres que No Asisten pero Asistieron": 364,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 21,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 20,
            "Poblacion Total que Asiste a Primario": 84,
            "Poblacion Total que Asiste a Secundario": 102,
            "Poblacion Total que Asiste a Terciario No Universitario": 8,
            "Poblacion Total que Asiste a Universitario de Grado": 118,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 11,
            "Población con Bajo Nivel Educativo": 17,
            "Mujeres con Bajo Nivel Educativo": 9,
            "Hombres con Bajo Nivel Educativo": 8,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 735,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 379,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 356,
            "Poblacion con Secundario Completo o mas": 668,
            "Mujeres con Secundario Completo o mas": 353,
            "Hombres con Secundario Completo o mas": 315,
            "Poblacion con Superior Completo": 447,
            "Mujeres con Superior Completo": 243,
            "Hombres con Superior Completo": 204
          },
          "trabajo": {
            "Población Total en Edad Laboral": 885,
            "Población En Edad Laboral Ocupada": 600,
            "Población En Edad Laboral Desocupada": 7,
            "Población En Edad Laboral Inactiva": 278,
            "Hombres en Edad Laboral": 449,
            "Hombres en Edad Laboral Ocupados": 333,
            "Hombres en Edad Laboral Desocupados": 1,
            "Hombres en Edad Laboral Inactivos": 115,
            "Mujeres en Edad Laboral": 437,
            "Mujeres en Edad Laboral Ocupadas": 267,
            "Mujeres en Edad Laboral Desocupadas": 6,
            "Mujeres en Edad Laboral Inactivas": 164,
            "Total Ocupados en Servicio Domestico": 8,
            "Total Ocupados en Empleada(o) u obrera(o)": 135,
            "Total Ocupados en Cuenta Propia": 316,
            "Total Ocupados en Patrón(a) o empleador(a)": 97,
            "Total Ocupados en Trabajador(a) familiar": 20,
            "Total Ocupados en Ignorado": 24,
            "Total Mujeres Ocupadas en Servicio Domestico": 8,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 73,
            "Total Mujeres Ocupadas en Cuenta Propia": 138,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 30,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 7,
            "Total Mujeres Ocupadas en Ignorado": 11,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 62,
            "Total Hombres Ocupados en Cuenta Propia": 178,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 67,
            "Total Hombres Ocupados en Trabajador(a) familiar": 13,
            "Total Hombres Ocupados en Ignorado": 13,
            "Nini_Total": 3.571428571428571,
            "Nini_Femenino": 4.477611940298507,
            "Nini_Masculino": 2.9702970297029703
          },
          "salud": {
            "Total Población": 1083,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1024,
            "Total Poblacion con Programas o planes estatales de salud": 23,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 36,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 226,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 661,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 138,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 4,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 18,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 5,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 31,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 0
          },
          "vulnerabilidad": {
            "Total Hogares": 390,
            "NBI general": 2,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 0,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 0
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3859430734586,
              -33.108342402705205
            ],
            [
              -64.38593142941681,
              -33.10850027339053
            ],
            [
              -64.3859098750513,
              -33.10879250776933
            ],
            [
              -64.38591255556341,
              -33.11016156202212
            ],
            [
              -64.38591255903972,
              -33.110162264673036
            ],
            [
              -64.38593297387719,
              -33.11428770017259
            ],
            [
              -64.38593350210368,
              -33.11565652039288
            ],
            [
              -64.38589837957821,
              -33.11689722854309
            ],
            [
              -64.38589473598302,
              -33.11702593835255
            ],
            [
              -64.3858946958507,
              -33.11702915016613
            ],
            [
              -64.3858770724321,
              -33.118439573862155
            ],
            [
              -64.38584198623745,
              -33.119841627583625
            ],
            [
              -64.38586057607597,
              -33.12142911291888
            ],
            [
              -64.38586059921546,
              -33.12143065459502
            ],
            [
              -64.3858726356259,
              -33.12224448851506
            ],
            [
              -64.38587579917684,
              -33.12244333099249
            ],
            [
              -64.39216389895118,
              -33.122526625401896
            ],
            [
              -64.39216395353775,
              -33.122117019178475
            ],
            [
              -64.39216400293779,
              -33.12174678470812
            ],
            [
              -64.39216403466249,
              -33.12150924687329
            ],
            [
              -64.3921640647837,
              -33.121283878900506
            ],
            [
              -64.39216409492617,
              -33.1210585109198
            ],
            [
              -64.39216412508995,
              -33.120833142931176
            ],
            [
              -64.39216415527501,
              -33.120607774934754
            ],
            [
              -64.39216418548133,
              -33.12038240693029
            ],
            [
              -64.39216421570897,
              -33.12015703891791
            ],
            [
              -64.3921642447475,
              -33.11994068562453
            ],
            [
              -64.39216427259451,
              -33.11973334704176
            ],
            [
              -64.392164299999,
              -33.11952943408292
            ],
            [
              -64.39216430045953,
              -33.119526008452176
            ],
            [
              -64.39216440117787,
              -33.118777696427536
            ],
            [
              -64.3921644197164,
              -33.118640149414105
            ],
            [
              -64.39216444840841,
              -33.118427384302095
            ],
            [
              -64.39220651241556,
              -33.11841118995864
            ],
            [
              -64.39508474689457,
              -33.11812210921788
            ],
            [
              -64.39560435431602,
              -33.11778356205811
            ],
            [
              -64.39602468385516,
              -33.11745514068043
            ],
            [
              -64.39333423870058,
              -33.11276761697447
            ],
            [
              -64.3927119190746,
              -33.10801776913552
            ],
            [
              -64.38976527265835,
              -33.108096871940575
            ],
            [
              -64.38845077815344,
              -33.10811796921369
            ],
            [
              -64.38765672254789,
              -33.10813296002746
            ],
            [
              -64.38701609150843,
              -33.108134029672804
            ],
            [
              -64.38674093558276,
              -33.108149307846446
            ],
            [
              -64.38648629358336,
              -33.10817899571634
            ],
            [
              -64.38633027113502,
              -33.10821246010516
            ],
            [
              -64.38607924175624,
              -33.10828846592268
            ],
            [
              -64.3859430734586,
              -33.108342402705205
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 26,
        "codvec": 37,
        "nombre": "Las Delicias",
        "nombre_oficial": "Bo. Las Delicias",
        "id_oficial": 37,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3075,
        "hogares": 865,
        "area_km2": 0.707,
        "center": [
          -33.121373,
          -64.323725
        ],
        "stats": {
          "demografia": {
            "Total Población": 3075,
            "Total Población Femenina": 1548,
            "Total Población Masculina": 1527,
            "Total Hogares": 865,
            "Total Viviendas": 896,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1059,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1874,
            "Población de Adultos Mayores (65 años y más)": 142,
            "Pob >= 65": 142,
            "Pob < 15": 1059,
            "Poblacion Femenina en %": 0.5034146341463415,
            "Poblacion Masculina en %": 0.49658536585365853,
            "Indice de Feminidad": 101.37524557956779,
            "Indice de Envejecimiento": 13.408876298394713
          },
          "habitacional": {
            "Total Hogares": 865,
            "Total Viviendas": 896,
            "Casa": 841,
            "Rancho": 8,
            "Casilla": 5,
            "Departamento": 27,
            "Pieza en inquilinato, hotel familiar o pensión": 7,
            "Local no construido para habitación ocupado": 7,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 96.54017857142857
          },
          "educacion": {
            "Total Población": 3075,
            "Total Población que Asiste": 1144,
            "Total Población que Nunca Asistió": 271,
            "Total Población que No Asiste pero Asistió": 1660,
            "Total Hombres que Asisten": 561,
            "Total Mujeres que Asisten": 583,
            "Total Hombres que Nunca Asisteron": 131,
            "Total Mujeres que Nunca Asisteron": 140,
            "Total Hombres que No Asisten pero Asistieron": 835,
            "Total Mujeres que No Asisten pero Asistieron": 825,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 62,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 133,
            "Poblacion Total que Asiste a Primario": 479,
            "Poblacion Total que Asiste a Secundario": 397,
            "Poblacion Total que Asiste a Terciario No Universitario": 17,
            "Poblacion Total que Asiste a Universitario de Grado": 52,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 4,
            "Población con Bajo Nivel Educativo": 340,
            "Mujeres con Bajo Nivel Educativo": 162,
            "Hombres con Bajo Nivel Educativo": 178,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1492,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 763,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 729,
            "Poblacion con Secundario Completo o mas": 376,
            "Mujeres con Secundario Completo o mas": 221,
            "Hombres con Secundario Completo o mas": 155,
            "Poblacion con Superior Completo": 86,
            "Mujeres con Superior Completo": 53,
            "Hombres con Superior Completo": 33
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1943,
            "Población En Edad Laboral Ocupada": 1231,
            "Población En Edad Laboral Desocupada": 105,
            "Población En Edad Laboral Inactiva": 607,
            "Hombres en Edad Laboral": 944,
            "Hombres en Edad Laboral Ocupados": 752,
            "Hombres en Edad Laboral Desocupados": 28,
            "Hombres en Edad Laboral Inactivos": 164,
            "Mujeres en Edad Laboral": 1000,
            "Mujeres en Edad Laboral Ocupadas": 479,
            "Mujeres en Edad Laboral Desocupadas": 78,
            "Mujeres en Edad Laboral Inactivas": 443,
            "Total Ocupados en Servicio Domestico": 149,
            "Total Ocupados en Empleada(o) u obrera(o)": 638,
            "Total Ocupados en Cuenta Propia": 349,
            "Total Ocupados en Patrón(a) o empleador(a)": 39,
            "Total Ocupados en Trabajador(a) familiar": 28,
            "Total Ocupados en Ignorado": 28,
            "Total Mujeres Ocupadas en Servicio Domestico": 147,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 162,
            "Total Mujeres Ocupadas en Cuenta Propia": 130,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 13,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 13,
            "Total Mujeres Ocupadas en Ignorado": 14,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 476,
            "Total Hombres Ocupados en Cuenta Propia": 219,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 26,
            "Total Hombres Ocupados en Trabajador(a) familiar": 15,
            "Total Hombres Ocupados en Ignorado": 14,
            "Nini_Total": 20.99236641221374,
            "Nini_Femenino": 28.000000000000004,
            "Nini_Masculino": 13.253012048192772
          },
          "salud": {
            "Total Población": 3075,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 836,
            "Total Poblacion con Programas o planes estatales de salud": 408,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1831,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 256,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 464,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 116,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 181,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 224,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 3,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 794,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1014,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 23
          },
          "vulnerabilidad": {
            "Total Hogares": 865,
            "NBI general": 143,
            "NBI Escolaridad": 6,
            "NBI Condiciones Sanitarias": 12,
            "NBI Hacinamiento": 96,
            "NBI Calidad de la vivienda": 21,
            "NBI Capacidad de subsistencia": 18
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32053614444915,
              -33.11372137846763
            ],
            [
              -64.32048943585727,
              -33.113680126991106
            ],
            [
              -64.32045238922106,
              -33.11812573275979
            ],
            [
              -64.32040565932209,
              -33.1181522325988
            ],
            [
              -64.32033130776571,
              -33.12425548938888
            ],
            [
              -64.32032541648904,
              -33.125216697573244
            ],
            [
              -64.32031269736325,
              -33.12682619535204
            ],
            [
              -64.32060906864476,
              -33.126603502225464
            ],
            [
              -64.32097357854799,
              -33.12693684839603
            ],
            [
              -64.32129206743684,
              -33.12723142236806
            ],
            [
              -64.32171728177299,
              -33.12762289729575
            ],
            [
              -64.3228915551423,
              -33.12668980152263
            ],
            [
              -64.32410771648021,
              -33.12580574630755
            ],
            [
              -64.3253232589265,
              -33.12488208880648
            ],
            [
              -64.32654548974904,
              -33.12394788596904
            ],
            [
              -64.32774000479726,
              -33.123032313174555
            ],
            [
              -64.32834616573078,
              -33.123589199707695
            ],
            [
              -64.32944272443667,
              -33.1225984554669
            ],
            [
              -64.32993653398056,
              -33.12221631751721
            ],
            [
              -64.32988152310693,
              -33.12215336804171
            ],
            [
              -64.32941147660163,
              -33.12171670763128
            ],
            [
              -64.32615114195771,
              -33.11868777326099
            ],
            [
              -64.325446602324,
              -33.11803319834515
            ],
            [
              -64.32440579805369,
              -33.11717920958536
            ],
            [
              -64.32330229578561,
              -33.11627374836539
            ],
            [
              -64.32225485191192,
              -33.1152829107193
            ],
            [
              -64.32113302445701,
              -33.11424851799776
            ],
            [
              -64.32053614444915,
              -33.11372137846763
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 27,
        "codvec": 28,
        "nombre": "San Pablo",
        "nombre_oficial": "Bo. San Pablo",
        "id_oficial": 28,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 982,
        "hogares": 319,
        "area_km2": 0.393,
        "center": [
          -33.117697,
          -64.383916
        ],
        "stats": {
          "demografia": {
            "Total Población": 982,
            "Total Población Femenina": 493,
            "Total Población Masculina": 489,
            "Total Hogares": 319,
            "Total Viviendas": 344,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 218,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 650,
            "Población de Adultos Mayores (65 años y más)": 114,
            "Pob >= 65": 114,
            "Pob < 15": 218,
            "Poblacion Femenina en %": 0.5020366598778004,
            "Poblacion Masculina en %": 0.4979633401221996,
            "Indice de Feminidad": 100.81799591002046,
            "Indice de Envejecimiento": 52.293577981651374
          },
          "habitacional": {
            "Total Hogares": 319,
            "Total Viviendas": 344,
            "Casa": 309,
            "Rancho": 3,
            "Casilla": 0,
            "Departamento": 18,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 11,
            "Hogares por vivienda": 92.73255813953489
          },
          "educacion": {
            "Total Población": 982,
            "Total Población que Asiste": 323,
            "Total Población que Nunca Asistió": 63,
            "Total Población que No Asiste pero Asistió": 596,
            "Total Hombres que Asisten": 157,
            "Total Mujeres que Asisten": 166,
            "Total Hombres que Nunca Asisteron": 38,
            "Total Mujeres que Nunca Asisteron": 25,
            "Total Hombres que No Asisten pero Asistieron": 295,
            "Total Mujeres que No Asisten pero Asistieron": 301,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 16,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 26,
            "Poblacion Total que Asiste a Primario": 105,
            "Poblacion Total que Asiste a Secundario": 124,
            "Poblacion Total que Asiste a Terciario No Universitario": 15,
            "Poblacion Total que Asiste a Universitario de Grado": 35,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 2,
            "Población con Bajo Nivel Educativo": 109,
            "Mujeres con Bajo Nivel Educativo": 50,
            "Hombres con Bajo Nivel Educativo": 59,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 605,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 311,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 294,
            "Poblacion con Secundario Completo o mas": 197,
            "Mujeres con Secundario Completo o mas": 121,
            "Hombres con Secundario Completo o mas": 76,
            "Poblacion con Superior Completo": 45,
            "Mujeres con Superior Completo": 30,
            "Hombres con Superior Completo": 15
          },
          "trabajo": {
            "Población Total en Edad Laboral": 750,
            "Población En Edad Laboral Ocupada": 440,
            "Población En Edad Laboral Desocupada": 39,
            "Población En Edad Laboral Inactiva": 271,
            "Hombres en Edad Laboral": 358,
            "Hombres en Edad Laboral Ocupados": 260,
            "Hombres en Edad Laboral Desocupados": 15,
            "Hombres en Edad Laboral Inactivos": 83,
            "Mujeres en Edad Laboral": 391,
            "Mujeres en Edad Laboral Ocupadas": 180,
            "Mujeres en Edad Laboral Desocupadas": 23,
            "Mujeres en Edad Laboral Inactivas": 188,
            "Total Ocupados en Servicio Domestico": 65,
            "Total Ocupados en Empleada(o) u obrera(o)": 199,
            "Total Ocupados en Cuenta Propia": 131,
            "Total Ocupados en Patrón(a) o empleador(a)": 14,
            "Total Ocupados en Trabajador(a) familiar": 16,
            "Total Ocupados en Ignorado": 15,
            "Total Mujeres Ocupadas en Servicio Domestico": 63,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 53,
            "Total Mujeres Ocupadas en Cuenta Propia": 49,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 3,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 6,
            "Total Mujeres Ocupadas en Ignorado": 6,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 146,
            "Total Hombres Ocupados en Cuenta Propia": 82,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 11,
            "Total Hombres Ocupados en Trabajador(a) familiar": 10,
            "Total Hombres Ocupados en Ignorado": 9,
            "Nini_Total": 13.291139240506327,
            "Nini_Femenino": 18.6046511627907,
            "Nini_Masculino": 6.944444444444445
          },
          "salud": {
            "Total Población": 982,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 539,
            "Total Poblacion con Programas o planes estatales de salud": 88,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 356,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 134,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 297,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 109,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 32,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 55,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 112,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 240,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 4
          },
          "vulnerabilidad": {
            "Total Hogares": 319,
            "NBI general": 28,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 3,
            "NBI Hacinamiento": 10,
            "NBI Calidad de la vivienda": 14,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.38593297387719,
              -33.11428770017259
            ],
            [
              -64.3839697017284,
              -33.11476180882358
            ],
            [
              -64.38181533795319,
              -33.11525234721645
            ],
            [
              -64.3817033171981,
              -33.115277848617815
            ],
            [
              -64.38119872090122,
              -33.115392717986865
            ],
            [
              -64.38094227152635,
              -33.115451096790075
            ],
            [
              -64.38079953484954,
              -33.11548358947839
            ],
            [
              -64.37941239184333,
              -33.115811705609985
            ],
            [
              -64.38162979223617,
              -33.12233640291991
            ],
            [
              -64.38318768957878,
              -33.12201452060076
            ],
            [
              -64.38397325328772,
              -33.121845484108746
            ],
            [
              -64.38467426846191,
              -33.12169266010239
            ],
            [
              -64.38586059921546,
              -33.12143065459502
            ],
            [
              -64.38586057607597,
              -33.12142911291888
            ],
            [
              -64.38584198623745,
              -33.119841627583625
            ],
            [
              -64.3858770724321,
              -33.118439573862155
            ],
            [
              -64.3858946958507,
              -33.11702915016613
            ],
            [
              -64.38589473598302,
              -33.11702593835255
            ],
            [
              -64.38589837957821,
              -33.11689722854309
            ],
            [
              -64.38593350210368,
              -33.11565652039288
            ],
            [
              -64.38593297387719,
              -33.11428770017259
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 28,
        "codvec": 10,
        "nombre": "Intendente Mójica",
        "nombre_oficial": "Bo. Intendente Mójica",
        "id_oficial": 10,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6259,
        "hogares": 3043,
        "area_km2": 0.953,
        "center": [
          -33.121421,
          -64.364931
        ],
        "stats": {
          "demografia": {
            "Total Población": 6259,
            "Total Población Femenina": 3389,
            "Total Población Masculina": 2870,
            "Total Hogares": 3043,
            "Total Viviendas": 3954,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 917,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 4260,
            "Población de Adultos Mayores (65 años y más)": 1082,
            "Pob >= 65": 1082,
            "Pob < 15": 917,
            "Poblacion Femenina en %": 0.5414602971720722,
            "Poblacion Masculina en %": 0.4585397028279278,
            "Indice de Feminidad": 118.08362369337979,
            "Indice de Envejecimiento": 117.99345692475462
          },
          "habitacional": {
            "Total Hogares": 3043,
            "Total Viviendas": 3954,
            "Casa": 1924,
            "Rancho": 2,
            "Casilla": 1,
            "Departamento": 2014,
            "Pieza en inquilinato, hotel familiar o pensión": 10,
            "Local no construido para habitación ocupado": 3,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 76.96004046535154
          },
          "educacion": {
            "Total Población": 6259,
            "Total Población que Asiste": 1929,
            "Total Población que Nunca Asistió": 212,
            "Total Población que No Asiste pero Asistió": 4118,
            "Total Hombres que Asisten": 871,
            "Total Mujeres que Asisten": 1058,
            "Total Hombres que Nunca Asisteron": 100,
            "Total Mujeres que Nunca Asisteron": 112,
            "Total Hombres que No Asisten pero Asistieron": 1899,
            "Total Mujeres que No Asisten pero Asistieron": 2219,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 106,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 107,
            "Poblacion Total que Asiste a Primario": 398,
            "Poblacion Total que Asiste a Secundario": 425,
            "Poblacion Total que Asiste a Terciario No Universitario": 123,
            "Poblacion Total que Asiste a Universitario de Grado": 707,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 63,
            "Población con Bajo Nivel Educativo": 247,
            "Mujeres con Bajo Nivel Educativo": 147,
            "Hombres con Bajo Nivel Educativo": 100,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 4397,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 2434,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1963,
            "Poblacion con Secundario Completo o mas": 3002,
            "Mujeres con Secundario Completo o mas": 1709,
            "Hombres con Secundario Completo o mas": 1293,
            "Poblacion con Superior Completo": 1235,
            "Mujeres con Superior Completo": 768,
            "Hombres con Superior Completo": 467
          },
          "trabajo": {
            "Población Total en Edad Laboral": 5281,
            "Población En Edad Laboral Ocupada": 3315,
            "Población En Edad Laboral Desocupada": 227,
            "Población En Edad Laboral Inactiva": 1739,
            "Hombres en Edad Laboral": 2373,
            "Hombres en Edad Laboral Ocupados": 1699,
            "Hombres en Edad Laboral Desocupados": 99,
            "Hombres en Edad Laboral Inactivos": 575,
            "Mujeres en Edad Laboral": 2908,
            "Mujeres en Edad Laboral Ocupadas": 1616,
            "Mujeres en Edad Laboral Desocupadas": 128,
            "Mujeres en Edad Laboral Inactivas": 1164,
            "Total Ocupados en Servicio Domestico": 165,
            "Total Ocupados en Empleada(o) u obrera(o)": 1642,
            "Total Ocupados en Cuenta Propia": 1129,
            "Total Ocupados en Patrón(a) o empleador(a)": 183,
            "Total Ocupados en Trabajador(a) familiar": 88,
            "Total Ocupados en Ignorado": 108,
            "Total Mujeres Ocupadas en Servicio Domestico": 160,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 796,
            "Total Mujeres Ocupadas en Cuenta Propia": 502,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 61,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 39,
            "Total Mujeres Ocupadas en Ignorado": 58,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 846,
            "Total Hombres Ocupados en Cuenta Propia": 627,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 122,
            "Total Hombres Ocupados en Trabajador(a) familiar": 49,
            "Total Hombres Ocupados en Ignorado": 50,
            "Nini_Total": 3.699788583509514,
            "Nini_Femenino": 3.9603960396039604,
            "Nini_Masculino": 3.4013605442176873
          },
          "salud": {
            "Total Población": 6259,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 4873,
            "Total Poblacion con Programas o planes estatales de salud": 179,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1207,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 762,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 3061,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 1051,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 50,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 114,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 15,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 280,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 910,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 17
          },
          "vulnerabilidad": {
            "Total Hogares": 3043,
            "NBI general": 30,
            "NBI Escolaridad": 4,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 10,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37182689795212,
              -33.11763220977612
            ],
            [
              -64.37178488457512,
              -33.11764241517908
            ],
            [
              -64.37106007638279,
              -33.117827267411805
            ],
            [
              -64.37032225901,
              -33.118014698158625
            ],
            [
              -64.3694040868164,
              -33.1182565593483
            ],
            [
              -64.36881363957848,
              -33.11841308569687
            ],
            [
              -64.36729870723762,
              -33.11878573017709
            ],
            [
              -64.36577157535247,
              -33.119140000976564
            ],
            [
              -64.3642594490502,
              -33.1195127685244
            ],
            [
              -64.36381485670884,
              -33.1182273537176
            ],
            [
              -64.36381608775058,
              -33.11823165872381
            ],
            [
              -64.36229223455841,
              -33.118593253018695
            ],
            [
              -64.36075775118144,
              -33.11896108521383
            ],
            [
              -64.35926081047782,
              -33.119314020931114
            ],
            [
              -64.35774368433059,
              -33.1196666508711
            ],
            [
              -64.35774406007715,
              -33.119667740003905
            ],
            [
              -64.35787835793042,
              -33.120052085102
            ],
            [
              -64.35818966299288,
              -33.12094299033708
            ],
            [
              -64.3581898714863,
              -33.120943587005186
            ],
            [
              -64.35843365383994,
              -33.12157625179586
            ],
            [
              -64.35860741752782,
              -33.12202124491737
            ],
            [
              -64.35891160572956,
              -33.122751204063604
            ],
            [
              -64.35891185668406,
              -33.12275181683562
            ],
            [
              -64.35929170718752,
              -33.12367931179093
            ],
            [
              -64.35950714033748,
              -33.12420525369715
            ],
            [
              -64.35951344272108,
              -33.12422063974584
            ],
            [
              -64.3600010323266,
              -33.12542348209539
            ],
            [
              -64.36000218254466,
              -33.12542631954291
            ],
            [
              -64.36036502168999,
              -33.12628198204617
            ],
            [
              -64.36037965812636,
              -33.126316497914964
            ],
            [
              -64.36038074996453,
              -33.12631905763553
            ],
            [
              -64.36470628294946,
              -33.125563626089445
            ],
            [
              -64.36615986460897,
              -33.12531617902067
            ],
            [
              -64.36695771480018,
              -33.12517410286913
            ],
            [
              -64.36928093045942,
              -33.12478952225639
            ],
            [
              -64.36924912065359,
              -33.124701631794906
            ],
            [
              -64.37062589638532,
              -33.124470541982376
            ],
            [
              -64.37356400446544,
              -33.12397622882008
            ],
            [
              -64.37312791323795,
              -33.122718122820814
            ],
            [
              -64.37274781973524,
              -33.12161715938007
            ],
            [
              -64.3723189763945,
              -33.120335923822616
            ],
            [
              -64.37268851999228,
              -33.12026246634006
            ],
            [
              -64.37227129416276,
              -33.11894890125547
            ],
            [
              -64.371846673052,
              -33.117627406232195
            ],
            [
              -64.37182689795212,
              -33.11763220977612
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 29,
        "codvec": 21,
        "nombre": "Alberdi Norte",
        "nombre_oficial": "Bo. Alberdi Norte",
        "id_oficial": 21,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3835,
        "hogares": 1260,
        "area_km2": 0.846,
        "center": [
          -33.129977,
          -64.329732
        ],
        "stats": {
          "demografia": {
            "Total Población": 3835,
            "Total Población Femenina": 2010,
            "Total Población Masculina": 1825,
            "Total Hogares": 1260,
            "Total Viviendas": 1319,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 994,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2413,
            "Población de Adultos Mayores (65 años y más)": 428,
            "Pob >= 65": 428,
            "Pob < 15": 994,
            "Poblacion Femenina en %": 0.5241199478487614,
            "Poblacion Masculina en %": 0.4758800521512386,
            "Indice de Feminidad": 110.13698630136986,
            "Indice de Envejecimiento": 43.05835010060362
          },
          "habitacional": {
            "Total Hogares": 1260,
            "Total Viviendas": 1319,
            "Casa": 1173,
            "Rancho": 16,
            "Casilla": 3,
            "Departamento": 121,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.52691432903715
          },
          "educacion": {
            "Total Población": 3835,
            "Total Población que Asiste": 1268,
            "Total Población que Nunca Asistió": 254,
            "Total Población que No Asiste pero Asistió": 2313,
            "Total Hombres que Asisten": 579,
            "Total Mujeres que Asisten": 689,
            "Total Hombres que Nunca Asisteron": 131,
            "Total Mujeres que Nunca Asisteron": 123,
            "Total Hombres que No Asisten pero Asistieron": 1114,
            "Total Mujeres que No Asisten pero Asistieron": 1199,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 63,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 111,
            "Poblacion Total que Asiste a Primario": 445,
            "Poblacion Total que Asiste a Secundario": 453,
            "Poblacion Total que Asiste a Terciario No Universitario": 46,
            "Poblacion Total que Asiste a Universitario de Grado": 139,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 11,
            "Población con Bajo Nivel Educativo": 325,
            "Mujeres con Bajo Nivel Educativo": 162,
            "Hombres con Bajo Nivel Educativo": 163,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2213,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1201,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1012,
            "Poblacion con Secundario Completo o mas": 838,
            "Mujeres con Secundario Completo o mas": 501,
            "Hombres con Secundario Completo o mas": 337,
            "Poblacion con Superior Completo": 210,
            "Mujeres con Superior Completo": 139,
            "Hombres con Superior Completo": 71
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2779,
            "Población En Edad Laboral Ocupada": 1679,
            "Población En Edad Laboral Desocupada": 165,
            "Población En Edad Laboral Inactiva": 935,
            "Hombres en Edad Laboral": 1295,
            "Hombres en Edad Laboral Ocupados": 934,
            "Hombres en Edad Laboral Desocupados": 56,
            "Hombres en Edad Laboral Inactivos": 305,
            "Mujeres en Edad Laboral": 1483,
            "Mujeres en Edad Laboral Ocupadas": 745,
            "Mujeres en Edad Laboral Desocupadas": 109,
            "Mujeres en Edad Laboral Inactivas": 629,
            "Total Ocupados en Servicio Domestico": 170,
            "Total Ocupados en Empleada(o) u obrera(o)": 796,
            "Total Ocupados en Cuenta Propia": 544,
            "Total Ocupados en Patrón(a) o empleador(a)": 70,
            "Total Ocupados en Trabajador(a) familiar": 45,
            "Total Ocupados en Ignorado": 54,
            "Total Mujeres Ocupadas en Servicio Domestico": 164,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 298,
            "Total Mujeres Ocupadas en Cuenta Propia": 205,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 22,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 29,
            "Total Mujeres Ocupadas en Ignorado": 27,
            "Total Hombres Ocupados en Servicio Domestico": 6,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 498,
            "Total Hombres Ocupados en Cuenta Propia": 339,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Hombres Ocupados en Trabajador(a) familiar": 16,
            "Total Hombres Ocupados en Ignorado": 27,
            "Nini_Total": 11.624203821656051,
            "Nini_Femenino": 16.666666666666664,
            "Nini_Masculino": 6.451612903225806
          },
          "salud": {
            "Total Población": 3835,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1940,
            "Total Poblacion con Programas o planes estatales de salud": 294,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1601,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 473,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1054,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 413,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 121,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 171,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 2,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 583,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1004,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 14
          },
          "vulnerabilidad": {
            "Total Hogares": 1260,
            "NBI general": 86,
            "NBI Escolaridad": 7,
            "NBI Condiciones Sanitarias": 8,
            "NBI Hacinamiento": 62,
            "NBI Calidad de la vivienda": 9,
            "NBI Capacidad de subsistencia": 8
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33072264424226,
              -33.13220545775408
            ],
            [
              -64.33072680206831,
              -33.132204512158715
            ],
            [
              -64.33225043117632,
              -33.131854700159785
            ],
            [
              -64.33376752895163,
              -33.13149490877523
            ],
            [
              -64.33528324321031,
              -33.13113098416804
            ],
            [
              -64.3368047264722,
              -33.13078041657581
            ],
            [
              -64.33750703505491,
              -33.13061778042718
            ],
            [
              -64.33747875857873,
              -33.130591466683086
            ],
            [
              -64.33647922203573,
              -33.129696863208885
            ],
            [
              -64.33633387979569,
              -33.12956127817544
            ],
            [
              -64.3362983402903,
              -33.12951476382594
            ],
            [
              -64.33629583866478,
              -33.12951148967894
            ],
            [
              -64.33612813166859,
              -33.12934118597609
            ],
            [
              -64.33678402690825,
              -33.12887125853906
            ],
            [
              -64.33679266453447,
              -33.128866004376306
            ],
            [
              -64.33611613288379,
              -33.128243736037795
            ],
            [
              -64.33610170507467,
              -33.12823395793572
            ],
            [
              -64.33532709383279,
              -33.12750394121499
            ],
            [
              -64.33478015248009,
              -33.126988476930826
            ],
            [
              -64.33449424626744,
              -33.12671474865475
            ],
            [
              -64.3344575022443,
              -33.12650040748723
            ],
            [
              -64.33383928562098,
              -33.12595520184295
            ],
            [
              -64.33338491403451,
              -33.12555448483038
            ],
            [
              -64.33195977752153,
              -33.12424822324402
            ],
            [
              -64.33192872701046,
              -33.12416490406608
            ],
            [
              -64.33187430088371,
              -33.1241965731306
            ],
            [
              -64.33119296972721,
              -33.12459301708165
            ],
            [
              -64.3304387288508,
              -33.12559338899072
            ],
            [
              -64.33010701371072,
              -33.12591634558398
            ],
            [
              -64.3279985763533,
              -33.127910691611405
            ],
            [
              -64.32651474539269,
              -33.128867709120215
            ],
            [
              -64.32515023096099,
              -33.12968289765176
            ],
            [
              -64.32376710949691,
              -33.13060899931992
            ],
            [
              -64.32296498833449,
              -33.13129467974942
            ],
            [
              -64.32148729412829,
              -33.13165533225375
            ],
            [
              -64.32099859172496,
              -33.13062561187271
            ],
            [
              -64.3184432860704,
              -33.12976008048363
            ],
            [
              -64.31935751453672,
              -33.13250682293679
            ],
            [
              -64.31963098280603,
              -33.133339106588004
            ],
            [
              -64.31887846334348,
              -33.1335249117383
            ],
            [
              -64.31930247771596,
              -33.13480470496932
            ],
            [
              -64.3200447966678,
              -33.13463250208213
            ],
            [
              -64.3200576906951,
              -33.13462951088553
            ],
            [
              -64.32156342480718,
              -33.134268562769776
            ],
            [
              -64.32310058279776,
              -33.13391910668176
            ],
            [
              -64.32614838359738,
              -33.133230168938624
            ],
            [
              -64.32769945076896,
              -33.13288431503707
            ],
            [
              -64.32845354362071,
              -33.13271630486571
            ],
            [
              -64.3292059307989,
              -33.13255038641179
            ],
            [
              -64.32920728193955,
              -33.13255007914681
            ],
            [
              -64.33072264424226,
              -33.13220545775408
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 30,
        "codvec": 7,
        "nombre": "General Roca",
        "nombre_oficial": "Bo. General Roca",
        "id_oficial": 7,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2779,
        "hogares": 1413,
        "area_km2": 0.373,
        "center": [
          -33.129308,
          -64.341675
        ],
        "stats": {
          "demografia": {
            "Total Población": 2779,
            "Total Población Femenina": 1515,
            "Total Población Masculina": 1264,
            "Total Hogares": 1413,
            "Total Viviendas": 1857,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 398,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1924,
            "Población de Adultos Mayores (65 años y más)": 457,
            "Pob >= 65": 457,
            "Pob < 15": 398,
            "Poblacion Femenina en %": 0.5451601295430011,
            "Poblacion Masculina en %": 0.4548398704569989,
            "Indice de Feminidad": 119.85759493670886,
            "Indice de Envejecimiento": 114.82412060301507
          },
          "habitacional": {
            "Total Hogares": 1413,
            "Total Viviendas": 1857,
            "Casa": 912,
            "Rancho": 2,
            "Casilla": 2,
            "Departamento": 925,
            "Pieza en inquilinato, hotel familiar o pensión": 13,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 2,
            "Hogares por vivienda": 76.09046849757674
          },
          "educacion": {
            "Total Población": 2779,
            "Total Población que Asiste": 935,
            "Total Población que Nunca Asistió": 92,
            "Total Población que No Asiste pero Asistió": 1752,
            "Total Hombres que Asisten": 409,
            "Total Mujeres que Asisten": 526,
            "Total Hombres que Nunca Asisteron": 45,
            "Total Mujeres que Nunca Asisteron": 47,
            "Total Hombres que No Asisten pero Asistieron": 810,
            "Total Mujeres que No Asisten pero Asistieron": 942,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 50,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 45,
            "Poblacion Total que Asiste a Primario": 178,
            "Poblacion Total que Asiste a Secundario": 183,
            "Poblacion Total que Asiste a Terciario No Universitario": 56,
            "Poblacion Total que Asiste a Universitario de Grado": 389,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 34,
            "Población con Bajo Nivel Educativo": 84,
            "Mujeres con Bajo Nivel Educativo": 52,
            "Hombres con Bajo Nivel Educativo": 32,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1892,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1047,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 845,
            "Poblacion con Secundario Completo o mas": 1373,
            "Mujeres con Secundario Completo o mas": 785,
            "Hombres con Secundario Completo o mas": 588,
            "Poblacion con Superior Completo": 579,
            "Mujeres con Superior Completo": 352,
            "Hombres con Superior Completo": 227
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2356,
            "Población En Edad Laboral Ocupada": 1466,
            "Población En Edad Laboral Desocupada": 134,
            "Población En Edad Laboral Inactiva": 756,
            "Hombres en Edad Laboral": 1043,
            "Hombres en Edad Laboral Ocupados": 740,
            "Hombres en Edad Laboral Desocupados": 42,
            "Hombres en Edad Laboral Inactivos": 261,
            "Mujeres en Edad Laboral": 1312,
            "Mujeres en Edad Laboral Ocupadas": 726,
            "Mujeres en Edad Laboral Desocupadas": 91,
            "Mujeres en Edad Laboral Inactivas": 495,
            "Total Ocupados en Servicio Domestico": 76,
            "Total Ocupados en Empleada(o) u obrera(o)": 769,
            "Total Ocupados en Cuenta Propia": 472,
            "Total Ocupados en Patrón(a) o empleador(a)": 63,
            "Total Ocupados en Trabajador(a) familiar": 36,
            "Total Ocupados en Ignorado": 50,
            "Total Mujeres Ocupadas en Servicio Domestico": 71,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 377,
            "Total Mujeres Ocupadas en Cuenta Propia": 216,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 20,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 16,
            "Total Mujeres Ocupadas en Ignorado": 26,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 392,
            "Total Hombres Ocupados en Cuenta Propia": 256,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 43,
            "Total Hombres Ocupados en Trabajador(a) familiar": 20,
            "Total Hombres Ocupados en Ignorado": 24,
            "Nini_Total": 3.476482617586912,
            "Nini_Femenino": 2.888086642599278,
            "Nini_Masculino": 4.245283018867925
          },
          "salud": {
            "Total Población": 2779,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2161,
            "Total Poblacion con Programas o planes estatales de salud": 72,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 546,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 349,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1371,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 441,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 25,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 41,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 5,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 103,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 432,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 1413,
            "NBI general": 26,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 7,
            "NBI Calidad de la vivienda": 16,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34294546098407,
              -33.12663760059487
            ],
            [
              -64.34293703840834,
              -33.126639510842395
            ],
            [
              -64.34192307904186,
              -33.126870834845086
            ],
            [
              -64.33717290885025,
              -33.127987249770754
            ],
            [
              -64.33752768687276,
              -33.12830992289179
            ],
            [
              -64.33804144882816,
              -33.12878569909876
            ],
            [
              -64.33850962049755,
              -33.129216917913865
            ],
            [
              -64.33877940398023,
              -33.129465404563305
            ],
            [
              -64.3394647400938,
              -33.130101940321445
            ],
            [
              -64.34036286162592,
              -33.13094126644712
            ],
            [
              -64.34084913404472,
              -33.131391439723295
            ],
            [
              -64.34121909671023,
              -33.13173579751557
            ],
            [
              -64.34128994588934,
              -33.131801248950744
            ],
            [
              -64.34178214610664,
              -33.13225594631033
            ],
            [
              -64.3421919370971,
              -33.132634633738846
            ],
            [
              -64.34224488313482,
              -33.13268628145398
            ],
            [
              -64.34673631541895,
              -33.13170403137014
            ],
            [
              -64.34577466718588,
              -33.12877503476673
            ],
            [
              -64.3453765736181,
              -33.127576049067414
            ],
            [
              -64.34491901523612,
              -33.12619034524699
            ],
            [
              -64.34386341781136,
              -33.126429403303085
            ],
            [
              -64.34294546098407,
              -33.12663760059487
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 31,
        "codvec": 5,
        "nombre": "Pueblo Alberdi",
        "nombre_oficial": "Bo. Pueblo Alberdi",
        "id_oficial": 5,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4705,
        "hogares": 1711,
        "area_km2": 0.924,
        "center": [
          -33.135822,
          -64.335364
        ],
        "stats": {
          "demografia": {
            "Total Población": 4705,
            "Total Población Femenina": 2452,
            "Total Población Masculina": 2253,
            "Total Hogares": 1711,
            "Total Viviendas": 1835,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 973,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2996,
            "Población de Adultos Mayores (65 años y más)": 736,
            "Pob >= 65": 736,
            "Pob < 15": 973,
            "Poblacion Femenina en %": 0.5211477151965994,
            "Poblacion Masculina en %": 0.47885228480340064,
            "Indice de Feminidad": 108.83266755437195,
            "Indice de Envejecimiento": 75.64234326824256
          },
          "habitacional": {
            "Total Hogares": 1711,
            "Total Viviendas": 1835,
            "Casa": 1700,
            "Rancho": 3,
            "Casilla": 0,
            "Departamento": 122,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 93.2425068119891
          },
          "educacion": {
            "Total Población": 4705,
            "Total Población que Asiste": 1456,
            "Total Población que Nunca Asistió": 204,
            "Total Población que No Asiste pero Asistió": 3045,
            "Total Hombres que Asisten": 684,
            "Total Mujeres que Asisten": 772,
            "Total Hombres que Nunca Asisteron": 108,
            "Total Mujeres que Nunca Asisteron": 96,
            "Total Hombres que No Asisten pero Asistieron": 1461,
            "Total Mujeres que No Asisten pero Asistieron": 1584,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 81,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 109,
            "Poblacion Total que Asiste a Primario": 439,
            "Poblacion Total que Asiste a Secundario": 514,
            "Poblacion Total que Asiste a Terciario No Universitario": 79,
            "Poblacion Total que Asiste a Universitario de Grado": 216,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 18,
            "Población con Bajo Nivel Educativo": 310,
            "Mujeres con Bajo Nivel Educativo": 163,
            "Hombres con Bajo Nivel Educativo": 147,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3043,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1627,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1416,
            "Poblacion con Secundario Completo o mas": 1391,
            "Mujeres con Secundario Completo o mas": 802,
            "Hombres con Secundario Completo o mas": 589,
            "Poblacion con Superior Completo": 377,
            "Mujeres con Superior Completo": 251,
            "Hombres con Superior Completo": 126
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3660,
            "Población En Edad Laboral Ocupada": 2177,
            "Población En Edad Laboral Desocupada": 185,
            "Población En Edad Laboral Inactiva": 1298,
            "Hombres en Edad Laboral": 1707,
            "Hombres en Edad Laboral Ocupados": 1210,
            "Hombres en Edad Laboral Desocupados": 71,
            "Hombres en Edad Laboral Inactivos": 426,
            "Mujeres en Edad Laboral": 1953,
            "Mujeres en Edad Laboral Ocupadas": 967,
            "Mujeres en Edad Laboral Desocupadas": 114,
            "Mujeres en Edad Laboral Inactivas": 872,
            "Total Ocupados en Servicio Domestico": 227,
            "Total Ocupados en Empleada(o) u obrera(o)": 1052,
            "Total Ocupados en Cuenta Propia": 686,
            "Total Ocupados en Patrón(a) o empleador(a)": 87,
            "Total Ocupados en Trabajador(a) familiar": 53,
            "Total Ocupados en Ignorado": 72,
            "Total Mujeres Ocupadas en Servicio Domestico": 220,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 391,
            "Total Mujeres Ocupadas en Cuenta Propia": 278,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 24,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 24,
            "Total Mujeres Ocupadas en Ignorado": 30,
            "Total Hombres Ocupados en Servicio Domestico": 7,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 661,
            "Total Hombres Ocupados en Cuenta Propia": 408,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 63,
            "Total Hombres Ocupados en Trabajador(a) familiar": 29,
            "Total Hombres Ocupados en Ignorado": 42,
            "Nini_Total": 8.272859216255442,
            "Nini_Femenino": 9.47075208913649,
            "Nini_Masculino": 6.969696969696971
          },
          "salud": {
            "Total Población": 4705,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3104,
            "Total Poblacion con Programas o planes estatales de salud": 227,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1374,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 703,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1692,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 710,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 71,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 151,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 5,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 414,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 938,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 22
          },
          "vulnerabilidad": {
            "Total Hogares": 1711,
            "NBI general": 46,
            "NBI Escolaridad": 5,
            "NBI Condiciones Sanitarias": 4,
            "NBI Hacinamiento": 22,
            "NBI Calidad de la vivienda": 10,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33072264424226,
              -33.13220545775408
            ],
            [
              -64.33114578584448,
              -33.13347261989064
            ],
            [
              -64.33156513907271,
              -33.13477285994573
            ],
            [
              -64.33195617025977,
              -33.136028350651564
            ],
            [
              -64.33237252422207,
              -33.1373034024546
            ],
            [
              -64.33265713926606,
              -33.13816824296541
            ],
            [
              -64.33305384695457,
              -33.13944088655606
            ],
            [
              -64.33151376406187,
              -33.139768574846514
            ],
            [
              -64.33151368289039,
              -33.13976859279827
            ],
            [
              -64.32998908425063,
              -33.14010576016445
            ],
            [
              -64.32845613727645,
              -33.14045359812209
            ],
            [
              -64.32922824887036,
              -33.14298261713653
            ],
            [
              -64.33231227891794,
              -33.14233193529948
            ],
            [
              -64.33384652859125,
              -33.14201219227113
            ],
            [
              -64.33690218285139,
              -33.14132916892859
            ],
            [
              -64.33845721516687,
              -33.14099374202522
            ],
            [
              -64.33995816870801,
              -33.14064696439233
            ],
            [
              -64.33875658434643,
              -33.13678636989689
            ],
            [
              -64.33847581432721,
              -33.13591624978697
            ],
            [
              -64.33847981360924,
              -33.135915329193274
            ],
            [
              -64.34001379115291,
              -33.13557685749522
            ],
            [
              -64.34073283411239,
              -33.13541322121299
            ],
            [
              -64.34154484457085,
              -33.135227703050724
            ],
            [
              -64.34202544849258,
              -33.134858304420476
            ],
            [
              -64.34108256692214,
              -33.13395451792713
            ],
            [
              -64.33988770708909,
              -33.132825695871524
            ],
            [
              -64.33916875200588,
              -33.1321580870925
            ],
            [
              -64.33872032979947,
              -33.131743407299155
            ],
            [
              -64.33870393631635,
              -33.13172825410013
            ],
            [
              -64.33816818546211,
              -33.131233032464436
            ],
            [
              -64.33750703505491,
              -33.13061778042718
            ],
            [
              -64.3368047264722,
              -33.13078041657581
            ],
            [
              -64.33528324321031,
              -33.13113098416804
            ],
            [
              -64.33376752895163,
              -33.13149490877523
            ],
            [
              -64.33225043117632,
              -33.131854700159785
            ],
            [
              -64.33072680206831,
              -33.132204512158715
            ],
            [
              -64.33072264424226,
              -33.13220545775408
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 33,
        "codvec": 24,
        "nombre": "General Paz",
        "nombre_oficial": "Bo. General Paz",
        "id_oficial": 24,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3701,
        "hogares": 1606,
        "area_km2": 0.83,
        "center": [
          -33.137458,
          -64.352506
        ],
        "stats": {
          "demografia": {
            "Total Población": 3701,
            "Total Población Femenina": 2036,
            "Total Población Masculina": 1665,
            "Total Hogares": 1606,
            "Total Viviendas": 1993,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 632,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2319,
            "Población de Adultos Mayores (65 años y más)": 750,
            "Pob >= 65": 750,
            "Pob < 15": 632,
            "Poblacion Femenina en %": 0.5501215887597947,
            "Poblacion Masculina en %": 0.44987841124020533,
            "Indice de Feminidad": 122.28228228228228,
            "Indice de Envejecimiento": 118.67088607594938
          },
          "habitacional": {
            "Total Hogares": 1606,
            "Total Viviendas": 1993,
            "Casa": 1596,
            "Rancho": 4,
            "Casilla": 7,
            "Departamento": 373,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 8,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 80.58203712995484
          },
          "educacion": {
            "Total Población": 3701,
            "Total Población que Asiste": 1078,
            "Total Población que Nunca Asistió": 105,
            "Total Población que No Asiste pero Asistió": 2518,
            "Total Hombres que Asisten": 503,
            "Total Mujeres que Asisten": 575,
            "Total Hombres que Nunca Asisteron": 43,
            "Total Mujeres que Nunca Asisteron": 62,
            "Total Hombres que No Asisten pero Asistieron": 1118,
            "Total Mujeres que No Asisten pero Asistieron": 1400,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 95,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 82,
            "Poblacion Total que Asiste a Primario": 261,
            "Poblacion Total que Asiste a Secundario": 282,
            "Poblacion Total que Asiste a Terciario No Universitario": 61,
            "Poblacion Total que Asiste a Universitario de Grado": 257,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 40,
            "Población con Bajo Nivel Educativo": 128,
            "Mujeres con Bajo Nivel Educativo": 74,
            "Hombres con Bajo Nivel Educativo": 54,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2617,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1481,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1136,
            "Poblacion con Secundario Completo o mas": 1825,
            "Mujeres con Secundario Completo o mas": 1067,
            "Hombres con Secundario Completo o mas": 758,
            "Poblacion con Superior Completo": 782,
            "Mujeres con Superior Completo": 516,
            "Hombres con Superior Completo": 266
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3030,
            "Población En Edad Laboral Ocupada": 1881,
            "Población En Edad Laboral Desocupada": 106,
            "Población En Edad Laboral Inactiva": 1043,
            "Hombres en Edad Laboral": 1343,
            "Hombres en Edad Laboral Ocupados": 962,
            "Hombres en Edad Laboral Desocupados": 38,
            "Hombres en Edad Laboral Inactivos": 343,
            "Mujeres en Edad Laboral": 1686,
            "Mujeres en Edad Laboral Ocupadas": 919,
            "Mujeres en Edad Laboral Desocupadas": 67,
            "Mujeres en Edad Laboral Inactivas": 700,
            "Total Ocupados en Servicio Domestico": 87,
            "Total Ocupados en Empleada(o) u obrera(o)": 875,
            "Total Ocupados en Cuenta Propia": 673,
            "Total Ocupados en Patrón(a) o empleador(a)": 129,
            "Total Ocupados en Trabajador(a) familiar": 60,
            "Total Ocupados en Ignorado": 57,
            "Total Mujeres Ocupadas en Servicio Domestico": 83,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 426,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 42,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 32,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 449,
            "Total Hombres Ocupados en Cuenta Propia": 365,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 87,
            "Total Hombres Ocupados en Trabajador(a) familiar": 32,
            "Total Hombres Ocupados en Ignorado": 25,
            "Nini_Total": 4.635761589403973,
            "Nini_Femenino": 7.456140350877193,
            "Nini_Masculino": 1.7777777777777777
          },
          "salud": {
            "Total Población": 3701,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3055,
            "Total Poblacion con Programas o planes estatales de salud": 62,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 584,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 600,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1725,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 730,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 14,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 41,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 7,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 136,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 435,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 13
          },
          "vulnerabilidad": {
            "Total Hogares": 1606,
            "NBI general": 31,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 7,
            "NBI Calidad de la vivienda": 20,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35993127114897,
              -33.13611671690742
            ],
            [
              -64.35980158875984,
              -33.13568346036886
            ],
            [
              -64.35910989765294,
              -33.133540248148904
            ],
            [
              -64.35904057426264,
              -33.133556501165614
            ],
            [
              -64.35903401747073,
              -33.13355797951107
            ],
            [
              -64.35859485055514,
              -33.132174848979204
            ],
            [
              -64.35758655012523,
              -33.13243539039986
            ],
            [
              -64.35662585694693,
              -33.13268246829544
            ],
            [
              -64.35462749499901,
              -33.133189260100465
            ],
            [
              -64.35364426618355,
              -33.13343964324428
            ],
            [
              -64.35264975784636,
              -33.133698992712
            ],
            [
              -64.35260213868624,
              -33.1337128328012
            ],
            [
              -64.35159653093636,
              -33.13396501512669
            ],
            [
              -64.35057180494083,
              -33.1342303870046
            ],
            [
              -64.3476540701839,
              -33.1349880245305
            ],
            [
              -64.34660199741528,
              -33.135259083231155
            ],
            [
              -64.34592188387009,
              -33.13543977509877
            ],
            [
              -64.34506755452297,
              -33.135656259461264
            ],
            [
              -64.34443365021579,
              -33.13580980559156
            ],
            [
              -64.34536772866025,
              -33.13666409588694
            ],
            [
              -64.34536996551083,
              -33.136666141638706
            ],
            [
              -64.34659471235273,
              -33.1377621113035
            ],
            [
              -64.3465129217477,
              -33.13777626351974
            ],
            [
              -64.34776622286603,
              -33.13888119988613
            ],
            [
              -64.34770966048492,
              -33.13889507991141
            ],
            [
              -64.34896442728757,
              -33.13999070023106
            ],
            [
              -64.3488779450882,
              -33.140007558370115
            ],
            [
              -64.34963807230956,
              -33.14062358253281
            ],
            [
              -64.35026793470047,
              -33.14107450095778
            ],
            [
              -64.3502682111649,
              -33.14107470732482
            ],
            [
              -64.35168621971953,
              -33.14213315952086
            ],
            [
              -64.3520928483552,
              -33.14252678497044
            ],
            [
              -64.35301186891718,
              -33.14321668984863
            ],
            [
              -64.35393720095936,
              -33.14390585579056
            ],
            [
              -64.35422221740517,
              -33.14411266821957
            ],
            [
              -64.35442951247617,
              -33.14426308375053
            ],
            [
              -64.35579350666157,
              -33.14396357104836
            ],
            [
              -64.3558126533484,
              -33.14395929127008
            ],
            [
              -64.35382306418842,
              -33.13751226608893
            ],
            [
              -64.35534101184884,
              -33.13716315518829
            ],
            [
              -64.35685702700746,
              -33.13681570541757
            ],
            [
              -64.35840171672565,
              -33.136464902257906
            ],
            [
              -64.35993127114897,
              -33.13611671690742
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 34,
        "codvec": 32,
        "nombre": "Excuarteles",
        "nombre_oficial": "Bo. Excuarteles",
        "id_oficial": 32,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1211,
        "hogares": 461,
        "area_km2": 0.216,
        "center": [
          -33.137136,
          -64.341584
        ],
        "stats": {
          "demografia": {
            "Total Población": 1211,
            "Total Población Femenina": 627,
            "Total Población Masculina": 584,
            "Total Hogares": 461,
            "Total Viviendas": 509,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 231,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 763,
            "Población de Adultos Mayores (65 años y más)": 217,
            "Pob >= 65": 217,
            "Pob < 15": 231,
            "Poblacion Femenina en %": 0.5177539223781998,
            "Poblacion Masculina en %": 0.48224607762180016,
            "Indice de Feminidad": 107.36301369863013,
            "Indice de Envejecimiento": 93.93939393939394
          },
          "habitacional": {
            "Total Hogares": 461,
            "Total Viviendas": 509,
            "Casa": 467,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 38,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.56974459724951
          },
          "educacion": {
            "Total Población": 1211,
            "Total Población que Asiste": 356,
            "Total Población que Nunca Asistió": 39,
            "Total Población que No Asiste pero Asistió": 816,
            "Total Hombres que Asisten": 178,
            "Total Mujeres que Asisten": 178,
            "Total Hombres que Nunca Asisteron": 20,
            "Total Mujeres que Nunca Asisteron": 19,
            "Total Hombres que No Asisten pero Asistieron": 385,
            "Total Mujeres que No Asisten pero Asistieron": 431,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 24,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 25,
            "Poblacion Total que Asiste a Primario": 113,
            "Poblacion Total que Asiste a Secundario": 111,
            "Poblacion Total que Asiste a Terciario No Universitario": 18,
            "Poblacion Total que Asiste a Universitario de Grado": 59,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 64,
            "Mujeres con Bajo Nivel Educativo": 33,
            "Hombres con Bajo Nivel Educativo": 31,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 810,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 439,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 371,
            "Poblacion con Secundario Completo o mas": 426,
            "Mujeres con Secundario Completo o mas": 254,
            "Hombres con Secundario Completo o mas": 172,
            "Poblacion con Superior Completo": 127,
            "Mujeres con Superior Completo": 84,
            "Hombres con Superior Completo": 43
          },
          "trabajo": {
            "Población Total en Edad Laboral": 962,
            "Población En Edad Laboral Ocupada": 571,
            "Población En Edad Laboral Desocupada": 43,
            "Población En Edad Laboral Inactiva": 348,
            "Hombres en Edad Laboral": 450,
            "Hombres en Edad Laboral Ocupados": 317,
            "Hombres en Edad Laboral Desocupados": 16,
            "Hombres en Edad Laboral Inactivos": 117,
            "Mujeres en Edad Laboral": 512,
            "Mujeres en Edad Laboral Ocupadas": 254,
            "Mujeres en Edad Laboral Desocupadas": 27,
            "Mujeres en Edad Laboral Inactivas": 231,
            "Total Ocupados en Servicio Domestico": 44,
            "Total Ocupados en Empleada(o) u obrera(o)": 270,
            "Total Ocupados en Cuenta Propia": 206,
            "Total Ocupados en Patrón(a) o empleador(a)": 27,
            "Total Ocupados en Trabajador(a) familiar": 14,
            "Total Ocupados en Ignorado": 10,
            "Total Mujeres Ocupadas en Servicio Domestico": 42,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 107,
            "Total Mujeres Ocupadas en Cuenta Propia": 86,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 9,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 6,
            "Total Mujeres Ocupadas en Ignorado": 4,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 163,
            "Total Hombres Ocupados en Cuenta Propia": 120,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 18,
            "Total Hombres Ocupados en Trabajador(a) familiar": 8,
            "Total Hombres Ocupados en Ignorado": 6,
            "Nini_Total": 10.588235294117647,
            "Nini_Femenino": 10.975609756097562,
            "Nini_Masculino": 10.227272727272728
          },
          "salud": {
            "Total Población": 1211,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 890,
            "Total Poblacion con Programas o planes estatales de salud": 52,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 269,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 179,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 502,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 208,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 15,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 32,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 83,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 182,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 4
          },
          "vulnerabilidad": {
            "Total Hogares": 461,
            "NBI general": 11,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 4,
            "NBI Calidad de la vivienda": 4,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34202544849258,
              -33.134858304420476
            ],
            [
              -64.34154484457085,
              -33.135227703050724
            ],
            [
              -64.34073283411239,
              -33.13541322121299
            ],
            [
              -64.34001379115291,
              -33.13557685749522
            ],
            [
              -64.33847981360924,
              -33.135915329193274
            ],
            [
              -64.33847581432721,
              -33.13591624978697
            ],
            [
              -64.33875658434643,
              -33.13678636989689
            ],
            [
              -64.33995816870801,
              -33.14064696439233
            ],
            [
              -64.33996886808231,
              -33.140644492353736
            ],
            [
              -64.34148277993768,
              -33.14028706666735
            ],
            [
              -64.34268561019309,
              -33.14001711831542
            ],
            [
              -64.3426940228533,
              -33.13998127617928
            ],
            [
              -64.34320018630937,
              -33.13856181590926
            ],
            [
              -64.34321523474152,
              -33.138494349939464
            ],
            [
              -64.34370745535205,
              -33.137169681620676
            ],
            [
              -64.34371659646291,
              -33.137039761830486
            ],
            [
              -64.34331102901608,
              -33.13574258518553
            ],
            [
              -64.34306186442522,
              -33.13519574380051
            ],
            [
              -64.34261922480253,
              -33.13439353227549
            ],
            [
              -64.34202544849258,
              -33.134858304420476
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 35,
        "codvec": 46,
        "nombre": "Juan Martín de Pueyrredón",
        "nombre_oficial": "Bo. Juan Martín de Pueyrredón",
        "id_oficial": 46,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.436,
        "center": [
          -33.139134,
          -64.358879
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35993127114897,
              -33.13611671690742
            ],
            [
              -64.35840171672565,
              -33.136464902257906
            ],
            [
              -64.35685702700746,
              -33.13681570541757
            ],
            [
              -64.35534101184884,
              -33.13716315518829
            ],
            [
              -64.35382306418842,
              -33.13751226608893
            ],
            [
              -64.3558126533484,
              -33.14395929127008
            ],
            [
              -64.36118839587117,
              -33.142757542182984
            ],
            [
              -64.36191346425363,
              -33.14260159777373
            ],
            [
              -64.36151894781777,
              -33.14132316761592
            ],
            [
              -64.36112156463076,
              -33.1400584570992
            ],
            [
              -64.36071152072523,
              -33.13872335742581
            ],
            [
              -64.35993127114897,
              -33.13611671690742
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 36,
        "codvec": 16,
        "nombre": "Ingeniero Manuel Pizarro",
        "nombre_oficial": "Bo. Ingeniero Manuel Pizarro",
        "id_oficial": 16,
        "zona": "Oeste",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.971,
        "center": [
          -33.147178,
          -64.363732
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36191346425363,
              -33.14260159777373
            ],
            [
              -64.36118839587117,
              -33.142757542182984
            ],
            [
              -64.3558126533484,
              -33.14395929127008
            ],
            [
              -64.35579350666157,
              -33.14396357104836
            ],
            [
              -64.35442951247617,
              -33.14426308375053
            ],
            [
              -64.35590538642421,
              -33.1453339683699
            ],
            [
              -64.35609724030081,
              -33.14529738281577
            ],
            [
              -64.3563220804556,
              -33.145462856501496
            ],
            [
              -64.35744523511416,
              -33.14628907177187
            ],
            [
              -64.35749366553856,
              -33.14632498690668
            ],
            [
              -64.35797332326004,
              -33.14668068981943
            ],
            [
              -64.35896238124953,
              -33.147406272182366
            ],
            [
              -64.3594591846998,
              -33.147796630194655
            ],
            [
              -64.3603179451794,
              -33.14847214517371
            ],
            [
              -64.36168668488392,
              -33.14951900720658
            ],
            [
              -64.36191436097702,
              -33.14978178284033
            ],
            [
              -64.36311648165118,
              -33.150702036825976
            ],
            [
              -64.36813523428268,
              -33.15448091721645
            ],
            [
              -64.37044801770648,
              -33.15446153823485
            ],
            [
              -64.37024669139171,
              -33.15381509879437
            ],
            [
              -64.37004846743726,
              -33.153190485496964
            ],
            [
              -64.36965133088736,
              -33.15189638741774
            ],
            [
              -64.36927409041112,
              -33.1506230120692
            ],
            [
              -64.3692734116544,
              -33.15062062372403
            ],
            [
              -64.36908973364865,
              -33.14997430962385
            ],
            [
              -64.36885116891942,
              -33.149155666411495
            ],
            [
              -64.36851906355642,
              -33.148038864532715
            ],
            [
              -64.36813136827851,
              -33.14675955781
            ],
            [
              -64.36813109762802,
              -33.146758665052566
            ],
            [
              -64.36773932239436,
              -33.14546634922248
            ],
            [
              -64.36773521135062,
              -33.145453258149196
            ],
            [
              -64.3673331508584,
              -33.14417292911262
            ],
            [
              -64.36733153698113,
              -33.14416778976853
            ],
            [
              -64.36693936007543,
              -33.14287295271856
            ],
            [
              -64.36693802787067,
              -33.142868554152194
            ],
            [
              -64.36653507403977,
              -33.141604304245085
            ],
            [
              -64.36191346425363,
              -33.14260159777373
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 37,
        "codvec": 23,
        "nombre": "Industrial",
        "nombre_oficial": "Bo. Industrial",
        "id_oficial": 23,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2070,
        "hogares": 755,
        "area_km2": 0.524,
        "center": [
          -33.148594,
          -64.351798
        ],
        "stats": {
          "demografia": {
            "Total Población": 2070,
            "Total Población Femenina": 1067,
            "Total Población Masculina": 1003,
            "Total Hogares": 755,
            "Total Viviendas": 824,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 369,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1361,
            "Población de Adultos Mayores (65 años y más)": 340,
            "Pob >= 65": 340,
            "Pob < 15": 369,
            "Poblacion Femenina en %": 0.5154589371980677,
            "Poblacion Masculina en %": 0.4845410628019324,
            "Indice de Feminidad": 106.38085742771686,
            "Indice de Envejecimiento": 92.14092140921409
          },
          "habitacional": {
            "Total Hogares": 755,
            "Total Viviendas": 824,
            "Casa": 719,
            "Rancho": 1,
            "Casilla": 5,
            "Departamento": 91,
            "Pieza en inquilinato, hotel familiar o pensión": 6,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.62621359223301
          },
          "educacion": {
            "Total Población": 2070,
            "Total Población que Asiste": 661,
            "Total Población que Nunca Asistió": 73,
            "Total Población que No Asiste pero Asistió": 1336,
            "Total Hombres que Asisten": 323,
            "Total Mujeres que Asisten": 338,
            "Total Hombres que Nunca Asisteron": 36,
            "Total Mujeres que Nunca Asisteron": 37,
            "Total Hombres que No Asisten pero Asistieron": 644,
            "Total Mujeres que No Asisten pero Asistieron": 692,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 36,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 39,
            "Poblacion Total que Asiste a Primario": 181,
            "Poblacion Total que Asiste a Secundario": 218,
            "Poblacion Total que Asiste a Terciario No Universitario": 25,
            "Poblacion Total que Asiste a Universitario de Grado": 147,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 15,
            "Población con Bajo Nivel Educativo": 143,
            "Mujeres con Bajo Nivel Educativo": 71,
            "Hombres con Bajo Nivel Educativo": 72,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1376,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 730,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 646,
            "Poblacion con Secundario Completo o mas": 697,
            "Mujeres con Secundario Completo o mas": 408,
            "Hombres con Secundario Completo o mas": 289,
            "Poblacion con Superior Completo": 220,
            "Mujeres con Superior Completo": 147,
            "Hombres con Superior Completo": 73
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1668,
            "Población En Edad Laboral Ocupada": 983,
            "Población En Edad Laboral Desocupada": 82,
            "Población En Edad Laboral Inactiva": 603,
            "Hombres en Edad Laboral": 801,
            "Hombres en Edad Laboral Ocupados": 553,
            "Hombres en Edad Laboral Desocupados": 34,
            "Hombres en Edad Laboral Inactivos": 214,
            "Mujeres en Edad Laboral": 867,
            "Mujeres en Edad Laboral Ocupadas": 430,
            "Mujeres en Edad Laboral Desocupadas": 48,
            "Mujeres en Edad Laboral Inactivas": 389,
            "Total Ocupados en Servicio Domestico": 80,
            "Total Ocupados en Empleada(o) u obrera(o)": 468,
            "Total Ocupados en Cuenta Propia": 334,
            "Total Ocupados en Patrón(a) o empleador(a)": 37,
            "Total Ocupados en Trabajador(a) familiar": 32,
            "Total Ocupados en Ignorado": 32,
            "Total Mujeres Ocupadas en Servicio Domestico": 79,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 184,
            "Total Mujeres Ocupadas en Cuenta Propia": 123,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 12,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 19,
            "Total Mujeres Ocupadas en Ignorado": 13,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 284,
            "Total Hombres Ocupados en Cuenta Propia": 211,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 25,
            "Total Hombres Ocupados en Trabajador(a) familiar": 13,
            "Total Hombres Ocupados en Ignorado": 19,
            "Nini_Total": 5.521472392638037,
            "Nini_Femenino": 7.6923076923076925,
            "Nini_Masculino": 3.5294117647058822
          },
          "salud": {
            "Total Población": 2070,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1496,
            "Total Poblacion con Programas o planes estatales de salud": 65,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 509,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 310,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 853,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 333,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 20,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 44,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 134,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 369,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 6
          },
          "vulnerabilidad": {
            "Total Hogares": 755,
            "NBI general": 19,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 6,
            "NBI Calidad de la vivienda": 8,
            "NBI Capacidad de subsistencia": 4
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3563220804556,
              -33.145462856501496
            ],
            [
              -64.35609724030081,
              -33.14529738281577
            ],
            [
              -64.35590538642421,
              -33.1453339683699
            ],
            [
              -64.35467540591388,
              -33.145576595184316
            ],
            [
              -64.3531131936134,
              -33.145910846306656
            ],
            [
              -64.34764070470517,
              -33.147135166156055
            ],
            [
              -64.34703653883592,
              -33.147266792896176
            ],
            [
              -64.34704124774117,
              -33.14729078399176
            ],
            [
              -64.34742070699227,
              -33.14849665621122
            ],
            [
              -64.34742168421703,
              -33.14850013418913
            ],
            [
              -64.34780517636456,
              -33.14986497309802
            ],
            [
              -64.34780650919366,
              -33.149869150593936
            ],
            [
              -64.34820887300742,
              -33.15113026242563
            ],
            [
              -64.34820975976835,
              -33.1511328791009
            ],
            [
              -64.3486382465509,
              -33.152397247982876
            ],
            [
              -64.35142036205477,
              -33.15178229227835
            ],
            [
              -64.35472860742195,
              -33.151062497214234
            ],
            [
              -64.35623921632529,
              -33.150716468110296
            ],
            [
              -64.35785229783336,
              -33.15039011772329
            ],
            [
              -64.35785158087226,
              -33.150387766668594
            ],
            [
              -64.3563220804556,
              -33.145462856501496
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 38,
        "codvec": 29,
        "nombre": "Doctor Carlos Mayer",
        "nombre_oficial": "Bo. Doctor Carlos Mayer",
        "id_oficial": 29,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.237,
        "center": [
          -33.15068,
          -64.34717
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34704124774117,
              -33.14729078399176
            ],
            [
              -64.34549060201027,
              -33.14765240332721
            ],
            [
              -64.34418496350818,
              -33.147948769253624
            ],
            [
              -64.34418364046462,
              -33.1479490695624
            ],
            [
              -64.34397883828512,
              -33.14799503868245
            ],
            [
              -64.34608205209382,
              -33.154739204968536
            ],
            [
              -64.34808648461518,
              -33.15474364684152
            ],
            [
              -64.34829590731907,
              -33.154574754679054
            ],
            [
              -64.34842135899662,
              -33.154473581771406
            ],
            [
              -64.3492693677392,
              -33.15447028823465
            ],
            [
              -64.34863975923902,
              -33.15240171151695
            ],
            [
              -64.3486382465509,
              -33.152397247982876
            ],
            [
              -64.34820975976835,
              -33.1511328791009
            ],
            [
              -64.34820887300742,
              -33.15113026242563
            ],
            [
              -64.34780650919366,
              -33.149869150593936
            ],
            [
              -64.34780517636456,
              -33.14986497309802
            ],
            [
              -64.34742168421703,
              -33.14850013418913
            ],
            [
              -64.34742070699227,
              -33.14849665621122
            ],
            [
              -64.34704124774117,
              -33.14729078399176
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 39,
        "codvec": 49,
        "nombre": "Ciudad Nueva",
        "nombre_oficial": "Bo. Ciudad Nueva",
        "id_oficial": 49,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 463,
        "hogares": 133,
        "area_km2": 0.218,
        "center": [
          -33.152287,
          -64.37231
        ],
        "stats": {
          "demografia": {
            "Total Población": 463,
            "Total Población Femenina": 238,
            "Total Población Masculina": 225,
            "Total Hogares": 133,
            "Total Viviendas": 143,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 141,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 294,
            "Población de Adultos Mayores (65 años y más)": 28,
            "Pob >= 65": 28,
            "Pob < 15": 141,
            "Poblacion Femenina en %": 0.5140388768898488,
            "Poblacion Masculina en %": 0.48596112311015116,
            "Indice de Feminidad": 105.77777777777777,
            "Indice de Envejecimiento": 19.858156028368796
          },
          "habitacional": {
            "Total Hogares": 133,
            "Total Viviendas": 143,
            "Casa": 135,
            "Rancho": 1,
            "Casilla": 0,
            "Departamento": 6,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 93.00699300699301
          },
          "educacion": {
            "Total Población": 463,
            "Total Población que Asiste": 174,
            "Total Población que Nunca Asistió": 33,
            "Total Población que No Asiste pero Asistió": 256,
            "Total Hombres que Asisten": 79,
            "Total Mujeres que Asisten": 95,
            "Total Hombres que Nunca Asisteron": 17,
            "Total Mujeres que Nunca Asisteron": 16,
            "Total Hombres que No Asisten pero Asistieron": 130,
            "Total Mujeres que No Asisten pero Asistieron": 126,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 13,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 18,
            "Poblacion Total que Asiste a Primario": 64,
            "Poblacion Total que Asiste a Secundario": 67,
            "Poblacion Total que Asiste a Terciario No Universitario": 4,
            "Poblacion Total que Asiste a Universitario de Grado": 7,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 1,
            "Población con Bajo Nivel Educativo": 57,
            "Mujeres con Bajo Nivel Educativo": 24,
            "Hombres con Bajo Nivel Educativo": 33,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 235,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 117,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 118,
            "Poblacion con Secundario Completo o mas": 50,
            "Mujeres con Secundario Completo o mas": 31,
            "Hombres con Secundario Completo o mas": 19,
            "Poblacion con Superior Completo": 8,
            "Mujeres con Superior Completo": 6,
            "Hombres con Superior Completo": 2
          },
          "trabajo": {
            "Población Total en Edad Laboral": 309,
            "Población En Edad Laboral Ocupada": 184,
            "Población En Edad Laboral Desocupada": 21,
            "Población En Edad Laboral Inactiva": 104,
            "Hombres en Edad Laboral": 156,
            "Hombres en Edad Laboral Ocupados": 115,
            "Hombres en Edad Laboral Desocupados": 5,
            "Hombres en Edad Laboral Inactivos": 36,
            "Mujeres en Edad Laboral": 153,
            "Mujeres en Edad Laboral Ocupadas": 69,
            "Mujeres en Edad Laboral Desocupadas": 16,
            "Mujeres en Edad Laboral Inactivas": 68,
            "Total Ocupados en Servicio Domestico": 22,
            "Total Ocupados en Empleada(o) u obrera(o)": 95,
            "Total Ocupados en Cuenta Propia": 49,
            "Total Ocupados en Patrón(a) o empleador(a)": 5,
            "Total Ocupados en Trabajador(a) familiar": 4,
            "Total Ocupados en Ignorado": 9,
            "Total Mujeres Ocupadas en Servicio Domestico": 22,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 24,
            "Total Mujeres Ocupadas en Cuenta Propia": 15,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 1,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 3,
            "Total Mujeres Ocupadas en Ignorado": 4,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 71,
            "Total Hombres Ocupados en Cuenta Propia": 34,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 4,
            "Total Hombres Ocupados en Trabajador(a) familiar": 1,
            "Total Hombres Ocupados en Ignorado": 5,
            "Nini_Total": 14.772727272727273,
            "Nini_Femenino": 22.727272727272727,
            "Nini_Masculino": 6.8181818181818175
          },
          "salud": {
            "Total Población": 463,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 149,
            "Total Poblacion con Programas o planes estatales de salud": 54,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 259,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 44,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 80,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 25,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 25,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 29,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 107,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 149,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 3
          },
          "vulnerabilidad": {
            "Total Hogares": 133,
            "NBI general": 14,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 3,
            "NBI Hacinamiento": 7,
            "NBI Calidad de la vivienda": 1,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3692734116544,
              -33.15062062372403
            ],
            [
              -64.36927409041112,
              -33.1506230120692
            ],
            [
              -64.36965133088736,
              -33.15189638741774
            ],
            [
              -64.37004846743726,
              -33.153190485496964
            ],
            [
              -64.37024669139171,
              -33.15381509879437
            ],
            [
              -64.37044801770648,
              -33.15446153823485
            ],
            [
              -64.3749182067319,
              -33.15448809396315
            ],
            [
              -64.37491620233224,
              -33.154437391759735
            ],
            [
              -64.37517484515152,
              -33.15413143984165
            ],
            [
              -64.37519109606556,
              -33.1540979454921
            ],
            [
              -64.37501950353665,
              -33.153492990495124
            ],
            [
              -64.37461835110312,
              -33.15221375843808
            ],
            [
              -64.37422500167722,
              -33.15091649259528
            ],
            [
              -64.37382516346948,
              -33.149627541972166
            ],
            [
              -64.37234383637926,
              -33.14995703599531
            ],
            [
              -64.37082147559961,
              -33.1502869436549
            ],
            [
              -64.3692734116544,
              -33.15062062372403
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 40,
        "codvec": 30,
        "nombre": "Las Ferias",
        "nombre_oficial": "Bo. Las Ferias",
        "id_oficial": 30,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1292,
        "hogares": 433,
        "area_km2": 0.597,
        "center": [
          -33.153686,
          -64.354875
        ],
        "stats": {
          "demografia": {
            "Total Población": 1292,
            "Total Población Femenina": 658,
            "Total Población Masculina": 634,
            "Total Hogares": 433,
            "Total Viviendas": 473,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 292,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 840,
            "Población de Adultos Mayores (65 años y más)": 160,
            "Pob >= 65": 160,
            "Pob < 15": 292,
            "Poblacion Femenina en %": 0.5092879256965944,
            "Poblacion Masculina en %": 0.4907120743034056,
            "Indice de Feminidad": 103.78548895899054,
            "Indice de Envejecimiento": 54.794520547945204
          },
          "habitacional": {
            "Total Hogares": 433,
            "Total Viviendas": 473,
            "Casa": 441,
            "Rancho": 1,
            "Casilla": 0,
            "Departamento": 26,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.5433403805497
          },
          "educacion": {
            "Total Población": 1292,
            "Total Población que Asiste": 431,
            "Total Población que Nunca Asistió": 58,
            "Total Población que No Asiste pero Asistió": 803,
            "Total Hombres que Asisten": 208,
            "Total Mujeres que Asisten": 223,
            "Total Hombres que Nunca Asisteron": 34,
            "Total Mujeres que Nunca Asisteron": 24,
            "Total Hombres que No Asisten pero Asistieron": 392,
            "Total Mujeres que No Asisten pero Asistieron": 411,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 21,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 38,
            "Poblacion Total que Asiste a Primario": 126,
            "Poblacion Total que Asiste a Secundario": 172,
            "Poblacion Total que Asiste a Terciario No Universitario": 15,
            "Poblacion Total que Asiste a Universitario de Grado": 56,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 3,
            "Población con Bajo Nivel Educativo": 96,
            "Mujeres con Bajo Nivel Educativo": 45,
            "Hombres con Bajo Nivel Educativo": 51,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 792,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 416,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 376,
            "Poblacion con Secundario Completo o mas": 356,
            "Mujeres con Secundario Completo o mas": 220,
            "Hombres con Secundario Completo o mas": 136,
            "Poblacion con Superior Completo": 107,
            "Mujeres con Superior Completo": 75,
            "Hombres con Superior Completo": 32
          },
          "trabajo": {
            "Población Total en Edad Laboral": 973,
            "Población En Edad Laboral Ocupada": 609,
            "Población En Edad Laboral Desocupada": 48,
            "Población En Edad Laboral Inactiva": 316,
            "Hombres en Edad Laboral": 473,
            "Hombres en Edad Laboral Ocupados": 341,
            "Hombres en Edad Laboral Desocupados": 16,
            "Hombres en Edad Laboral Inactivos": 116,
            "Mujeres en Edad Laboral": 500,
            "Mujeres en Edad Laboral Ocupadas": 268,
            "Mujeres en Edad Laboral Desocupadas": 32,
            "Mujeres en Edad Laboral Inactivas": 200,
            "Total Ocupados en Servicio Domestico": 63,
            "Total Ocupados en Empleada(o) u obrera(o)": 284,
            "Total Ocupados en Cuenta Propia": 187,
            "Total Ocupados en Patrón(a) o empleador(a)": 22,
            "Total Ocupados en Trabajador(a) familiar": 31,
            "Total Ocupados en Ignorado": 22,
            "Total Mujeres Ocupadas en Servicio Domestico": 61,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 108,
            "Total Mujeres Ocupadas en Cuenta Propia": 70,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 7,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 14,
            "Total Mujeres Ocupadas en Ignorado": 8,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 176,
            "Total Hombres Ocupados en Cuenta Propia": 117,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 15,
            "Total Hombres Ocupados en Trabajador(a) familiar": 17,
            "Total Hombres Ocupados en Ignorado": 14,
            "Nini_Total": 7.729468599033816,
            "Nini_Femenino": 11.224489795918368,
            "Nini_Masculino": 4.587155963302752
          },
          "salud": {
            "Total Población": 1292,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 853,
            "Total Poblacion con Programas o planes estatales de salud": 62,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 377,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 231,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 469,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 153,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 29,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 34,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 104,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 265,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 8
          },
          "vulnerabilidad": {
            "Total Hogares": 433,
            "NBI general": 14,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 6,
            "NBI Calidad de la vivienda": 5,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35785229783336,
              -33.15039011772329
            ],
            [
              -64.35623921632529,
              -33.150716468110296
            ],
            [
              -64.35472860742195,
              -33.151062497214234
            ],
            [
              -64.35142036205477,
              -33.15178229227835
            ],
            [
              -64.3486382465509,
              -33.152397247982876
            ],
            [
              -64.34863975923902,
              -33.15240171151695
            ],
            [
              -64.3492693677392,
              -33.15447028823465
            ],
            [
              -64.34842135899662,
              -33.154473581771406
            ],
            [
              -64.34829590731907,
              -33.154574754679054
            ],
            [
              -64.34827030701618,
              -33.156567644656405
            ],
            [
              -64.35570542400264,
              -33.15742408210481
            ],
            [
              -64.35570213140149,
              -33.15721012000999
            ],
            [
              -64.35738945455194,
              -33.15739835671128
            ],
            [
              -64.35850915494848,
              -33.156618705230215
            ],
            [
              -64.35904354116585,
              -33.156000397521204
            ],
            [
              -64.35911667929783,
              -33.155623258032286
            ],
            [
              -64.35908651490739,
              -33.15451586723363
            ],
            [
              -64.3586034483736,
              -33.15299585496115
            ],
            [
              -64.35833404921438,
              -33.15201064006659
            ],
            [
              -64.3582443339174,
              -33.15167565947456
            ],
            [
              -64.35787742251787,
              -33.15038588052378
            ],
            [
              -64.35785229783336,
              -33.15039011772329
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 41,
        "codvec": 50,
        "nombre": "Cielos del Oeste",
        "nombre_oficial": "Bo. Cielos del Oeste",
        "id_oficial": 50,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 336,
        "hogares": 105,
        "area_km2": 1.013,
        "center": [
          -33.116611,
          -64.405728
        ],
        "stats": {
          "demografia": {
            "Total Población": 336,
            "Total Población Femenina": 165,
            "Total Población Masculina": 171,
            "Total Hogares": 105,
            "Total Viviendas": 132,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 108,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 209,
            "Población de Adultos Mayores (65 años y más)": 19,
            "Pob >= 65": 19,
            "Pob < 15": 108,
            "Poblacion Femenina en %": 0.49107142857142855,
            "Poblacion Masculina en %": 0.5089285714285714,
            "Indice de Feminidad": 96.49122807017544,
            "Indice de Envejecimiento": 17.59259259259259
          },
          "habitacional": {
            "Total Hogares": 105,
            "Total Viviendas": 132,
            "Casa": 131,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 1,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 79.54545454545455
          },
          "educacion": {
            "Total Población": 336,
            "Total Población que Asiste": 141,
            "Total Población que Nunca Asistió": 9,
            "Total Población que No Asiste pero Asistió": 186,
            "Total Hombres que Asisten": 73,
            "Total Mujeres que Asisten": 68,
            "Total Hombres que Nunca Asisteron": 6,
            "Total Mujeres que Nunca Asisteron": 3,
            "Total Hombres que No Asisten pero Asistieron": 92,
            "Total Mujeres que No Asisten pero Asistieron": 94,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 12,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 16,
            "Poblacion Total que Asiste a Primario": 54,
            "Poblacion Total que Asiste a Secundario": 34,
            "Poblacion Total que Asiste a Terciario No Universitario": 2,
            "Poblacion Total que Asiste a Universitario de Grado": 20,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 3,
            "Población con Bajo Nivel Educativo": 1,
            "Mujeres con Bajo Nivel Educativo": 0,
            "Hombres con Bajo Nivel Educativo": 1,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 190,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 98,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 92,
            "Poblacion con Secundario Completo o mas": 176,
            "Mujeres con Secundario Completo o mas": 93,
            "Hombres con Secundario Completo o mas": 83,
            "Poblacion con Superior Completo": 118,
            "Mujeres con Superior Completo": 65,
            "Hombres con Superior Completo": 53
          },
          "trabajo": {
            "Población Total en Edad Laboral": 223,
            "Población En Edad Laboral Ocupada": 169,
            "Población En Edad Laboral Desocupada": 4,
            "Población En Edad Laboral Inactiva": 50,
            "Hombres en Edad Laboral": 108,
            "Hombres en Edad Laboral Ocupados": 88,
            "Hombres en Edad Laboral Desocupados": 1,
            "Hombres en Edad Laboral Inactivos": 19,
            "Mujeres en Edad Laboral": 115,
            "Mujeres en Edad Laboral Ocupadas": 81,
            "Mujeres en Edad Laboral Desocupadas": 3,
            "Mujeres en Edad Laboral Inactivas": 31,
            "Total Ocupados en Servicio Domestico": 3,
            "Total Ocupados en Empleada(o) u obrera(o)": 55,
            "Total Ocupados en Cuenta Propia": 87,
            "Total Ocupados en Patrón(a) o empleador(a)": 13,
            "Total Ocupados en Trabajador(a) familiar": 5,
            "Total Ocupados en Ignorado": 6,
            "Total Mujeres Ocupadas en Servicio Domestico": 3,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 30,
            "Total Mujeres Ocupadas en Cuenta Propia": 40,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 3,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 2,
            "Total Mujeres Ocupadas en Ignorado": 3,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 25,
            "Total Hombres Ocupados en Cuenta Propia": 47,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 10,
            "Total Hombres Ocupados en Trabajador(a) familiar": 3,
            "Total Hombres Ocupados en Ignorado": 3,
            "Nini_Total": 2.7027027027027026,
            "Nini_Femenino": 0,
            "Nini_Masculino": 5.555555555555555
          },
          "salud": {
            "Total Población": 336,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 308,
            "Total Poblacion con Programas o planes estatales de salud": 5,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 23,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 115,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 174,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 19,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 2,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 4,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 8,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 15,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 0
          },
          "vulnerabilidad": {
            "Total Hogares": 105,
            "NBI general": 0,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 0,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 0
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.40387135174291,
              -33.104979745234544
            ],
            [
              -64.40389530916387,
              -33.10755551088378
            ],
            [
              -64.40504587371042,
              -33.10752344864579
            ],
            [
              -64.40499868142064,
              -33.10765737383719
            ],
            [
              -64.40372595023602,
              -33.10965886195117
            ],
            [
              -64.40358899112502,
              -33.10985808009454
            ],
            [
              -64.40244314421965,
              -33.1116787340617
            ],
            [
              -64.40530148901962,
              -33.1113463410951
            ],
            [
              -64.40530144732578,
              -33.112165598970705
            ],
            [
              -64.4053014226095,
              -33.112653925043205
            ],
            [
              -64.40530137823502,
              -33.11353571384149
            ],
            [
              -64.40530137191054,
              -33.11366192815611
            ],
            [
              -64.40530135752269,
              -33.11394956367812
            ],
            [
              -64.40530134659885,
              -33.11416841912959
            ],
            [
              -64.40530134325651,
              -33.11423546302617
            ],
            [
              -64.40530134318325,
              -33.114236932859
            ],
            [
              -64.40530133396413,
              -33.11442206264032
            ],
            [
              -64.40530133143007,
              -33.11447300018993
            ],
            [
              -64.40530132405935,
              -33.11462128735265
            ],
            [
              -64.4053013215296,
              -33.11467222490068
            ],
            [
              -64.40530131493591,
              -33.114805096939065
            ],
            [
              -64.40530131458237,
              -33.11481222558346
            ],
            [
              -64.40530131241017,
              -33.11485603448563
            ],
            [
              -64.40530130582685,
              -33.114988906520196
            ],
            [
              -64.40530130345795,
              -33.11503675560506
            ],
            [
              -64.40530130330508,
              -33.11503984406531
            ],
            [
              -64.40530129725536,
              -33.115162133637796
            ],
            [
              -64.40530129673215,
              -33.11517271609608
            ],
            [
              -64.40530129421434,
              -33.11522365363973
            ],
            [
              -64.4053012876518,
              -33.1153565256667
            ],
            [
              -64.40530128617776,
              -33.11538639129776
            ],
            [
              -64.40530128513798,
              -33.11540746320889
            ],
            [
              -64.4053012785858,
              -33.11554033523216
            ],
            [
              -64.40530127607596,
              -33.115591272772896
            ],
            [
              -64.40530126953416,
              -33.115724144792246
            ],
            [
              -64.4053012670283,
              -33.11577508233152
            ],
            [
              -64.40530126049688,
              -33.11590795434707
            ],
            [
              -64.405301257995,
              -33.11595889188488
            ],
            [
              -64.40530125781719,
              -33.11596251323173
            ],
            [
              -64.40530125147396,
              -33.11609176389663
            ],
            [
              -64.40530124897607,
              -33.11614270143297
            ],
            [
              -64.40530124375121,
              -33.11624932019346
            ],
            [
              -64.40530124246571,
              -33.116275567083136
            ],
            [
              -64.40530123997148,
              -33.1163265109758
            ],
            [
              -64.40530123347119,
              -33.11645938297993
            ],
            [
              -64.4053012327636,
              -33.11647385598083
            ],
            [
              -64.40530123098125,
              -33.11651032051337
            ],
            [
              -64.405301227304,
              -33.11658558864132
            ],
            [
              -64.40530122659699,
              -33.11660006558962
            ],
            [
              -64.40530122481678,
              -33.11663652617375
            ],
            [
              -64.40530121872965,
              -33.11676128494773
            ],
            [
              -64.40530121624623,
              -33.11681222247876
            ],
            [
              -64.4053012156566,
              -33.11682431967834
            ],
            [
              -64.40530121016839,
              -33.11693698124945
            ],
            [
              -64.40530120768878,
              -33.116987918779095
            ],
            [
              -64.40530120161382,
              -33.11711281024707
            ],
            [
              -64.40530120161358,
              -33.11711281495518
            ],
            [
              -64.40530119914446,
              -33.1171636150745
            ],
            [
              -64.40530119308525,
              -33.11728837383835
            ],
            [
              -64.40530119061326,
              -33.1173393113652
            ],
            [
              -64.40530118768814,
              -33.117399614882444
            ],
            [
              -64.40530118456336,
              -33.117464070125514
            ],
            [
              -64.40530118209517,
              -33.11751500765098
            ],
            [
              -64.4053011760546,
              -33.11763976640799
            ],
            [
              -64.40530117375667,
              -33.11768726246516
            ],
            [
              -64.40530117359019,
              -33.11769070393206
            ],
            [
              -64.40530116755893,
              -33.11781546268553
            ],
            [
              -64.40530116509835,
              -33.117866400208214
            ],
            [
              -64.40530115986103,
              -33.11797489595072
            ],
            [
              -64.40530115907639,
              -33.1179911589584
            ],
            [
              -64.40530115661961,
              -33.11804209647967
            ],
            [
              -64.40530115377439,
              -33.11810111609327
            ],
            [
              -64.40530115060699,
              -33.11816685522633
            ],
            [
              -64.405301148154,
              -33.11821779274621
            ],
            [
              -64.40530114215069,
              -33.118342551489555
            ],
            [
              -64.40530113994238,
              -33.11838847843716
            ],
            [
              -64.4053011397015,
              -33.11839348900804
            ],
            [
              -64.4053011337076,
              -33.118518245901406
            ],
            [
              -64.40530113126214,
              -33.11856918526496
            ],
            [
              -64.40530112527743,
              -33.11869394400148
            ],
            [
              -64.40530112283587,
              -33.11874488151717
            ],
            [
              -64.40530111921993,
              -33.11882036163761
            ],
            [
              -64.40530111686051,
              -33.11886964025028
            ],
            [
              -64.40530111442273,
              -33.118920577764584
            ],
            [
              -64.40530110845668,
              -33.11904533649416
            ],
            [
              -64.40530110602272,
              -33.11909627400708
            ],
            [
              -64.40530110162815,
              -33.119188300836576
            ],
            [
              -64.405301100066,
              -33.11922103234415
            ],
            [
              -64.40530109763581,
              -33.11927197024485
            ],
            [
              -64.40530109560709,
              -33.11931451105974
            ],
            [
              -64.40530109168839,
              -33.119396728967594
            ],
            [
              -64.40530108926204,
              -33.11944766647772
            ],
            [
              -64.40530108491191,
              -33.11953904845271
            ],
            [
              -64.40530108332393,
              -33.119572425197155
            ],
            [
              -64.40530108090137,
              -33.11962336270588
            ],
            [
              -64.40530107497258,
              -33.11974812142181
            ],
            [
              -64.40530107255383,
              -33.11979905892912
            ],
            [
              -64.40530107125554,
              -33.11982640966675
            ],
            [
              -64.40530106663435,
              -33.11992381764175
            ],
            [
              -64.4053010642194,
              -33.119974755147666
            ],
            [
              -64.40530105830926,
              -33.120099513856715
            ],
            [
              -64.40530105762075,
              -33.12011405714079
            ],
            [
              -64.40530105589811,
              -33.12015045136127
            ],
            [
              -64.40530104999728,
              -33.12027521006704
            ],
            [
              -64.40530104758993,
              -33.120326147570196
            ],
            [
              -64.40530104402087,
              -33.12040170875691
            ],
            [
              -64.4053010416984,
              -33.12045090627255
            ],
            [
              -64.40530103929484,
              -33.12050184377431
            ],
            [
              -64.40530103342994,
              -33.120626235392116
            ],
            [
              -64.40530103099593,
              -33.12067790055742
            ],
            [
              -64.4053010274857,
              -33.120752451969075
            ],
            [
              -64.40530102505498,
              -33.12080410613585
            ],
            [
              -64.40530101899816,
              -33.120932921433585
            ],
            [
              -64.40530101692754,
              -33.12097699334108
            ],
            [
              -64.40530101660507,
              -33.12098385893149
            ],
            [
              -64.40530101054117,
              -33.12111303481842
            ],
            [
              -64.40530100815197,
              -33.12116397231492
            ],
            [
              -64.40530100344746,
              -33.121264340484565
            ],
            [
              -64.40530100209796,
              -33.121293148198355
            ],
            [
              -64.40530099971267,
              -33.121344085693394
            ],
            [
              -64.40530099366855,
              -33.12147326157309
            ],
            [
              -64.40530099128715,
              -33.12152419906671
            ],
            [
              -64.40530098998825,
              -33.12155199209592
            ],
            [
              -64.40530098525294,
              -33.12165337494289
            ],
            [
              -64.40530098287542,
              -33.12170431243508
            ],
            [
              -64.4053009768511,
              -33.121833488307495
            ],
            [
              -64.40530097656438,
              -33.12183963984976
            ],
            [
              -64.40530097447748,
              -33.121884425798264
            ],
            [
              -64.40530096819793,
              -33.12201929899982
            ],
            [
              -64.40530096582918,
              -33.12207021840582
            ],
            [
              -64.40530096317566,
              -33.12212728747346
            ],
            [
              -64.40530095467207,
              -33.122310375310946
            ],
            [
              -64.40530095234689,
              -33.122360491165
            ],
            [
              -64.40530095117458,
              -33.12238576736821
            ],
            [
              -64.40530093664073,
              -33.12269961788646
            ],
            [
              -64.40747649905961,
              -33.12272813249005
            ],
            [
              -64.40736091997425,
              -33.11276264208123
            ],
            [
              -64.41475021436798,
              -33.112775219980854
            ],
            [
              -64.41471002294267,
              -33.107658987874636
            ],
            [
              -64.41470625058162,
              -33.107178675045695
            ],
            [
              -64.4132620427096,
              -33.10723080031641
            ],
            [
              -64.41320836297149,
              -33.106161671525506
            ],
            [
              -64.41213248022886,
              -33.10618163019933
            ],
            [
              -64.4121188172879,
              -33.105754035840626
            ],
            [
              -64.40942918473105,
              -33.10585633466854
            ],
            [
              -64.40943312787716,
              -33.106104547863126
            ],
            [
              -64.40837534732057,
              -33.10611349041915
            ],
            [
              -64.40837294666669,
              -33.10453107483703
            ],
            [
              -64.4038678374121,
              -33.1046018660995
            ],
            [
              -64.40387135174291,
              -33.104979745234544
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 43,
        "codvec": 2,
        "nombre": "Fénix",
        "nombre_oficial": "Bo. Fénix",
        "id_oficial": 2,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 5105,
        "hogares": 1843,
        "area_km2": 0.941,
        "center": [
          -33.14266,
          -64.34643
        ],
        "stats": {
          "demografia": {
            "Total Población": 5105,
            "Total Población Femenina": 2651,
            "Total Población Masculina": 2454,
            "Total Hogares": 1843,
            "Total Viviendas": 2016,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 986,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3352,
            "Población de Adultos Mayores (65 años y más)": 767,
            "Pob >= 65": 767,
            "Pob < 15": 986,
            "Poblacion Femenina en %": 0.5192948090107737,
            "Poblacion Masculina en %": 0.48070519098922626,
            "Indice de Feminidad": 108.02770986145069,
            "Indice de Envejecimiento": 77.78904665314401
          },
          "habitacional": {
            "Total Hogares": 1843,
            "Total Viviendas": 2016,
            "Casa": 1716,
            "Rancho": 2,
            "Casilla": 0,
            "Departamento": 288,
            "Pieza en inquilinato, hotel familiar o pensión": 6,
            "Local no construido para habitación ocupado": 4,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.41865079365078
          },
          "educacion": {
            "Total Población": 5105,
            "Total Población que Asiste": 1595,
            "Total Población que Nunca Asistió": 215,
            "Total Población que No Asiste pero Asistió": 3295,
            "Total Hombres que Asisten": 735,
            "Total Mujeres que Asisten": 860,
            "Total Hombres que Nunca Asisteron": 99,
            "Total Mujeres que Nunca Asisteron": 116,
            "Total Hombres que No Asisten pero Asistieron": 1620,
            "Total Mujeres que No Asisten pero Asistieron": 1675,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 101,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 114,
            "Poblacion Total que Asiste a Primario": 477,
            "Poblacion Total que Asiste a Secundario": 536,
            "Poblacion Total que Asiste a Terciario No Universitario": 82,
            "Poblacion Total que Asiste a Universitario de Grado": 267,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 18,
            "Población con Bajo Nivel Educativo": 407,
            "Mujeres con Bajo Nivel Educativo": 221,
            "Hombres con Bajo Nivel Educativo": 186,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3373,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1782,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1591,
            "Poblacion con Secundario Completo o mas": 1590,
            "Mujeres con Secundario Completo o mas": 896,
            "Hombres con Secundario Completo o mas": 694,
            "Poblacion con Superior Completo": 451,
            "Mujeres con Superior Completo": 284,
            "Hombres con Superior Completo": 167
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4044,
            "Población En Edad Laboral Ocupada": 2403,
            "Población En Edad Laboral Desocupada": 215,
            "Población En Edad Laboral Inactiva": 1426,
            "Hombres en Edad Laboral": 1919,
            "Hombres en Edad Laboral Ocupados": 1345,
            "Hombres en Edad Laboral Desocupados": 85,
            "Hombres en Edad Laboral Inactivos": 489,
            "Mujeres en Edad Laboral": 2125,
            "Mujeres en Edad Laboral Ocupadas": 1058,
            "Mujeres en Edad Laboral Desocupadas": 130,
            "Mujeres en Edad Laboral Inactivas": 937,
            "Total Ocupados en Servicio Domestico": 206,
            "Total Ocupados en Empleada(o) u obrera(o)": 1134,
            "Total Ocupados en Cuenta Propia": 780,
            "Total Ocupados en Patrón(a) o empleador(a)": 124,
            "Total Ocupados en Trabajador(a) familiar": 60,
            "Total Ocupados en Ignorado": 99,
            "Total Mujeres Ocupadas en Servicio Domestico": 198,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 438,
            "Total Mujeres Ocupadas en Cuenta Propia": 305,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 41,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 8,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 696,
            "Total Hombres Ocupados en Cuenta Propia": 475,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 83,
            "Total Hombres Ocupados en Trabajador(a) familiar": 32,
            "Total Hombres Ocupados en Ignorado": 51,
            "Nini_Total": 6.845637583892618,
            "Nini_Femenino": 8.072916666666668,
            "Nini_Masculino": 5.540166204986149
          },
          "salud": {
            "Total Población": 5105,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3584,
            "Total Poblacion con Programas o planes estatales de salud": 210,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1310,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 795,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 2044,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 746,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 56,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 144,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 10,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 367,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 932,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 1843,
            "NBI general": 59,
            "NBI Escolaridad": 9,
            "NBI Condiciones Sanitarias": 5,
            "NBI Hacinamiento": 31,
            "NBI Calidad de la vivienda": 14,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34371659646291,
              -33.137039761830486
            ],
            [
              -64.34370745535205,
              -33.137169681620676
            ],
            [
              -64.34321523474152,
              -33.138494349939464
            ],
            [
              -64.34320018630937,
              -33.13856181590926
            ],
            [
              -64.3426940228533,
              -33.13998127617928
            ],
            [
              -64.34268561019309,
              -33.14001711831542
            ],
            [
              -64.3426745043074,
              -33.14006443489572
            ],
            [
              -64.34215034254251,
              -33.1414782144122
            ],
            [
              -64.34212499899105,
              -33.141567602406745
            ],
            [
              -64.34172084407916,
              -33.142672044708014
            ],
            [
              -64.34159467940239,
              -33.14301803532838
            ],
            [
              -64.34110296871079,
              -33.14436646358893
            ],
            [
              -64.34050693631534,
              -33.14599647333624
            ],
            [
              -64.34163213620234,
              -33.14573807270213
            ],
            [
              -64.34167076772106,
              -33.14575313232055
            ],
            [
              -64.34215755631391,
              -33.14723321997839
            ],
            [
              -64.34248674159774,
              -33.148330171630356
            ],
            [
              -64.34306917259357,
              -33.1481992141721
            ],
            [
              -64.34397883828512,
              -33.14799503868245
            ],
            [
              -64.34418364046462,
              -33.1479490695624
            ],
            [
              -64.34418496350818,
              -33.147948769253624
            ],
            [
              -64.34549060201027,
              -33.14765240332721
            ],
            [
              -64.34704124774117,
              -33.14729078399176
            ],
            [
              -64.34703653883592,
              -33.147266792896176
            ],
            [
              -64.34764070470517,
              -33.147135166156055
            ],
            [
              -64.3531131936134,
              -33.145910846306656
            ],
            [
              -64.35467540591388,
              -33.145576595184316
            ],
            [
              -64.35590538642421,
              -33.1453339683699
            ],
            [
              -64.35442951247617,
              -33.14426308375053
            ],
            [
              -64.35422221740517,
              -33.14411266821957
            ],
            [
              -64.35393720095936,
              -33.14390585579056
            ],
            [
              -64.35301186891718,
              -33.14321668984863
            ],
            [
              -64.3520928483552,
              -33.14252678497044
            ],
            [
              -64.35168621971953,
              -33.14213315952086
            ],
            [
              -64.3502682111649,
              -33.14107470732482
            ],
            [
              -64.35026793470047,
              -33.14107450095778
            ],
            [
              -64.34963807230956,
              -33.14062358253281
            ],
            [
              -64.3488779450882,
              -33.140007558370115
            ],
            [
              -64.34896442728757,
              -33.13999070023106
            ],
            [
              -64.34770966048492,
              -33.13889507991141
            ],
            [
              -64.34776622286603,
              -33.13888119988613
            ],
            [
              -64.3465129217477,
              -33.13777626351974
            ],
            [
              -64.34659471235273,
              -33.1377621113035
            ],
            [
              -64.34536996551083,
              -33.136666141638706
            ],
            [
              -64.34536772866025,
              -33.13666409588694
            ],
            [
              -64.34371659646291,
              -33.137039761830486
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 44,
        "codvec": 15,
        "nombre": "Peirano",
        "nombre_oficial": "Bo. Peirano",
        "id_oficial": 15,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3634,
        "hogares": 1204,
        "area_km2": 0.865,
        "center": [
          -33.14202,
          -64.322838
        ],
        "stats": {
          "demografia": {
            "Total Población": 3634,
            "Total Población Femenina": 1909,
            "Total Población Masculina": 1725,
            "Total Hogares": 1204,
            "Total Viviendas": 1275,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 878,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2366,
            "Población de Adultos Mayores (65 años y más)": 390,
            "Pob >= 65": 390,
            "Pob < 15": 878,
            "Poblacion Femenina en %": 0.5253164556962026,
            "Poblacion Masculina en %": 0.47468354430379744,
            "Indice de Feminidad": 110.66666666666667,
            "Indice de Envejecimiento": 44.41913439635535
          },
          "habitacional": {
            "Total Hogares": 1204,
            "Total Viviendas": 1275,
            "Casa": 1002,
            "Rancho": 4,
            "Casilla": 1,
            "Departamento": 260,
            "Pieza en inquilinato, hotel familiar o pensión": 6,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 94.43137254901961
          },
          "educacion": {
            "Total Población": 3634,
            "Total Población que Asiste": 1194,
            "Total Población que Nunca Asistió": 185,
            "Total Población que No Asiste pero Asistió": 2255,
            "Total Hombres que Asisten": 533,
            "Total Mujeres que Asisten": 661,
            "Total Hombres que Nunca Asisteron": 89,
            "Total Mujeres que Nunca Asisteron": 96,
            "Total Hombres que No Asisten pero Asistieron": 1103,
            "Total Mujeres que No Asisten pero Asistieron": 1152,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 73,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 112,
            "Poblacion Total que Asiste a Primario": 401,
            "Poblacion Total que Asiste a Secundario": 415,
            "Poblacion Total que Asiste a Terciario No Universitario": 52,
            "Poblacion Total que Asiste a Universitario de Grado": 136,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 5,
            "Población con Bajo Nivel Educativo": 273,
            "Mujeres con Bajo Nivel Educativo": 139,
            "Hombres con Bajo Nivel Educativo": 134,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2164,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1165,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 999,
            "Poblacion con Secundario Completo o mas": 866,
            "Mujeres con Secundario Completo o mas": 524,
            "Hombres con Secundario Completo o mas": 342,
            "Poblacion con Superior Completo": 208,
            "Mujeres con Superior Completo": 138,
            "Hombres con Superior Completo": 70
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2700,
            "Población En Edad Laboral Ocupada": 1675,
            "Población En Edad Laboral Desocupada": 152,
            "Población En Edad Laboral Inactiva": 873,
            "Hombres en Edad Laboral": 1257,
            "Hombres en Edad Laboral Ocupados": 936,
            "Hombres en Edad Laboral Desocupados": 55,
            "Hombres en Edad Laboral Inactivos": 266,
            "Mujeres en Edad Laboral": 1443,
            "Mujeres en Edad Laboral Ocupadas": 739,
            "Mujeres en Edad Laboral Desocupadas": 97,
            "Mujeres en Edad Laboral Inactivas": 607,
            "Total Ocupados en Servicio Domestico": 182,
            "Total Ocupados en Empleada(o) u obrera(o)": 873,
            "Total Ocupados en Cuenta Propia": 476,
            "Total Ocupados en Patrón(a) o empleador(a)": 44,
            "Total Ocupados en Trabajador(a) familiar": 42,
            "Total Ocupados en Ignorado": 58,
            "Total Mujeres Ocupadas en Servicio Domestico": 178,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 300,
            "Total Mujeres Ocupadas en Cuenta Propia": 197,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 11,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 24,
            "Total Mujeres Ocupadas en Ignorado": 29,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 573,
            "Total Hombres Ocupados en Cuenta Propia": 279,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 33,
            "Total Hombres Ocupados en Trabajador(a) familiar": 18,
            "Total Hombres Ocupados en Ignorado": 29,
            "Nini_Total": 10.45531197301855,
            "Nini_Femenino": 12.703583061889251,
            "Nini_Masculino": 8.041958041958042
          },
          "salud": {
            "Total Población": 3634,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2057,
            "Total Poblacion con Programas o planes estatales de salud": 321,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1256,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 508,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1185,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 364,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 116,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 194,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 10,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 420,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 819,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 17
          },
          "vulnerabilidad": {
            "Total Hogares": 1204,
            "NBI general": 55,
            "NBI Escolaridad": 7,
            "NBI Condiciones Sanitarias": 7,
            "NBI Hacinamiento": 29,
            "NBI Calidad de la vivienda": 10,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32170387255809,
              -33.13976328128269
            ],
            [
              -64.32020099836737,
              -33.14010749856968
            ],
            [
              -64.31867864155794,
              -33.14047235295216
            ],
            [
              -64.31401722709303,
              -33.141557132750975
            ],
            [
              -64.31173678141168,
              -33.142049141640506
            ],
            [
              -64.31173685930207,
              -33.14206063941843
            ],
            [
              -64.31175173972363,
              -33.14425701231249
            ],
            [
              -64.31476421842683,
              -33.14353495925294
            ],
            [
              -64.31628024423232,
              -33.14319130544404
            ],
            [
              -64.31779801364618,
              -33.14286394353223
            ],
            [
              -64.3193444853881,
              -33.14250911045428
            ],
            [
              -64.31939239876836,
              -33.14249779261021
            ],
            [
              -64.31964434173602,
              -33.14327508683368
            ],
            [
              -64.319767442684,
              -33.14364882791941
            ],
            [
              -64.31971721751808,
              -33.14366021180896
            ],
            [
              -64.31975446474688,
              -33.14379678350082
            ],
            [
              -64.3201710066264,
              -33.14510278017245
            ],
            [
              -64.32060472671303,
              -33.146340223509746
            ],
            [
              -64.32210776677243,
              -33.14597646638035
            ],
            [
              -64.32362720705697,
              -33.14562965097873
            ],
            [
              -64.32515187362705,
              -33.14528975004299
            ],
            [
              -64.32666191941483,
              -33.144950132627464
            ],
            [
              -64.32815587804794,
              -33.14461593111011
            ],
            [
              -64.32964998278416,
              -33.14428895769265
            ],
            [
              -64.32922824887036,
              -33.14298261713653
            ],
            [
              -64.32845613727645,
              -33.14045359812209
            ],
            [
              -64.32998908425063,
              -33.14010576016445
            ],
            [
              -64.33151368289039,
              -33.13976859279827
            ],
            [
              -64.33151376406187,
              -33.139768574846514
            ],
            [
              -64.33305384695457,
              -33.13944088655606
            ],
            [
              -64.33265713926606,
              -33.13816824296541
            ],
            [
              -64.33237252422207,
              -33.1373034024546
            ],
            [
              -64.3277914458795,
              -33.13835953628192
            ],
            [
              -64.32629266316324,
              -33.13870227913447
            ],
            [
              -64.32476348817102,
              -33.13906839513585
            ],
            [
              -64.32323804186986,
              -33.13942114901645
            ],
            [
              -64.32170387255809,
              -33.13976328128269
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 45,
        "codvec": 4,
        "nombre": "Leandro N. Alem",
        "nombre_oficial": "Bo. Leandro N. Alem",
        "id_oficial": 4,
        "zona": "Alberdi",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.842,
        "center": [
          -33.143002,
          -64.338081
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33995816870801,
              -33.14064696439233
            ],
            [
              -64.33845721516687,
              -33.14099374202522
            ],
            [
              -64.33690218285139,
              -33.14132916892859
            ],
            [
              -64.33384652859125,
              -33.14201219227113
            ],
            [
              -64.33231227891794,
              -33.14233193529948
            ],
            [
              -64.32922824887036,
              -33.14298261713653
            ],
            [
              -64.32964998278416,
              -33.14428895769265
            ],
            [
              -64.33007076744377,
              -33.14559231532137
            ],
            [
              -64.33149574087463,
              -33.150052239206865
            ],
            [
              -64.33970128739195,
              -33.14819656049226
            ],
            [
              -64.34019292545948,
              -33.14685519560614
            ],
            [
              -64.34050693631534,
              -33.14599647333624
            ],
            [
              -64.34110296871079,
              -33.14436646358893
            ],
            [
              -64.34159467940239,
              -33.14301803532838
            ],
            [
              -64.34172084407916,
              -33.142672044708014
            ],
            [
              -64.34212499899105,
              -33.141567602406745
            ],
            [
              -64.34215034254251,
              -33.1414782144122
            ],
            [
              -64.3426745043074,
              -33.14006443489572
            ],
            [
              -64.34268561019309,
              -33.14001711831542
            ],
            [
              -64.34148277993768,
              -33.14028706666735
            ],
            [
              -64.33996886808231,
              -33.140644492353736
            ],
            [
              -64.33995816870801,
              -33.14064696439233
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 46,
        "codvec": 48,
        "nombre": "Barrios Unidos",
        "nombre_oficial": "Bo. Barrios Unidos",
        "id_oficial": 48,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1155,
        "hogares": 343,
        "area_km2": 0.956,
        "center": [
          -33.148505,
          -64.327292
        ],
        "stats": {
          "demografia": {
            "Total Población": 1155,
            "Total Población Femenina": 572,
            "Total Población Masculina": 583,
            "Total Hogares": 343,
            "Total Viviendas": 366,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 351,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 729,
            "Población de Adultos Mayores (65 años y más)": 75,
            "Pob >= 65": 75,
            "Pob < 15": 351,
            "Poblacion Femenina en %": 0.49523809523809526,
            "Poblacion Masculina en %": 0.5047619047619047,
            "Indice de Feminidad": 98.11320754716981,
            "Indice de Envejecimiento": 21.367521367521366
          },
          "habitacional": {
            "Total Hogares": 343,
            "Total Viviendas": 366,
            "Casa": 360,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 6,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 93.71584699453553
          },
          "educacion": {
            "Total Población": 1155,
            "Total Población que Asiste": 424,
            "Total Población que Nunca Asistió": 82,
            "Total Población que No Asiste pero Asistió": 649,
            "Total Hombres que Asisten": 208,
            "Total Mujeres que Asisten": 216,
            "Total Hombres que Nunca Asisteron": 43,
            "Total Mujeres que Nunca Asisteron": 39,
            "Total Hombres que No Asisten pero Asistieron": 333,
            "Total Mujeres que No Asisten pero Asistieron": 316,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 30,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 34,
            "Poblacion Total que Asiste a Primario": 165,
            "Poblacion Total que Asiste a Secundario": 153,
            "Poblacion Total que Asiste a Terciario No Universitario": 12,
            "Poblacion Total que Asiste a Universitario de Grado": 27,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 3,
            "Población con Bajo Nivel Educativo": 94,
            "Mujeres con Bajo Nivel Educativo": 45,
            "Hombres con Bajo Nivel Educativo": 49,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 619,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 317,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 302,
            "Poblacion con Secundario Completo o mas": 231,
            "Mujeres con Secundario Completo o mas": 136,
            "Hombres con Secundario Completo o mas": 95,
            "Poblacion con Superior Completo": 60,
            "Mujeres con Superior Completo": 41,
            "Hombres con Superior Completo": 19
          },
          "trabajo": {
            "Población Total en Edad Laboral": 785,
            "Población En Edad Laboral Ocupada": 492,
            "Población En Edad Laboral Desocupada": 55,
            "Población En Edad Laboral Inactiva": 238,
            "Hombres en Edad Laboral": 383,
            "Hombres en Edad Laboral Ocupados": 283,
            "Hombres en Edad Laboral Desocupados": 20,
            "Hombres en Edad Laboral Inactivos": 80,
            "Mujeres en Edad Laboral": 402,
            "Mujeres en Edad Laboral Ocupadas": 209,
            "Mujeres en Edad Laboral Desocupadas": 34,
            "Mujeres en Edad Laboral Inactivas": 159,
            "Total Ocupados en Servicio Domestico": 56,
            "Total Ocupados en Empleada(o) u obrera(o)": 258,
            "Total Ocupados en Cuenta Propia": 128,
            "Total Ocupados en Patrón(a) o empleador(a)": 25,
            "Total Ocupados en Trabajador(a) familiar": 11,
            "Total Ocupados en Ignorado": 14,
            "Total Mujeres Ocupadas en Servicio Domestico": 55,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 87,
            "Total Mujeres Ocupadas en Cuenta Propia": 48,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 9,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 4,
            "Total Mujeres Ocupadas en Ignorado": 6,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 171,
            "Total Hombres Ocupados en Cuenta Propia": 80,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 16,
            "Total Hombres Ocupados en Trabajador(a) familiar": 7,
            "Total Hombres Ocupados en Ignorado": 8,
            "Nini_Total": 15.591397849462366,
            "Nini_Femenino": 20.618556701030926,
            "Nini_Masculino": 10.112359550561797
          },
          "salud": {
            "Total Población": 1155,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 600,
            "Total Poblacion con Programas o planes estatales de salud": 74,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 481,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 203,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 336,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 61,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 27,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 44,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 3,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 185,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 285,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 343,
            "NBI general": 24,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 16,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32060472671303,
              -33.146340223509746
            ],
            [
              -64.32099053861035,
              -33.14763183632033
            ],
            [
              -64.32327491233386,
              -33.15477659366139
            ],
            [
              -64.33299974959009,
              -33.15481130875066
            ],
            [
              -64.33251268011695,
              -33.15326618143464
            ],
            [
              -64.33228319781259,
              -33.15252264408284
            ],
            [
              -64.33205073734604,
              -33.15175787829966
            ],
            [
              -64.33171818351148,
              -33.15073475924333
            ],
            [
              -64.33149574087463,
              -33.150052239206865
            ],
            [
              -64.33007076744377,
              -33.14559231532137
            ],
            [
              -64.32964998278416,
              -33.14428895769265
            ],
            [
              -64.32815587804794,
              -33.14461593111011
            ],
            [
              -64.32666191941483,
              -33.144950132627464
            ],
            [
              -64.32515187362705,
              -33.14528975004299
            ],
            [
              -64.32362720705697,
              -33.14562965097873
            ],
            [
              -64.32210776677243,
              -33.14597646638035
            ],
            [
              -64.32060472671303,
              -33.146340223509746
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 47,
        "codvec": 36,
        "nombre": "Once de Noviembre",
        "nombre_oficial": "Bo. Once de Noviembre",
        "id_oficial": 36,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2022,
        "hogares": 674,
        "area_km2": 0.476,
        "center": [
          -33.150265,
          -64.340605
        ],
        "stats": {
          "demografia": {
            "Total Población": 2022,
            "Total Población Femenina": 1074,
            "Total Población Masculina": 948,
            "Total Hogares": 674,
            "Total Viviendas": 705,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 487,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1320,
            "Población de Adultos Mayores (65 años y más)": 215,
            "Pob >= 65": 215,
            "Pob < 15": 487,
            "Poblacion Femenina en %": 0.5311572700296736,
            "Poblacion Masculina en %": 0.4688427299703264,
            "Indice de Feminidad": 113.29113924050634,
            "Indice de Envejecimiento": 44.14784394250513
          },
          "habitacional": {
            "Total Hogares": 674,
            "Total Viviendas": 705,
            "Casa": 483,
            "Rancho": 1,
            "Casilla": 0,
            "Departamento": 216,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.60283687943263
          },
          "educacion": {
            "Total Población": 2022,
            "Total Población que Asiste": 744,
            "Total Población que Nunca Asistió": 87,
            "Total Población que No Asiste pero Asistió": 1191,
            "Total Hombres que Asisten": 342,
            "Total Mujeres que Asisten": 402,
            "Total Hombres que Nunca Asisteron": 42,
            "Total Mujeres que Nunca Asisteron": 45,
            "Total Hombres que No Asisten pero Asistieron": 564,
            "Total Mujeres que No Asisten pero Asistieron": 627,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 39,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 49,
            "Poblacion Total que Asiste a Primario": 241,
            "Poblacion Total que Asiste a Secundario": 301,
            "Poblacion Total que Asiste a Terciario No Universitario": 30,
            "Poblacion Total que Asiste a Universitario de Grado": 78,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 178,
            "Mujeres con Bajo Nivel Educativo": 90,
            "Hombres con Bajo Nivel Educativo": 88,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1177,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 644,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 533,
            "Poblacion con Secundario Completo o mas": 431,
            "Mujeres con Secundario Completo o mas": 269,
            "Hombres con Secundario Completo o mas": 162,
            "Poblacion con Superior Completo": 82,
            "Mujeres con Superior Completo": 49,
            "Hombres con Superior Completo": 33
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1496,
            "Población En Edad Laboral Ocupada": 925,
            "Población En Edad Laboral Desocupada": 72,
            "Población En Edad Laboral Inactiva": 499,
            "Hombres en Edad Laboral": 685,
            "Hombres en Edad Laboral Ocupados": 502,
            "Hombres en Edad Laboral Desocupados": 26,
            "Hombres en Edad Laboral Inactivos": 157,
            "Mujeres en Edad Laboral": 811,
            "Mujeres en Edad Laboral Ocupadas": 423,
            "Mujeres en Edad Laboral Desocupadas": 47,
            "Mujeres en Edad Laboral Inactivas": 341,
            "Total Ocupados en Servicio Domestico": 125,
            "Total Ocupados en Empleada(o) u obrera(o)": 471,
            "Total Ocupados en Cuenta Propia": 249,
            "Total Ocupados en Patrón(a) o empleador(a)": 24,
            "Total Ocupados en Trabajador(a) familiar": 18,
            "Total Ocupados en Ignorado": 38,
            "Total Mujeres Ocupadas en Servicio Domestico": 125,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 160,
            "Total Mujeres Ocupadas en Cuenta Propia": 98,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 10,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 8,
            "Total Mujeres Ocupadas en Ignorado": 22,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 311,
            "Total Hombres Ocupados en Cuenta Propia": 151,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 14,
            "Total Hombres Ocupados en Trabajador(a) familiar": 10,
            "Total Hombres Ocupados en Ignorado": 16,
            "Nini_Total": 7.7994428969359335,
            "Nini_Femenino": 11.518324607329843,
            "Nini_Masculino": 3.571428571428571
          },
          "salud": {
            "Total Población": 2022,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1127,
            "Total Poblacion con Programas o planes estatales de salud": 130,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 765,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 301,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 622,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 204,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 48,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 80,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 2,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 252,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 505,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 8
          },
          "vulnerabilidad": {
            "Total Hogares": 674,
            "NBI general": 30,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 21,
            "NBI Calidad de la vivienda": 4,
            "NBI Capacidad de subsistencia": 5
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34050693631534,
              -33.14599647333624
            ],
            [
              -64.34019292545948,
              -33.14685519560614
            ],
            [
              -64.33970128739195,
              -33.14819656049226
            ],
            [
              -64.33954817275018,
              -33.14861430377402
            ],
            [
              -64.33938732603485,
              -33.149053138232226
            ],
            [
              -64.3386932917134,
              -33.150702701842505
            ],
            [
              -64.33862847075576,
              -33.150834323702526
            ],
            [
              -64.33855251376032,
              -33.15098388751028
            ],
            [
              -64.33798960241306,
              -33.15204596150914
            ],
            [
              -64.33797290468027,
              -33.152076015961725
            ],
            [
              -64.33769865316508,
              -33.152569641443975
            ],
            [
              -64.33763856741064,
              -33.152673196377314
            ],
            [
              -64.33701097552411,
              -33.15339433203327
            ],
            [
              -64.34088527222588,
              -33.15445922510627
            ],
            [
              -64.34186618950352,
              -33.15472881756483
            ],
            [
              -64.34284200791942,
              -33.154731376541314
            ],
            [
              -64.34441695359187,
              -33.15473549052728
            ],
            [
              -64.34608205209382,
              -33.154739204968536
            ],
            [
              -64.34397883828512,
              -33.14799503868245
            ],
            [
              -64.34306917259357,
              -33.1481992141721
            ],
            [
              -64.34248674159774,
              -33.148330171630356
            ],
            [
              -64.34215755631391,
              -33.14723321997839
            ],
            [
              -64.34167076772106,
              -33.14575313232055
            ],
            [
              -64.34163213620234,
              -33.14573807270213
            ],
            [
              -64.34050693631534,
              -33.14599647333624
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 49,
        "codvec": 51,
        "nombre": "Aero Village",
        "nombre_oficial": "Bo. Aero Village",
        "id_oficial": 51,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 205,
        "hogares": 61,
        "area_km2": 1.27,
        "center": [
          -33.15823,
          -64.337846
        ],
        "stats": {
          "demografia": {
            "Total Población": 205,
            "Total Población Femenina": 100,
            "Total Población Masculina": 105,
            "Total Hogares": 61,
            "Total Viviendas": 66,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 67,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 128,
            "Población de Adultos Mayores (65 años y más)": 10,
            "Pob >= 65": 10,
            "Pob < 15": 67,
            "Poblacion Femenina en %": 0.4878048780487805,
            "Poblacion Masculina en %": 0.5121951219512195,
            "Indice de Feminidad": 95.23809523809523,
            "Indice de Envejecimiento": 14.925373134328357
          },
          "habitacional": {
            "Total Hogares": 61,
            "Total Viviendas": 66,
            "Casa": 65,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 1,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 92.42424242424242
          },
          "educacion": {
            "Total Población": 205,
            "Total Población que Asiste": 83,
            "Total Población que Nunca Asistió": 10,
            "Total Población que No Asiste pero Asistió": 112,
            "Total Hombres que Asisten": 43,
            "Total Mujeres que Asisten": 40,
            "Total Hombres que Nunca Asisteron": 5,
            "Total Mujeres que Nunca Asisteron": 5,
            "Total Hombres que No Asisten pero Asistieron": 56,
            "Total Mujeres que No Asisten pero Asistieron": 56,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 10,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 7,
            "Poblacion Total que Asiste a Primario": 31,
            "Poblacion Total que Asiste a Secundario": 24,
            "Poblacion Total que Asiste a Terciario No Universitario": 2,
            "Poblacion Total que Asiste a Universitario de Grado": 7,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 2,
            "Población con Bajo Nivel Educativo": 16,
            "Mujeres con Bajo Nivel Educativo": 7,
            "Hombres con Bajo Nivel Educativo": 9,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 109,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 55,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 54,
            "Poblacion con Secundario Completo o mas": 50,
            "Mujeres con Secundario Completo o mas": 27,
            "Hombres con Secundario Completo o mas": 23,
            "Poblacion con Superior Completo": 19,
            "Mujeres con Superior Completo": 11,
            "Hombres con Superior Completo": 8
          },
          "trabajo": {
            "Población Total en Edad Laboral": 134,
            "Población En Edad Laboral Ocupada": 91,
            "Población En Edad Laboral Desocupada": 5,
            "Población En Edad Laboral Inactiva": 38,
            "Hombres en Edad Laboral": 65,
            "Hombres en Edad Laboral Ocupados": 52,
            "Hombres en Edad Laboral Desocupados": 1,
            "Hombres en Edad Laboral Inactivos": 12,
            "Mujeres en Edad Laboral": 69,
            "Mujeres en Edad Laboral Ocupadas": 39,
            "Mujeres en Edad Laboral Desocupadas": 4,
            "Mujeres en Edad Laboral Inactivas": 26,
            "Total Ocupados en Servicio Domestico": 9,
            "Total Ocupados en Empleada(o) u obrera(o)": 45,
            "Total Ocupados en Cuenta Propia": 29,
            "Total Ocupados en Patrón(a) o empleador(a)": 4,
            "Total Ocupados en Trabajador(a) familiar": 1,
            "Total Ocupados en Ignorado": 3,
            "Total Mujeres Ocupadas en Servicio Domestico": 9,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 16,
            "Total Mujeres Ocupadas en Cuenta Propia": 10,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 1,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 1,
            "Total Mujeres Ocupadas en Ignorado": 2,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 29,
            "Total Hombres Ocupados en Cuenta Propia": 19,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 3,
            "Total Hombres Ocupados en Trabajador(a) familiar": 0,
            "Total Hombres Ocupados en Ignorado": 1,
            "Nini_Total": 7.142857142857142,
            "Nini_Femenino": 14.285714285714285,
            "Nini_Masculino": 0
          },
          "salud": {
            "Total Población": 205,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 125,
            "Total Poblacion con Programas o planes estatales de salud": 10,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 70,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 43,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 72,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 9,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 5,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 4,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 27,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 42,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 1
          },
          "vulnerabilidad": {
            "Total Hogares": 61,
            "NBI general": 6,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 3,
            "NBI Calidad de la vivienda": 0,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33701097552411,
              -33.15339433203327
            ],
            [
              -64.33691276687847,
              -33.153521712838355
            ],
            [
              -64.33585660896765,
              -33.15482136260433
            ],
            [
              -64.33448378995097,
              -33.15631052995964
            ],
            [
              -64.32770157416218,
              -33.160976742992446
            ],
            [
              -64.32777946723623,
              -33.16614378524985
            ],
            [
              -64.34066508452896,
              -33.16600569774057
            ],
            [
              -64.34065436598948,
              -33.164446693385024
            ],
            [
              -64.34064581134025,
              -33.16232348495491
            ],
            [
              -64.34064172780293,
              -33.160211088876224
            ],
            [
              -64.34063643641814,
              -33.15886982728646
            ],
            [
              -64.34063508741804,
              -33.15778827939637
            ],
            [
              -64.34063286437363,
              -33.1567909124646
            ],
            [
              -64.34061338671316,
              -33.15536563007456
            ],
            [
              -64.34061565407237,
              -33.15508955834712
            ],
            [
              -64.34088527222588,
              -33.15445922510627
            ],
            [
              -64.33701097552411,
              -33.15339433203327
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 52,
        "codvec": 42,
        "nombre": "Tiro Federal",
        "nombre_oficial": "Bo. Tiro Federal",
        "id_oficial": 42,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3245,
        "hogares": 1246,
        "area_km2": 1.334,
        "center": [
          -33.132915,
          -64.371128
        ],
        "stats": {
          "demografia": {
            "Total Población": 3245,
            "Total Población Femenina": 1713,
            "Total Población Masculina": 1532,
            "Total Hogares": 1246,
            "Total Viviendas": 1357,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 590,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2112,
            "Población de Adultos Mayores (65 años y más)": 543,
            "Pob >= 65": 543,
            "Pob < 15": 590,
            "Poblacion Femenina en %": 0.52788906009245,
            "Poblacion Masculina en %": 0.4721109399075501,
            "Indice de Feminidad": 111.81462140992167,
            "Indice de Envejecimiento": 92.03389830508475
          },
          "habitacional": {
            "Total Hogares": 1246,
            "Total Viviendas": 1357,
            "Casa": 1223,
            "Rancho": 3,
            "Casilla": 3,
            "Departamento": 123,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.8201915991157
          },
          "educacion": {
            "Total Población": 3245,
            "Total Población que Asiste": 1008,
            "Total Población que Nunca Asistió": 86,
            "Total Población que No Asiste pero Asistió": 2151,
            "Total Hombres que Asisten": 486,
            "Total Mujeres que Asisten": 522,
            "Total Hombres que Nunca Asisteron": 46,
            "Total Mujeres que Nunca Asisteron": 40,
            "Total Hombres que No Asisten pero Asistieron": 999,
            "Total Mujeres que No Asisten pero Asistieron": 1152,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 69,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 89,
            "Poblacion Total que Asiste a Primario": 252,
            "Poblacion Total que Asiste a Secundario": 279,
            "Poblacion Total que Asiste a Terciario No Universitario": 58,
            "Poblacion Total que Asiste a Universitario de Grado": 227,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 34,
            "Población con Bajo Nivel Educativo": 122,
            "Mujeres con Bajo Nivel Educativo": 65,
            "Hombres con Bajo Nivel Educativo": 57,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2234,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1227,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1007,
            "Poblacion con Secundario Completo o mas": 1550,
            "Mujeres con Secundario Completo o mas": 875,
            "Hombres con Secundario Completo o mas": 675,
            "Poblacion con Superior Completo": 661,
            "Mujeres con Superior Completo": 421,
            "Hombres con Superior Completo": 240
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2618,
            "Población En Edad Laboral Ocupada": 1653,
            "Población En Edad Laboral Desocupada": 101,
            "Población En Edad Laboral Inactiva": 864,
            "Hombres en Edad Laboral": 1215,
            "Hombres en Edad Laboral Ocupados": 859,
            "Hombres en Edad Laboral Desocupados": 46,
            "Hombres en Edad Laboral Inactivos": 310,
            "Mujeres en Edad Laboral": 1404,
            "Mujeres en Edad Laboral Ocupadas": 794,
            "Mujeres en Edad Laboral Desocupadas": 55,
            "Mujeres en Edad Laboral Inactivas": 555,
            "Total Ocupados en Servicio Domestico": 61,
            "Total Ocupados en Empleada(o) u obrera(o)": 784,
            "Total Ocupados en Cuenta Propia": 593,
            "Total Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Ocupados en Trabajador(a) familiar": 58,
            "Total Ocupados en Ignorado": 64,
            "Total Mujeres Ocupadas en Servicio Domestico": 57,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 385,
            "Total Mujeres Ocupadas en Cuenta Propia": 269,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 26,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 26,
            "Total Mujeres Ocupadas en Ignorado": 31,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 399,
            "Total Hombres Ocupados en Cuenta Propia": 324,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 67,
            "Total Hombres Ocupados en Trabajador(a) familiar": 32,
            "Total Hombres Ocupados en Ignorado": 33,
            "Nini_Total": 5.450236966824645,
            "Nini_Femenino": 4.712041884816754,
            "Nini_Masculino": 6.0606060606060606
          },
          "salud": {
            "Total Población": 3245,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2758,
            "Total Poblacion con Programas o planes estatales de salud": 73,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 415,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 590,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1637,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 531,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 23,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 44,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 5,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 94,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 315,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 6
          },
          "vulnerabilidad": {
            "Total Hogares": 1246,
            "NBI general": 12,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 2,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37882155583715,
              -33.128503195223814
            ],
            [
              -64.37728721204381,
              -33.128904102359606
            ],
            [
              -64.37581182772995,
              -33.129282103923146
            ],
            [
              -64.37581037171309,
              -33.12928245591911
            ],
            [
              -64.37275157320686,
              -33.13002188513991
            ],
            [
              -64.37137459055243,
              -33.13035634905536
            ],
            [
              -64.37124179884076,
              -33.13038860273124
            ],
            [
              -64.37124036701124,
              -33.130388960519255
            ],
            [
              -64.3682675778878,
              -33.13113176472603
            ],
            [
              -64.36682681880643,
              -33.131491031060314
            ],
            [
              -64.36552421505917,
              -33.13182944633041
            ],
            [
              -64.36289749612435,
              -33.13245978260195
            ],
            [
              -64.36297407557792,
              -33.13264318243758
            ],
            [
              -64.36062932390114,
              -33.1331840043062
            ],
            [
              -64.35910989765294,
              -33.133540248148904
            ],
            [
              -64.35980158875984,
              -33.13568346036886
            ],
            [
              -64.35993127114897,
              -33.13611671690742
            ],
            [
              -64.36071152072523,
              -33.13872335742581
            ],
            [
              -64.36072429435909,
              -33.13872046089065
            ],
            [
              -64.36300831402681,
              -33.138202281595056
            ],
            [
              -64.36445959353118,
              -33.13787330467453
            ],
            [
              -64.36499286225317,
              -33.137752239833276
            ],
            [
              -64.36499249251415,
              -33.137751358322994
            ],
            [
              -64.36486130097926,
              -33.13740322709023
            ],
            [
              -64.36486076147735,
              -33.1374018212768
            ],
            [
              -64.36854790163616,
              -33.136462192124384
            ],
            [
              -64.37240551423933,
              -33.13550876059295
            ],
            [
              -64.37325662975897,
              -33.13529226498846
            ],
            [
              -64.3745701014822,
              -33.13496422676627
            ],
            [
              -64.37726862590107,
              -33.13428525701509
            ],
            [
              -64.37738263046649,
              -33.13425657107272
            ],
            [
              -64.380514366322,
              -33.13345643181606
            ],
            [
              -64.38204341760539,
              -33.13308698704655
            ],
            [
              -64.38357129191112,
              -33.132728332749075
            ],
            [
              -64.383579124165,
              -33.12730619372931
            ],
            [
              -64.38333930555832,
              -33.12736008048989
            ],
            [
              -64.3817967516961,
              -33.12773628050972
            ],
            [
              -64.38026189733039,
              -33.12813409255746
            ],
            [
              -64.37883123281745,
              -33.12850066666443
            ],
            [
              -64.37882155583715,
              -33.128503195223814
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 53,
        "codvec": 14,
        "nombre": "Parque Bimaco",
        "nombre_oficial": "Bo. Parque Bimaco",
        "id_oficial": 14,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2757,
        "hogares": 1037,
        "area_km2": 0.594,
        "center": [
          -33.138978,
          -64.370523
        ],
        "stats": {
          "demografia": {
            "Total Población": 2757,
            "Total Población Femenina": 1439,
            "Total Población Masculina": 1318,
            "Total Hogares": 1037,
            "Total Viviendas": 1112,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 533,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1756,
            "Población de Adultos Mayores (65 años y más)": 468,
            "Pob >= 65": 468,
            "Pob < 15": 533,
            "Poblacion Femenina en %": 0.5219441421835328,
            "Poblacion Masculina en %": 0.4780558578164672,
            "Indice de Feminidad": 109.18057663125948,
            "Indice de Envejecimiento": 87.8048780487805
          },
          "habitacional": {
            "Total Hogares": 1037,
            "Total Viviendas": 1112,
            "Casa": 1074,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 34,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 93.25539568345323
          },
          "educacion": {
            "Total Población": 2757,
            "Total Población que Asiste": 883,
            "Total Población que Nunca Asistió": 73,
            "Total Población que No Asiste pero Asistió": 1801,
            "Total Hombres que Asisten": 451,
            "Total Mujeres que Asisten": 432,
            "Total Hombres que Nunca Asisteron": 37,
            "Total Mujeres que Nunca Asisteron": 36,
            "Total Hombres que No Asisten pero Asistieron": 830,
            "Total Mujeres que No Asisten pero Asistieron": 971,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 76,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 56,
            "Poblacion Total que Asiste a Primario": 261,
            "Poblacion Total que Asiste a Secundario": 265,
            "Poblacion Total que Asiste a Terciario No Universitario": 44,
            "Poblacion Total que Asiste a Universitario de Grado": 164,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 17,
            "Población con Bajo Nivel Educativo": 113,
            "Mujeres con Bajo Nivel Educativo": 53,
            "Hombres con Bajo Nivel Educativo": 60,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1879,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1019,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 860,
            "Poblacion con Secundario Completo o mas": 1312,
            "Mujeres con Secundario Completo o mas": 738,
            "Hombres con Secundario Completo o mas": 574,
            "Poblacion con Superior Completo": 582,
            "Mujeres con Superior Completo": 359,
            "Hombres con Superior Completo": 223
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2188,
            "Población En Edad Laboral Ocupada": 1331,
            "Población En Edad Laboral Desocupada": 64,
            "Población En Edad Laboral Inactiva": 793,
            "Hombres en Edad Laboral": 1018,
            "Hombres en Edad Laboral Ocupados": 700,
            "Hombres en Edad Laboral Desocupados": 29,
            "Hombres en Edad Laboral Inactivos": 289,
            "Mujeres en Edad Laboral": 1170,
            "Mujeres en Edad Laboral Ocupadas": 631,
            "Mujeres en Edad Laboral Desocupadas": 36,
            "Mujeres en Edad Laboral Inactivas": 503,
            "Total Ocupados en Servicio Domestico": 72,
            "Total Ocupados en Empleada(o) u obrera(o)": 646,
            "Total Ocupados en Cuenta Propia": 448,
            "Total Ocupados en Patrón(a) o empleador(a)": 69,
            "Total Ocupados en Trabajador(a) familiar": 42,
            "Total Ocupados en Ignorado": 54,
            "Total Mujeres Ocupadas en Servicio Domestico": 67,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 298,
            "Total Mujeres Ocupadas en Cuenta Propia": 197,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 21,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 21,
            "Total Mujeres Ocupadas en Ignorado": 27,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 348,
            "Total Hombres Ocupados en Cuenta Propia": 251,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Hombres Ocupados en Trabajador(a) familiar": 21,
            "Total Hombres Ocupados en Ignorado": 27,
            "Nini_Total": 5.491329479768786,
            "Nini_Femenino": 5.454545454545454,
            "Nini_Masculino": 5.524861878453039
          },
          "salud": {
            "Total Población": 2757,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2363,
            "Total Poblacion con Programas o planes estatales de salud": 75,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 320,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 550,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1354,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 459,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 15,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 53,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 7,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 86,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 232,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 2
          },
          "vulnerabilidad": {
            "Total Hogares": 1037,
            "NBI general": 10,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 3,
            "NBI Calidad de la vivienda": 4,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37726862590107,
              -33.13428525701509
            ],
            [
              -64.3745701014822,
              -33.13496422676627
            ],
            [
              -64.37325662975897,
              -33.13529226498846
            ],
            [
              -64.37240551423933,
              -33.13550876059295
            ],
            [
              -64.36854790163616,
              -33.136462192124384
            ],
            [
              -64.36486076147735,
              -33.1374018212768
            ],
            [
              -64.36486130097926,
              -33.13740322709023
            ],
            [
              -64.36499249251415,
              -33.137751358322994
            ],
            [
              -64.36499286225317,
              -33.137752239833276
            ],
            [
              -64.36553987369344,
              -33.139056371120006
            ],
            [
              -64.36605753010538,
              -33.1403213142775
            ],
            [
              -64.36605857558156,
              -33.14032412086463
            ],
            [
              -64.3665327763539,
              -33.14159709524193
            ],
            [
              -64.36653507403977,
              -33.141604304245085
            ],
            [
              -64.36693802787067,
              -33.142868554152194
            ],
            [
              -64.36693936007543,
              -33.14287295271856
            ],
            [
              -64.3682290880988,
              -33.14258689691594
            ],
            [
              -64.36982280920921,
              -33.142232919359465
            ],
            [
              -64.37051220991364,
              -33.14207524384377
            ],
            [
              -64.37005750760902,
              -33.14081085242326
            ],
            [
              -64.36983983105453,
              -33.14018531382151
            ],
            [
              -64.37135384326119,
              -33.13980380682258
            ],
            [
              -64.37286556557139,
              -33.139445769446034
            ],
            [
              -64.37286604161568,
              -33.13944565785591
            ],
            [
              -64.37333390401918,
              -33.139335984651574
            ],
            [
              -64.374838754003,
              -33.13898321401756
            ],
            [
              -64.3771002640119,
              -33.13846949231982
            ],
            [
              -64.37856934676026,
              -33.13812602179236
            ],
            [
              -64.37867878081562,
              -33.13809826745706
            ],
            [
              -64.37726862590107,
              -33.13428525701509
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 54,
        "codvec": 52,
        "nombre": "Residencial Castelli I",
        "nombre_oficial": "Bo. Residencial Castelli I",
        "id_oficial": 52,
        "zona": "Oeste",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.579,
        "center": [
          -33.140974,
          -64.379431
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37867878081562,
              -33.13809826745706
            ],
            [
              -64.37856934676026,
              -33.13812602179236
            ],
            [
              -64.3771002640119,
              -33.13846949231982
            ],
            [
              -64.374838754003,
              -33.13898321401756
            ],
            [
              -64.37333390401918,
              -33.139335984651574
            ],
            [
              -64.37286604161568,
              -33.13944565785591
            ],
            [
              -64.3731052583095,
              -33.140086318762556
            ],
            [
              -64.37387706824583,
              -33.13989113017621
            ],
            [
              -64.37432034260515,
              -33.141189348306675
            ],
            [
              -64.37475226630917,
              -33.142454283058754
            ],
            [
              -64.37518479161628,
              -33.14372093941194
            ],
            [
              -64.37562582099832,
              -33.145012458585136
            ],
            [
              -64.37562678019097,
              -33.1450122376759
            ],
            [
              -64.37731793960464,
              -33.1446180438647
            ],
            [
              -64.37913637385242,
              -33.144193600990015
            ],
            [
              -64.38164056450647,
              -33.1436061302074
            ],
            [
              -64.38177189484078,
              -33.14357558987064
            ],
            [
              -64.38180487568654,
              -33.14367294075559
            ],
            [
              -64.38180490659859,
              -33.14367491254787
            ],
            [
              -64.38182626552369,
              -33.143670167832056
            ],
            [
              -64.38198539987454,
              -33.143631213279754
            ],
            [
              -64.38341067695191,
              -33.14328745184374
            ],
            [
              -64.38351710802964,
              -33.14326206586473
            ],
            [
              -64.38350996083727,
              -33.14104608278331
            ],
            [
              -64.38351972803103,
              -33.1407726200625
            ],
            [
              -64.38351040224202,
              -33.14021164651551
            ],
            [
              -64.38350919043555,
              -33.139670361561066
            ],
            [
              -64.38351665659548,
              -33.13911768417826
            ],
            [
              -64.38353085452889,
              -33.1383033765912
            ],
            [
              -64.38353065070102,
              -33.136894259249225
            ],
            [
              -64.38341231859889,
              -33.13691932292742
            ],
            [
              -64.38179287179568,
              -33.137308433817374
            ],
            [
              -64.38003067522573,
              -33.13777235666679
            ],
            [
              -64.37867878081562,
              -33.13809826745706
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 55,
        "codvec": 22,
        "nombre": "Indio Felipe Rosas",
        "nombre_oficial": "Bo. Indio Felipe Rosas",
        "id_oficial": 22,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1117,
        "hogares": 415,
        "area_km2": 0.193,
        "center": [
          -33.139777,
          -64.363563
        ],
        "stats": {
          "demografia": {
            "Total Población": 1117,
            "Total Población Femenina": 568,
            "Total Población Masculina": 549,
            "Total Hogares": 415,
            "Total Viviendas": 453,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 210,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 722,
            "Población de Adultos Mayores (65 años y más)": 185,
            "Pob >= 65": 185,
            "Pob < 15": 210,
            "Poblacion Femenina en %": 0.5085049239033125,
            "Poblacion Masculina en %": 0.4914950760966876,
            "Indice de Feminidad": 103.46083788706738,
            "Indice de Envejecimiento": 88.09523809523809
          },
          "habitacional": {
            "Total Hogares": 415,
            "Total Viviendas": 453,
            "Casa": 417,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 31,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 91.61147902869757
          },
          "educacion": {
            "Total Población": 1117,
            "Total Población que Asiste": 326,
            "Total Población que Nunca Asistió": 58,
            "Total Población que No Asiste pero Asistió": 733,
            "Total Hombres que Asisten": 162,
            "Total Mujeres que Asisten": 164,
            "Total Hombres que Nunca Asisteron": 33,
            "Total Mujeres que Nunca Asisteron": 25,
            "Total Hombres que No Asisten pero Asistieron": 354,
            "Total Mujeres que No Asisten pero Asistieron": 379,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 17,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 27,
            "Poblacion Total que Asiste a Primario": 95,
            "Poblacion Total que Asiste a Secundario": 101,
            "Poblacion Total que Asiste a Terciario No Universitario": 20,
            "Poblacion Total que Asiste a Universitario de Grado": 62,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 4,
            "Población con Bajo Nivel Educativo": 76,
            "Mujeres con Bajo Nivel Educativo": 35,
            "Hombres con Bajo Nivel Educativo": 41,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 758,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 400,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 358,
            "Poblacion con Secundario Completo o mas": 420,
            "Mujeres con Secundario Completo o mas": 241,
            "Hombres con Secundario Completo o mas": 179,
            "Poblacion con Superior Completo": 139,
            "Mujeres con Superior Completo": 88,
            "Hombres con Superior Completo": 51
          },
          "trabajo": {
            "Población Total en Edad Laboral": 893,
            "Población En Edad Laboral Ocupada": 535,
            "Población En Edad Laboral Desocupada": 34,
            "Población En Edad Laboral Inactiva": 324,
            "Hombres en Edad Laboral": 427,
            "Hombres en Edad Laboral Ocupados": 292,
            "Hombres en Edad Laboral Desocupados": 14,
            "Hombres en Edad Laboral Inactivos": 121,
            "Mujeres en Edad Laboral": 466,
            "Mujeres en Edad Laboral Ocupadas": 243,
            "Mujeres en Edad Laboral Desocupadas": 20,
            "Mujeres en Edad Laboral Inactivas": 203,
            "Total Ocupados en Servicio Domestico": 45,
            "Total Ocupados en Empleada(o) u obrera(o)": 248,
            "Total Ocupados en Cuenta Propia": 177,
            "Total Ocupados en Patrón(a) o empleador(a)": 28,
            "Total Ocupados en Trabajador(a) familiar": 14,
            "Total Ocupados en Ignorado": 23,
            "Total Mujeres Ocupadas en Servicio Domestico": 44,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 104,
            "Total Mujeres Ocupadas en Cuenta Propia": 69,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 6,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 6,
            "Total Mujeres Ocupadas en Ignorado": 14,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 144,
            "Total Hombres Ocupados en Cuenta Propia": 108,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 22,
            "Total Hombres Ocupados en Trabajador(a) familiar": 8,
            "Total Hombres Ocupados en Ignorado": 9,
            "Nini_Total": 6.756756756756757,
            "Nini_Femenino": 7.142857142857142,
            "Nini_Masculino": 6.41025641025641
          },
          "salud": {
            "Total Población": 1117,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 839,
            "Total Poblacion con Programas o planes estatales de salud": 40,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 238,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 176,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 485,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 178,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 12,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 24,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 67,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 167,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 4
          },
          "vulnerabilidad": {
            "Total Hogares": 415,
            "NBI general": 16,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 6,
            "NBI Calidad de la vivienda": 5,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36071152072523,
              -33.13872335742581
            ],
            [
              -64.36112156463076,
              -33.1400584570992
            ],
            [
              -64.36151894781777,
              -33.14132316761592
            ],
            [
              -64.36191346425363,
              -33.14260159777373
            ],
            [
              -64.36653507403977,
              -33.141604304245085
            ],
            [
              -64.3665327763539,
              -33.14159709524193
            ],
            [
              -64.36605857558156,
              -33.14032412086463
            ],
            [
              -64.36605753010538,
              -33.1403213142775
            ],
            [
              -64.36553987369344,
              -33.139056371120006
            ],
            [
              -64.36499286225317,
              -33.137752239833276
            ],
            [
              -64.36445959353118,
              -33.13787330467453
            ],
            [
              -64.36300831402681,
              -33.138202281595056
            ],
            [
              -64.36072429435909,
              -33.13872046089065
            ],
            [
              -64.36071152072523,
              -33.13872335742581
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 56,
        "codvec": 8,
        "nombre": "San Eduardo",
        "nombre_oficial": "Bo. San Eduardo",
        "id_oficial": 8,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1648,
        "hogares": 525,
        "area_km2": 0.239,
        "center": [
          -33.14207,
          -64.372539
        ],
        "stats": {
          "demografia": {
            "Total Población": 1648,
            "Total Población Femenina": 835,
            "Total Población Masculina": 813,
            "Total Hogares": 525,
            "Total Viviendas": 551,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 373,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1093,
            "Población de Adultos Mayores (65 años y más)": 182,
            "Pob >= 65": 182,
            "Pob < 15": 373,
            "Poblacion Femenina en %": 0.5066747572815534,
            "Poblacion Masculina en %": 0.4933252427184466,
            "Indice de Feminidad": 102.70602706027061,
            "Indice de Envejecimiento": 48.793565683646115
          },
          "habitacional": {
            "Total Hogares": 525,
            "Total Viviendas": 551,
            "Casa": 519,
            "Rancho": 6,
            "Casilla": 3,
            "Departamento": 21,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.28130671506352
          },
          "educacion": {
            "Total Población": 1648,
            "Total Población que Asiste": 571,
            "Total Población que Nunca Asistió": 76,
            "Total Población que No Asiste pero Asistió": 1001,
            "Total Hombres que Asisten": 282,
            "Total Mujeres que Asisten": 289,
            "Total Hombres que Nunca Asisteron": 39,
            "Total Mujeres que Nunca Asisteron": 37,
            "Total Hombres que No Asisten pero Asistieron": 492,
            "Total Mujeres que No Asisten pero Asistieron": 509,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 34,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 42,
            "Poblacion Total que Asiste a Primario": 170,
            "Poblacion Total que Asiste a Secundario": 204,
            "Poblacion Total que Asiste a Terciario No Universitario": 28,
            "Poblacion Total que Asiste a Universitario de Grado": 87,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 132,
            "Mujeres con Bajo Nivel Educativo": 59,
            "Hombres con Bajo Nivel Educativo": 73,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1010,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 530,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 480,
            "Poblacion con Secundario Completo o mas": 434,
            "Mujeres con Secundario Completo o mas": 252,
            "Hombres con Secundario Completo o mas": 182,
            "Poblacion con Superior Completo": 133,
            "Mujeres con Superior Completo": 91,
            "Hombres con Superior Completo": 42
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1246,
            "Población En Edad Laboral Ocupada": 780,
            "Población En Edad Laboral Desocupada": 68,
            "Población En Edad Laboral Inactiva": 398,
            "Hombres en Edad Laboral": 598,
            "Hombres en Edad Laboral Ocupados": 441,
            "Hombres en Edad Laboral Desocupados": 24,
            "Hombres en Edad Laboral Inactivos": 133,
            "Mujeres en Edad Laboral": 648,
            "Mujeres en Edad Laboral Ocupadas": 339,
            "Mujeres en Edad Laboral Desocupadas": 44,
            "Mujeres en Edad Laboral Inactivas": 265,
            "Total Ocupados en Servicio Domestico": 84,
            "Total Ocupados en Empleada(o) u obrera(o)": 401,
            "Total Ocupados en Cuenta Propia": 223,
            "Total Ocupados en Patrón(a) o empleador(a)": 31,
            "Total Ocupados en Trabajador(a) familiar": 18,
            "Total Ocupados en Ignorado": 23,
            "Total Mujeres Ocupadas en Servicio Domestico": 82,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 144,
            "Total Mujeres Ocupadas en Cuenta Propia": 89,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 8,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 7,
            "Total Mujeres Ocupadas en Ignorado": 9,
            "Total Hombres Ocupados en Servicio Domestico": 2,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 257,
            "Total Hombres Ocupados en Cuenta Propia": 134,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 23,
            "Total Hombres Ocupados en Trabajador(a) familiar": 11,
            "Total Hombres Ocupados en Ignorado": 14,
            "Nini_Total": 7.547169811320755,
            "Nini_Femenino": 10.37037037037037,
            "Nini_Masculino": 4.615384615384616
          },
          "salud": {
            "Total Población": 1648,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1032,
            "Total Poblacion con Programas o planes estatales de salud": 83,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 532,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 256,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 601,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 175,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 30,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 52,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 168,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 357,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 7
          },
          "vulnerabilidad": {
            "Total Hogares": 525,
            "NBI general": 24,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 14,
            "NBI Calidad de la vivienda": 5,
            "NBI Capacidad de subsistencia": 3
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37286604161568,
              -33.13944565785591
            ],
            [
              -64.37286556557139,
              -33.139445769446034
            ],
            [
              -64.37135384326119,
              -33.13980380682258
            ],
            [
              -64.36983983105453,
              -33.14018531382151
            ],
            [
              -64.37005750760902,
              -33.14081085242326
            ],
            [
              -64.37051220991364,
              -33.14207524384377
            ],
            [
              -64.37051467094848,
              -33.142082087137865
            ],
            [
              -64.37052512999469,
              -33.14211224723842
            ],
            [
              -64.371385713194,
              -33.14463385443975
            ],
            [
              -64.37183346157002,
              -33.14588234615927
            ],
            [
              -64.37268412812104,
              -33.14568875712557
            ],
            [
              -64.37406774307772,
              -33.14537128445524
            ],
            [
              -64.37562582099832,
              -33.145012458585136
            ],
            [
              -64.37518479161628,
              -33.14372093941194
            ],
            [
              -64.37475226630917,
              -33.142454283058754
            ],
            [
              -64.37432034260515,
              -33.141189348306675
            ],
            [
              -64.37387706824583,
              -33.13989113017621
            ],
            [
              -64.3731052583095,
              -33.140086318762556
            ],
            [
              -64.37286604161568,
              -33.13944565785591
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 57,
        "codvec": 25,
        "nombre": "Casanovas",
        "nombre_oficial": "Bo. Casanovas",
        "id_oficial": 25,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2536,
        "hogares": 774,
        "area_km2": 1.357,
        "center": [
          -33.146772,
          -64.374631
        ],
        "stats": {
          "demografia": {
            "Total Población": 2536,
            "Total Población Femenina": 1271,
            "Total Población Masculina": 1265,
            "Total Hogares": 774,
            "Total Viviendas": 820,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 674,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1640,
            "Población de Adultos Mayores (65 años y más)": 222,
            "Pob >= 65": 222,
            "Pob < 15": 674,
            "Poblacion Femenina en %": 0.5011829652996845,
            "Poblacion Masculina en %": 0.49881703470031546,
            "Indice de Feminidad": 100.47430830039525,
            "Indice de Envejecimiento": 32.93768545994065
          },
          "habitacional": {
            "Total Hogares": 774,
            "Total Viviendas": 820,
            "Casa": 772,
            "Rancho": 4,
            "Casilla": 2,
            "Departamento": 39,
            "Pieza en inquilinato, hotel familiar o pensión": 3,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.39024390243902
          },
          "educacion": {
            "Total Población": 2536,
            "Total Población que Asiste": 901,
            "Total Población que Nunca Asistió": 150,
            "Total Población que No Asiste pero Asistió": 1485,
            "Total Hombres que Asisten": 441,
            "Total Mujeres que Asisten": 460,
            "Total Hombres que Nunca Asisteron": 81,
            "Total Mujeres que Nunca Asisteron": 69,
            "Total Hombres que No Asisten pero Asistieron": 743,
            "Total Mujeres que No Asisten pero Asistieron": 742,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 58,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 79,
            "Poblacion Total que Asiste a Primario": 308,
            "Poblacion Total que Asiste a Secundario": 340,
            "Poblacion Total que Asiste a Terciario No Universitario": 29,
            "Poblacion Total que Asiste a Universitario de Grado": 79,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 8,
            "Población con Bajo Nivel Educativo": 270,
            "Mujeres con Bajo Nivel Educativo": 119,
            "Hombres con Bajo Nivel Educativo": 151,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1432,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 737,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 695,
            "Poblacion con Secundario Completo o mas": 469,
            "Mujeres con Secundario Completo o mas": 280,
            "Hombres con Secundario Completo o mas": 189,
            "Poblacion con Superior Completo": 104,
            "Mujeres con Superior Completo": 73,
            "Hombres con Superior Completo": 31
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1809,
            "Población En Edad Laboral Ocupada": 1128,
            "Población En Edad Laboral Desocupada": 106,
            "Población En Edad Laboral Inactiva": 575,
            "Hombres en Edad Laboral": 897,
            "Hombres en Edad Laboral Ocupados": 660,
            "Hombres en Edad Laboral Desocupados": 34,
            "Hombres en Edad Laboral Inactivos": 203,
            "Mujeres en Edad Laboral": 911,
            "Mujeres en Edad Laboral Ocupadas": 468,
            "Mujeres en Edad Laboral Desocupadas": 71,
            "Mujeres en Edad Laboral Inactivas": 372,
            "Total Ocupados en Servicio Domestico": 148,
            "Total Ocupados en Empleada(o) u obrera(o)": 543,
            "Total Ocupados en Cuenta Propia": 324,
            "Total Ocupados en Patrón(a) o empleador(a)": 48,
            "Total Ocupados en Trabajador(a) familiar": 26,
            "Total Ocupados en Ignorado": 39,
            "Total Mujeres Ocupadas en Servicio Domestico": 148,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 170,
            "Total Mujeres Ocupadas en Cuenta Propia": 112,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 10,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 12,
            "Total Mujeres Ocupadas en Ignorado": 16,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 373,
            "Total Hombres Ocupados en Cuenta Propia": 212,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 38,
            "Total Hombres Ocupados en Trabajador(a) familiar": 14,
            "Total Hombres Ocupados en Ignorado": 23,
            "Nini_Total": 10.48951048951049,
            "Nini_Femenino": 15.763546798029557,
            "Nini_Masculino": 5.752212389380531
          },
          "salud": {
            "Total Población": 2536,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1179,
            "Total Poblacion con Programas o planes estatales de salud": 229,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1127,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 314,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 656,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 209,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 92,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 137,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 427,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 687,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 13
          },
          "vulnerabilidad": {
            "Total Hogares": 774,
            "NBI general": 52,
            "NBI Escolaridad": 10,
            "NBI Condiciones Sanitarias": 7,
            "NBI Hacinamiento": 29,
            "NBI Calidad de la vivienda": 4,
            "NBI Capacidad de subsistencia": 6
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37051220991364,
              -33.14207524384377
            ],
            [
              -64.36982280920921,
              -33.142232919359465
            ],
            [
              -64.3682290880988,
              -33.14258689691594
            ],
            [
              -64.36693936007543,
              -33.14287295271856
            ],
            [
              -64.36733153698113,
              -33.14416778976853
            ],
            [
              -64.3673331508584,
              -33.14417292911262
            ],
            [
              -64.36773521135062,
              -33.145453258149196
            ],
            [
              -64.36773932239436,
              -33.14546634922248
            ],
            [
              -64.36813109762802,
              -33.146758665052566
            ],
            [
              -64.36813136827851,
              -33.14675955781
            ],
            [
              -64.36851906355642,
              -33.148038864532715
            ],
            [
              -64.36885116891942,
              -33.149155666411495
            ],
            [
              -64.36908973364865,
              -33.14997430962385
            ],
            [
              -64.3692734116544,
              -33.15062062372403
            ],
            [
              -64.37082147559961,
              -33.1502869436549
            ],
            [
              -64.37234383637926,
              -33.14995703599531
            ],
            [
              -64.37382516346948,
              -33.149627541972166
            ],
            [
              -64.37422500167722,
              -33.15091649259528
            ],
            [
              -64.37461835110312,
              -33.15221375843808
            ],
            [
              -64.37501950353665,
              -33.153492990495124
            ],
            [
              -64.37519109606556,
              -33.1540979454921
            ],
            [
              -64.37517484515152,
              -33.15413143984165
            ],
            [
              -64.37491620233224,
              -33.154437391759735
            ],
            [
              -64.3749182067319,
              -33.15448809396315
            ],
            [
              -64.3824956353729,
              -33.15453274189658
            ],
            [
              -64.38351481208893,
              -33.15338636371555
            ],
            [
              -64.38352399174856,
              -33.14870728890462
            ],
            [
              -64.38354123994104,
              -33.146143937703776
            ],
            [
              -64.38352487164333,
              -33.143260214080705
            ],
            [
              -64.38351710802964,
              -33.14326206586473
            ],
            [
              -64.38341067695191,
              -33.14328745184374
            ],
            [
              -64.38198539987454,
              -33.143631213279754
            ],
            [
              -64.38182626552369,
              -33.143670167832056
            ],
            [
              -64.38180490659859,
              -33.14367491254787
            ],
            [
              -64.38180487568654,
              -33.14367294075559
            ],
            [
              -64.38177189484078,
              -33.14357558987064
            ],
            [
              -64.38164056450647,
              -33.1436061302074
            ],
            [
              -64.37913637385242,
              -33.144193600990015
            ],
            [
              -64.37731793960464,
              -33.1446180438647
            ],
            [
              -64.37562678019097,
              -33.1450122376759
            ],
            [
              -64.37562582099832,
              -33.145012458585136
            ],
            [
              -64.37406774307772,
              -33.14537128445524
            ],
            [
              -64.37268412812104,
              -33.14568875712557
            ],
            [
              -64.37183346157002,
              -33.14588234615927
            ],
            [
              -64.371385713194,
              -33.14463385443975
            ],
            [
              -64.37052512999469,
              -33.14211224723842
            ],
            [
              -64.37051467094848,
              -33.142082087137865
            ],
            [
              -64.37051220991364,
              -33.14207524384377
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 48,
        "codvec": 99,
        "nombre": "S/D N.º 3 - Sector A Alberdi",
        "nombre_oficial": "S/D N.º 3 - Sector A Alberdi",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.151541,
          -64.336418
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33970128739195,
              -33.14819656049226
            ],
            [
              -64.33149574087463,
              -33.150052239206865
            ],
            [
              -64.33171818351148,
              -33.15073475924333
            ],
            [
              -64.33205073734604,
              -33.15175787829966
            ],
            [
              -64.33228319781259,
              -33.15252264408284
            ],
            [
              -64.33251268011695,
              -33.15326618143464
            ],
            [
              -64.33299974959009,
              -33.15481130875066
            ],
            [
              -64.33585660896765,
              -33.15482136260433
            ],
            [
              -64.33691276687847,
              -33.153521712838355
            ],
            [
              -64.33701097552411,
              -33.15339433203327
            ],
            [
              -64.33763856741064,
              -33.152673196377314
            ],
            [
              -64.33769865316508,
              -33.152569641443975
            ],
            [
              -64.33797290468027,
              -33.152076015961725
            ],
            [
              -64.33798960241306,
              -33.15204596150914
            ],
            [
              -64.33855251376032,
              -33.15098388751028
            ],
            [
              -64.33862847075576,
              -33.150834323702526
            ],
            [
              -64.3386932917134,
              -33.150702701842505
            ],
            [
              -64.33938732603485,
              -33.149053138232226
            ],
            [
              -64.33954817275018,
              -33.14861430377402
            ],
            [
              -64.33970128739195,
              -33.14819656049226
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 60,
        "codvec": 3,
        "nombre": "San José de Calasanz",
        "nombre_oficial": "Bo. San José de Calasanz",
        "id_oficial": 3,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2762,
        "hogares": 1124,
        "area_km2": 0.928,
        "center": [
          -33.110117,
          -64.351378
        ],
        "stats": {
          "demografia": {
            "Total Población": 2762,
            "Total Población Femenina": 1444,
            "Total Población Masculina": 1318,
            "Total Hogares": 1124,
            "Total Viviendas": 1319,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 555,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1833,
            "Población de Adultos Mayores (65 años y más)": 374,
            "Pob >= 65": 374,
            "Pob < 15": 555,
            "Poblacion Femenina en %": 0.5228095582910934,
            "Poblacion Masculina en %": 0.47719044170890657,
            "Indice de Feminidad": 109.55993930197268,
            "Indice de Envejecimiento": 67.38738738738739
          },
          "habitacional": {
            "Total Hogares": 1124,
            "Total Viviendas": 1319,
            "Casa": 767,
            "Rancho": 6,
            "Casilla": 0,
            "Departamento": 538,
            "Pieza en inquilinato, hotel familiar o pensión": 6,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 85.21607278241092
          },
          "educacion": {
            "Total Población": 2762,
            "Total Población que Asiste": 831,
            "Total Población que Nunca Asistió": 142,
            "Total Población que No Asiste pero Asistió": 1789,
            "Total Hombres que Asisten": 377,
            "Total Mujeres que Asisten": 454,
            "Total Hombres que Nunca Asisteron": 60,
            "Total Mujeres que Nunca Asisteron": 82,
            "Total Hombres que No Asisten pero Asistieron": 881,
            "Total Mujeres que No Asisten pero Asistieron": 908,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 57,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 67,
            "Poblacion Total que Asiste a Primario": 239,
            "Poblacion Total que Asiste a Secundario": 236,
            "Poblacion Total que Asiste a Terciario No Universitario": 46,
            "Poblacion Total que Asiste a Universitario de Grado": 166,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 20,
            "Población con Bajo Nivel Educativo": 211,
            "Mujeres con Bajo Nivel Educativo": 110,
            "Hombres con Bajo Nivel Educativo": 101,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1823,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 975,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 848,
            "Poblacion con Secundario Completo o mas": 926,
            "Mujeres con Secundario Completo o mas": 521,
            "Hombres con Secundario Completo o mas": 405,
            "Poblacion con Superior Completo": 336,
            "Mujeres con Superior Completo": 207,
            "Hombres con Superior Completo": 129
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2181,
            "Población En Edad Laboral Ocupada": 1352,
            "Población En Edad Laboral Desocupada": 115,
            "Población En Edad Laboral Inactiva": 714,
            "Hombres en Edad Laboral": 1039,
            "Hombres en Edad Laboral Ocupados": 746,
            "Hombres en Edad Laboral Desocupados": 48,
            "Hombres en Edad Laboral Inactivos": 245,
            "Mujeres en Edad Laboral": 1142,
            "Mujeres en Edad Laboral Ocupadas": 606,
            "Mujeres en Edad Laboral Desocupadas": 67,
            "Mujeres en Edad Laboral Inactivas": 469,
            "Total Ocupados en Servicio Domestico": 129,
            "Total Ocupados en Empleada(o) u obrera(o)": 637,
            "Total Ocupados en Cuenta Propia": 446,
            "Total Ocupados en Patrón(a) o empleador(a)": 61,
            "Total Ocupados en Trabajador(a) familiar": 38,
            "Total Ocupados en Ignorado": 41,
            "Total Mujeres Ocupadas en Servicio Domestico": 124,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 259,
            "Total Mujeres Ocupadas en Cuenta Propia": 167,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 18,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 18,
            "Total Mujeres Ocupadas en Ignorado": 20,
            "Total Hombres Ocupados en Servicio Domestico": 5,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 378,
            "Total Hombres Ocupados en Cuenta Propia": 279,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 43,
            "Total Hombres Ocupados en Trabajador(a) familiar": 20,
            "Total Hombres Ocupados en Ignorado": 21,
            "Nini_Total": 9.635416666666668,
            "Nini_Femenino": 12.290502793296088,
            "Nini_Masculino": 7.317073170731707
          },
          "salud": {
            "Total Población": 2762,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1652,
            "Total Poblacion con Programas o planes estatales de salud": 146,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 963,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 312,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 987,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 353,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 42,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 98,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 6,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 289,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 659,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 15
          },
          "vulnerabilidad": {
            "Total Hogares": 1124,
            "NBI general": 37,
            "NBI Escolaridad": 7,
            "NBI Condiciones Sanitarias": 6,
            "NBI Hacinamiento": 16,
            "NBI Calidad de la vivienda": 8,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35596205780469,
              -33.10406719011612
            ],
            [
              -64.35598488618893,
              -33.10397357681455
            ],
            [
              -64.35632978617325,
              -33.10308737013251
            ],
            [
              -64.35690818360092,
              -33.10221000707418
            ],
            [
              -64.35667609688106,
              -33.10103556696252
            ],
            [
              -64.35527392200513,
              -33.10232282789733
            ],
            [
              -64.35429263317167,
              -33.10331143291247
            ],
            [
              -64.35376185982543,
              -33.10370713713692
            ],
            [
              -64.35223576139354,
              -33.10465831699406
            ],
            [
              -64.3513706206984,
              -33.10531140748841
            ],
            [
              -64.3508660139501,
              -33.10549637367264
            ],
            [
              -64.3484319722109,
              -33.10719389495273
            ],
            [
              -64.34870435475693,
              -33.10793368519162
            ],
            [
              -64.34771029385946,
              -33.108817156763614
            ],
            [
              -64.3474725499336,
              -33.109141580557065
            ],
            [
              -64.34589998696406,
              -33.11212024233565
            ],
            [
              -64.34576613613007,
              -33.112352948823364
            ],
            [
              -64.34540689134806,
              -33.112977507575195
            ],
            [
              -64.3458532213653,
              -33.11328486724441
            ],
            [
              -64.34609473834371,
              -33.11345934354248
            ],
            [
              -64.34612385893763,
              -33.113485196210775
            ],
            [
              -64.3463104178784,
              -33.11363268205427
            ],
            [
              -64.34642024228673,
              -33.11383139305696
            ],
            [
              -64.34675415623232,
              -33.11490316774688
            ],
            [
              -64.34726458134081,
              -33.11653703934245
            ],
            [
              -64.34748230566765,
              -33.11721390164004
            ],
            [
              -64.34769918076319,
              -33.11790225491599
            ],
            [
              -64.34871829626707,
              -33.11767823851671
            ],
            [
              -64.34975416858394,
              -33.117450529080486
            ],
            [
              -64.35125445169301,
              -33.116768760712176
            ],
            [
              -64.35146119475733,
              -33.116699096351326
            ],
            [
              -64.35262380973738,
              -33.116585131876185
            ],
            [
              -64.35337151951096,
              -33.11531850093197
            ],
            [
              -64.35384441293735,
              -33.114083084138095
            ],
            [
              -64.35392118201779,
              -33.113894251127235
            ],
            [
              -64.35384904285142,
              -33.112325811318186
            ],
            [
              -64.35381163184933,
              -33.111405709550674
            ],
            [
              -64.35376897951008,
              -33.111380442367675
            ],
            [
              -64.35424799611421,
              -33.11089578114155
            ],
            [
              -64.35451169168444,
              -33.10935832908616
            ],
            [
              -64.35486816061659,
              -33.10792712949377
            ],
            [
              -64.35526556435472,
              -33.10644725208943
            ],
            [
              -64.35580973587889,
              -33.10468144561572
            ],
            [
              -64.3558957953601,
              -33.10433891420046
            ],
            [
              -64.35596205780469,
              -33.10406719011612
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 61,
        "codvec": 45,
        "nombre": "Santa Teodora",
        "nombre_oficial": "Bo. Santa Teodora",
        "id_oficial": 45,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2153,
        "hogares": 1083,
        "area_km2": 0.332,
        "center": [
          -33.116941,
          -64.345061
        ],
        "stats": {
          "demografia": {
            "Total Población": 2153,
            "Total Población Femenina": 1177,
            "Total Población Masculina": 976,
            "Total Hogares": 1083,
            "Total Viviendas": 1520,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 301,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1480,
            "Población de Adultos Mayores (65 años y más)": 372,
            "Pob >= 65": 372,
            "Pob < 15": 301,
            "Poblacion Femenina en %": 0.5466790524849048,
            "Poblacion Masculina en %": 0.4533209475150952,
            "Indice de Feminidad": 120.59426229508196,
            "Indice de Envejecimiento": 123.58803986710964
          },
          "habitacional": {
            "Total Hogares": 1083,
            "Total Viviendas": 1520,
            "Casa": 662,
            "Rancho": 3,
            "Casilla": 0,
            "Departamento": 848,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 71.25
          },
          "educacion": {
            "Total Población": 2153,
            "Total Población que Asiste": 719,
            "Total Población que Nunca Asistió": 60,
            "Total Población que No Asiste pero Asistió": 1374,
            "Total Hombres que Asisten": 311,
            "Total Mujeres que Asisten": 408,
            "Total Hombres que Nunca Asisteron": 30,
            "Total Mujeres que Nunca Asisteron": 30,
            "Total Hombres que No Asisten pero Asistieron": 635,
            "Total Mujeres que No Asisten pero Asistieron": 739,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 37,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 43,
            "Poblacion Total que Asiste a Primario": 132,
            "Poblacion Total que Asiste a Secundario": 145,
            "Poblacion Total que Asiste a Terciario No Universitario": 36,
            "Poblacion Total que Asiste a Universitario de Grado": 306,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 20,
            "Población con Bajo Nivel Educativo": 70,
            "Mujeres con Bajo Nivel Educativo": 40,
            "Hombres con Bajo Nivel Educativo": 30,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1488,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 837,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 651,
            "Poblacion con Secundario Completo o mas": 1154,
            "Mujeres con Secundario Completo o mas": 659,
            "Hombres con Secundario Completo o mas": 495,
            "Poblacion con Superior Completo": 529,
            "Mujeres con Superior Completo": 318,
            "Hombres con Superior Completo": 211
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1831,
            "Población En Edad Laboral Ocupada": 1141,
            "Población En Edad Laboral Desocupada": 90,
            "Población En Edad Laboral Inactiva": 600,
            "Hombres en Edad Laboral": 812,
            "Hombres en Edad Laboral Ocupados": 566,
            "Hombres en Edad Laboral Desocupados": 37,
            "Hombres en Edad Laboral Inactivos": 209,
            "Mujeres en Edad Laboral": 1019,
            "Mujeres en Edad Laboral Ocupadas": 575,
            "Mujeres en Edad Laboral Desocupadas": 53,
            "Mujeres en Edad Laboral Inactivas": 391,
            "Total Ocupados en Servicio Domestico": 47,
            "Total Ocupados en Empleada(o) u obrera(o)": 542,
            "Total Ocupados en Cuenta Propia": 421,
            "Total Ocupados en Patrón(a) o empleador(a)": 49,
            "Total Ocupados en Trabajador(a) familiar": 35,
            "Total Ocupados en Ignorado": 47,
            "Total Mujeres Ocupadas en Servicio Domestico": 46,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 267,
            "Total Mujeres Ocupadas en Cuenta Propia": 198,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 21,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 17,
            "Total Mujeres Ocupadas en Ignorado": 26,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 275,
            "Total Hombres Ocupados en Cuenta Propia": 223,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 28,
            "Total Hombres Ocupados en Trabajador(a) familiar": 18,
            "Total Hombres Ocupados en Ignorado": 21,
            "Nini_Total": 4.383561643835616,
            "Nini_Femenino": 2.5773195876288657,
            "Nini_Masculino": 6.432748538011696
          },
          "salud": {
            "Total Población": 2153,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1721,
            "Total Poblacion con Programas o planes estatales de salud": 79,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 354,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 288,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1074,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 359,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 24,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 47,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 8,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 58,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 290,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 6
          },
          "vulnerabilidad": {
            "Total Hogares": 1083,
            "NBI general": 20,
            "NBI Escolaridad": 6,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 5,
            "NBI Calidad de la vivienda": 7,
            "NBI Capacidad de subsistencia": 1
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34235452707654,
              -33.11692575643284
            ],
            [
              -64.34244144493383,
              -33.11707895953863
            ],
            [
              -64.34298353489534,
              -33.118714038604
            ],
            [
              -64.34247991012201,
              -33.11878139601453
            ],
            [
              -64.34247449230294,
              -33.11878301154824
            ],
            [
              -64.34284489515296,
              -33.11996511450619
            ],
            [
              -64.34312111893234,
              -33.12081450597375
            ],
            [
              -64.34341493567335,
              -33.12166129571536
            ],
            [
              -64.34441976599543,
              -33.121428943969555
            ],
            [
              -64.34549045440215,
              -33.12118909795731
            ],
            [
              -64.3464871917877,
              -33.1209598883429
            ],
            [
              -64.34751237805214,
              -33.12072293216707
            ],
            [
              -64.34851541761039,
              -33.120506774894054
            ],
            [
              -64.34797735745236,
              -33.11881981614537
            ],
            [
              -64.34769918076319,
              -33.11790225491599
            ],
            [
              -64.34748230566765,
              -33.11721390164004
            ],
            [
              -64.34726458134081,
              -33.11653703934245
            ],
            [
              -64.34675415623232,
              -33.11490316774688
            ],
            [
              -64.34642024228673,
              -33.11383139305696
            ],
            [
              -64.3463104178784,
              -33.11363268205427
            ],
            [
              -64.34612385893763,
              -33.113485196210775
            ],
            [
              -64.34609473834371,
              -33.11345934354248
            ],
            [
              -64.3458532213653,
              -33.11328486724441
            ],
            [
              -64.34540689134806,
              -33.112977507575195
            ],
            [
              -64.34531710745148,
              -33.11313359830396
            ],
            [
              -64.34498643105712,
              -33.113934936115804
            ],
            [
              -64.34494913481572,
              -33.11423199471782
            ],
            [
              -64.34466514887994,
              -33.11441607012716
            ],
            [
              -64.34434639023637,
              -33.11467091301694
            ],
            [
              -64.34409081480219,
              -33.11515133673774
            ],
            [
              -64.34331367761368,
              -33.11605461929826
            ],
            [
              -64.34235452707654,
              -33.11692575643284
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 62,
        "codvec": 19,
        "nombre": "Santa Rosa",
        "nombre_oficial": "Bo. Santa Rosa",
        "id_oficial": 19,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4067,
        "hogares": 1843,
        "area_km2": 0.793,
        "center": [
          -33.122786,
          -64.338335
        ],
        "stats": {
          "demografia": {
            "Total Población": 4067,
            "Total Población Femenina": 2190,
            "Total Población Masculina": 1877,
            "Total Hogares": 1843,
            "Total Viviendas": 2295,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 706,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2702,
            "Población de Adultos Mayores (65 años y más)": 659,
            "Pob >= 65": 659,
            "Pob < 15": 706,
            "Poblacion Femenina en %": 0.5384804524219327,
            "Poblacion Masculina en %": 0.46151954757806735,
            "Indice de Feminidad": 116.67554608417687,
            "Indice de Envejecimiento": 93.34277620396601
          },
          "habitacional": {
            "Total Hogares": 1843,
            "Total Viviendas": 2295,
            "Casa": 1166,
            "Rancho": 5,
            "Casilla": 1,
            "Departamento": 1111,
            "Pieza en inquilinato, hotel familiar o pensión": 9,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 2,
            "Hogares por vivienda": 80.30501089324619
          },
          "educacion": {
            "Total Población": 4067,
            "Total Población que Asiste": 1349,
            "Total Población que Nunca Asistió": 145,
            "Total Población que No Asiste pero Asistió": 2573,
            "Total Hombres que Asisten": 613,
            "Total Mujeres que Asisten": 736,
            "Total Hombres que Nunca Asisteron": 67,
            "Total Mujeres que Nunca Asisteron": 78,
            "Total Hombres que No Asisten pero Asistieron": 1197,
            "Total Mujeres que No Asisten pero Asistieron": 1376,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 59,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 89,
            "Poblacion Total que Asiste a Primario": 301,
            "Poblacion Total que Asiste a Secundario": 371,
            "Poblacion Total que Asiste a Terciario No Universitario": 78,
            "Poblacion Total que Asiste a Universitario de Grado": 414,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 37,
            "Población con Bajo Nivel Educativo": 197,
            "Mujeres con Bajo Nivel Educativo": 104,
            "Hombres con Bajo Nivel Educativo": 93,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2729,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1491,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1238,
            "Poblacion con Secundario Completo o mas": 1767,
            "Mujeres con Secundario Completo o mas": 1016,
            "Hombres con Secundario Completo o mas": 751,
            "Poblacion con Superior Completo": 651,
            "Mujeres con Superior Completo": 412,
            "Hombres con Superior Completo": 239
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3309,
            "Población En Edad Laboral Ocupada": 2072,
            "Población En Edad Laboral Desocupada": 152,
            "Población En Edad Laboral Inactiva": 1085,
            "Hombres en Edad Laboral": 1496,
            "Hombres en Edad Laboral Ocupados": 1065,
            "Hombres en Edad Laboral Desocupados": 46,
            "Hombres en Edad Laboral Inactivos": 385,
            "Mujeres en Edad Laboral": 1814,
            "Mujeres en Edad Laboral Ocupadas": 1007,
            "Mujeres en Edad Laboral Desocupadas": 107,
            "Mujeres en Edad Laboral Inactivas": 700,
            "Total Ocupados en Servicio Domestico": 133,
            "Total Ocupados en Empleada(o) u obrera(o)": 1045,
            "Total Ocupados en Cuenta Propia": 683,
            "Total Ocupados en Patrón(a) o empleador(a)": 98,
            "Total Ocupados en Trabajador(a) familiar": 54,
            "Total Ocupados en Ignorado": 59,
            "Total Mujeres Ocupadas en Servicio Domestico": 126,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 504,
            "Total Mujeres Ocupadas en Cuenta Propia": 286,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 29,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 34,
            "Total Hombres Ocupados en Servicio Domestico": 7,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 541,
            "Total Hombres Ocupados en Cuenta Propia": 397,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 69,
            "Total Hombres Ocupados en Trabajador(a) familiar": 26,
            "Total Hombres Ocupados en Ignorado": 25,
            "Nini_Total": 4.595879556259905,
            "Nini_Femenino": 5.491329479768786,
            "Nini_Masculino": 3.508771929824561
          },
          "salud": {
            "Total Población": 4067,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2809,
            "Total Poblacion con Programas o planes estatales de salud": 174,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1084,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 544,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1628,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 637,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 57,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 103,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 14,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 256,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 820,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 8
          },
          "vulnerabilidad": {
            "Total Hogares": 1843,
            "NBI general": 35,
            "NBI Escolaridad": 9,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 10,
            "NBI Calidad de la vivienda": 12,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.34235452707654,
              -33.11692575643284
            ],
            [
              -64.34230381042084,
              -33.11697444963408
            ],
            [
              -64.3411434348002,
              -33.115879028107635
            ],
            [
              -64.33955000499873,
              -33.1167781702537
            ],
            [
              -64.33683603621847,
              -33.11877922274974
            ],
            [
              -64.33650181267036,
              -33.120746078950994
            ],
            [
              -64.33655050960164,
              -33.120924176794276
            ],
            [
              -64.33651981316355,
              -33.12093561581046
            ],
            [
              -64.33287885322714,
              -33.12376601104527
            ],
            [
              -64.33258384459525,
              -33.12348467947443
            ],
            [
              -64.33199824532609,
              -33.124124453205575
            ],
            [
              -64.33192872701046,
              -33.12416490406608
            ],
            [
              -64.33195977752153,
              -33.12424822324402
            ],
            [
              -64.33338491403451,
              -33.12555448483038
            ],
            [
              -64.33383928562098,
              -33.12595520184295
            ],
            [
              -64.3344575022443,
              -33.12650040748723
            ],
            [
              -64.33449424626744,
              -33.12671474865475
            ],
            [
              -64.33478015248009,
              -33.126988476930826
            ],
            [
              -64.33532709383279,
              -33.12750394121499
            ],
            [
              -64.33610170507467,
              -33.12823395793572
            ],
            [
              -64.33611613288379,
              -33.128243736037795
            ],
            [
              -64.33621610946959,
              -33.12820144629309
            ],
            [
              -64.33717290885025,
              -33.127987249770754
            ],
            [
              -64.34192307904186,
              -33.126870834845086
            ],
            [
              -64.34293703840834,
              -33.126639510842395
            ],
            [
              -64.34294546098407,
              -33.12663760059487
            ],
            [
              -64.34265061635078,
              -33.125810337511
            ],
            [
              -64.34172374836267,
              -33.12306130547465
            ],
            [
              -64.34139859707928,
              -33.12211071749914
            ],
            [
              -64.34110836931926,
              -33.12126950013221
            ],
            [
              -64.34312111893234,
              -33.12081450597375
            ],
            [
              -64.34284489515296,
              -33.11996511450619
            ],
            [
              -64.34247449230294,
              -33.11878301154824
            ],
            [
              -64.34247991012201,
              -33.11878139601453
            ],
            [
              -64.34298353489534,
              -33.118714038604
            ],
            [
              -64.34244144493383,
              -33.11707895953863
            ],
            [
              -64.34235452707654,
              -33.11692575643284
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 63,
        "codvec": 98,
        "nombre": "Centro",
        "nombre_oficial": "Bo. Centro",
        "id_oficial": 98,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 19284,
        "hogares": 10135,
        "area_km2": 2.622,
        "center": [
          -33.12802,
          -64.348699
        ],
        "stats": {
          "demografia": {
            "Total Población": 19284,
            "Total Población Femenina": 10933,
            "Total Población Masculina": 8351,
            "Total Hogares": 10135,
            "Total Viviendas": 14267,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 2540,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 13111,
            "Población de Adultos Mayores (65 años y más)": 3633,
            "Pob >= 65": 3633,
            "Pob < 15": 2540,
            "Poblacion Femenina en %": 0.5669466915577681,
            "Poblacion Masculina en %": 0.4330533084422319,
            "Indice de Feminidad": 130.91845287989463,
            "Indice de Envejecimiento": 143.03149606299212
          },
          "habitacional": {
            "Total Hogares": 10135,
            "Total Viviendas": 14267,
            "Casa": 5646,
            "Rancho": 6,
            "Casilla": 6,
            "Departamento": 8526,
            "Pieza en inquilinato, hotel familiar o pensión": 50,
            "Local no construido para habitación ocupado": 31,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 2,
            "Hogares por vivienda": 71.03805985841453
          },
          "educacion": {
            "Total Población": 19284,
            "Total Población que Asiste": 6250,
            "Total Población que Nunca Asistió": 534,
            "Total Población que No Asiste pero Asistió": 12500,
            "Total Hombres que Asisten": 2718,
            "Total Mujeres que Asisten": 3532,
            "Total Hombres que Nunca Asisteron": 237,
            "Total Mujeres que Nunca Asisteron": 297,
            "Total Hombres que No Asisten pero Asistieron": 5396,
            "Total Mujeres que No Asisten pero Asistieron": 7104,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 364,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 346,
            "Poblacion Total que Asiste a Primario": 1072,
            "Poblacion Total que Asiste a Secundario": 1159,
            "Poblacion Total que Asiste a Terciario No Universitario": 415,
            "Poblacion Total que Asiste a Universitario de Grado": 2616,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 278,
            "Población con Bajo Nivel Educativo": 598,
            "Mujeres con Bajo Nivel Educativo": 380,
            "Hombres con Bajo Nivel Educativo": 218,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 13690,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 7955,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 5735,
            "Poblacion con Secundario Completo o mas": 10523,
            "Mujeres con Secundario Completo o mas": 6197,
            "Hombres con Secundario Completo o mas": 4326,
            "Poblacion con Superior Completo": 4825,
            "Mujeres con Superior Completo": 3058,
            "Hombres con Superior Completo": 1767
          },
          "trabajo": {
            "Población Total en Edad Laboral": 16576,
            "Población En Edad Laboral Ocupada": 10135,
            "Población En Edad Laboral Desocupada": 700,
            "Población En Edad Laboral Inactiva": 5741,
            "Hombres en Edad Laboral": 6989,
            "Hombres en Edad Laboral Ocupados": 4936,
            "Hombres en Edad Laboral Desocupados": 283,
            "Hombres en Edad Laboral Inactivos": 1770,
            "Mujeres en Edad Laboral": 9587,
            "Mujeres en Edad Laboral Ocupadas": 5199,
            "Mujeres en Edad Laboral Desocupadas": 417,
            "Mujeres en Edad Laboral Inactivas": 3971,
            "Total Ocupados en Servicio Domestico": 425,
            "Total Ocupados en Empleada(o) u obrera(o)": 4945,
            "Total Ocupados en Cuenta Propia": 3545,
            "Total Ocupados en Patrón(a) o empleador(a)": 583,
            "Total Ocupados en Trabajador(a) familiar": 279,
            "Total Ocupados en Ignorado": 358,
            "Total Mujeres Ocupadas en Servicio Domestico": 404,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 2536,
            "Total Mujeres Ocupadas en Cuenta Propia": 1701,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 229,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 128,
            "Total Mujeres Ocupadas en Ignorado": 201,
            "Total Hombres Ocupados en Servicio Domestico": 21,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 2409,
            "Total Hombres Ocupados en Cuenta Propia": 1844,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 354,
            "Total Hombres Ocupados en Trabajador(a) familiar": 151,
            "Total Hombres Ocupados en Ignorado": 157,
            "Nini_Total": 4.060248853962016,
            "Nini_Femenino": 4.028021015761821,
            "Nini_Masculino": 4.1014168530947055
          },
          "salud": {
            "Total Población": 19284,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 15918,
            "Total Poblacion con Programas o planes estatales de salud": 441,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2924,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 2485,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 9882,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 3550,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 113,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 293,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 36,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 470,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 2407,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 47
          },
          "vulnerabilidad": {
            "Total Hogares": 10135,
            "NBI general": 146,
            "NBI Escolaridad": 21,
            "NBI Condiciones Sanitarias": 4,
            "NBI Hacinamiento": 30,
            "NBI Calidad de la vivienda": 95,
            "NBI Capacidad de subsistencia": 5
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35262380973738,
              -33.116585131876185
            ],
            [
              -64.35146119475733,
              -33.116699096351326
            ],
            [
              -64.35125445169301,
              -33.116768760712176
            ],
            [
              -64.34975416858394,
              -33.117450529080486
            ],
            [
              -64.34871829626707,
              -33.11767823851671
            ],
            [
              -64.34769918076319,
              -33.11790225491599
            ],
            [
              -64.34797735745236,
              -33.11881981614537
            ],
            [
              -64.34851541761039,
              -33.120506774894054
            ],
            [
              -64.34751237805214,
              -33.12072293216707
            ],
            [
              -64.3464871917877,
              -33.1209598883429
            ],
            [
              -64.34549045440215,
              -33.12118909795731
            ],
            [
              -64.34441976599543,
              -33.121428943969555
            ],
            [
              -64.34341493567335,
              -33.12166129571536
            ],
            [
              -64.34312111893234,
              -33.12081450597375
            ],
            [
              -64.34110836931926,
              -33.12126950013221
            ],
            [
              -64.34139859707928,
              -33.12211071749914
            ],
            [
              -64.34172374836267,
              -33.12306130547465
            ],
            [
              -64.34265061635078,
              -33.125810337511
            ],
            [
              -64.34294546098407,
              -33.12663760059487
            ],
            [
              -64.34386341781136,
              -33.126429403303085
            ],
            [
              -64.34491901523612,
              -33.12619034524699
            ],
            [
              -64.3453765736181,
              -33.127576049067414
            ],
            [
              -64.34577466718588,
              -33.12877503476673
            ],
            [
              -64.34673631541895,
              -33.13170403137014
            ],
            [
              -64.34224488313482,
              -33.13268628145398
            ],
            [
              -64.3421919370971,
              -33.132634633738846
            ],
            [
              -64.34178214610664,
              -33.13225594631033
            ],
            [
              -64.34128994588934,
              -33.131801248950744
            ],
            [
              -64.34121909671023,
              -33.13173579751557
            ],
            [
              -64.34084913404472,
              -33.131391439723295
            ],
            [
              -64.34036286162592,
              -33.13094126644712
            ],
            [
              -64.3394647400938,
              -33.130101940321445
            ],
            [
              -64.33877940398023,
              -33.129465404563305
            ],
            [
              -64.33850962049755,
              -33.129216917913865
            ],
            [
              -64.33804144882816,
              -33.12878569909876
            ],
            [
              -64.33752768687276,
              -33.12830992289179
            ],
            [
              -64.33717290885025,
              -33.127987249770754
            ],
            [
              -64.33621610946959,
              -33.12820144629309
            ],
            [
              -64.33611613288379,
              -33.128243736037795
            ],
            [
              -64.33679266453447,
              -33.128866004376306
            ],
            [
              -64.33678402690825,
              -33.12887125853906
            ],
            [
              -64.33612813166859,
              -33.12934118597609
            ],
            [
              -64.33629583866478,
              -33.12951148967894
            ],
            [
              -64.3362983402903,
              -33.12951476382594
            ],
            [
              -64.33633387979569,
              -33.12956127817544
            ],
            [
              -64.33647922203573,
              -33.129696863208885
            ],
            [
              -64.33747875857873,
              -33.130591466683086
            ],
            [
              -64.33750703505491,
              -33.13061778042718
            ],
            [
              -64.33816818546211,
              -33.131233032464436
            ],
            [
              -64.33870393631635,
              -33.13172825410013
            ],
            [
              -64.33872032979947,
              -33.131743407299155
            ],
            [
              -64.33916875200588,
              -33.1321580870925
            ],
            [
              -64.33988770708909,
              -33.132825695871524
            ],
            [
              -64.34108256692214,
              -33.13395451792713
            ],
            [
              -64.34202544849258,
              -33.134858304420476
            ],
            [
              -64.34261922480253,
              -33.13439353227549
            ],
            [
              -64.34306186442522,
              -33.13519574380051
            ],
            [
              -64.34331102901608,
              -33.13574258518553
            ],
            [
              -64.34371659646291,
              -33.137039761830486
            ],
            [
              -64.34536772866025,
              -33.13666409588694
            ],
            [
              -64.34443365021579,
              -33.13580980559156
            ],
            [
              -64.34506755452297,
              -33.135656259461264
            ],
            [
              -64.34592188387009,
              -33.13543977509877
            ],
            [
              -64.34660199741528,
              -33.135259083231155
            ],
            [
              -64.3476540701839,
              -33.1349880245305
            ],
            [
              -64.35057180494083,
              -33.1342303870046
            ],
            [
              -64.35159653093636,
              -33.13396501512669
            ],
            [
              -64.35260213868624,
              -33.1337128328012
            ],
            [
              -64.35264975784636,
              -33.133698992712
            ],
            [
              -64.35364426618355,
              -33.13343964324428
            ],
            [
              -64.35462749499901,
              -33.133189260100465
            ],
            [
              -64.35662585694693,
              -33.13268246829544
            ],
            [
              -64.35758655012523,
              -33.13243539039986
            ],
            [
              -64.35859485055514,
              -33.132174848979204
            ],
            [
              -64.35903401747073,
              -33.13355797951107
            ],
            [
              -64.35904057426264,
              -33.133556501165614
            ],
            [
              -64.35910989765294,
              -33.133540248148904
            ],
            [
              -64.36062932390114,
              -33.1331840043062
            ],
            [
              -64.36297407557792,
              -33.13264318243758
            ],
            [
              -64.36289749612435,
              -33.13245978260195
            ],
            [
              -64.3628958945401,
              -33.13245868637905
            ],
            [
              -64.36238347857305,
              -33.13120292692659
            ],
            [
              -64.36196898485578,
              -33.13022643032367
            ],
            [
              -64.3619627789258,
              -33.130210988825326
            ],
            [
              -64.36180178779615,
              -33.12981041109665
            ],
            [
              -64.36140852117178,
              -33.12882511907281
            ],
            [
              -64.36140780735799,
              -33.12882333065811
            ],
            [
              -64.36076550545931,
              -33.127221073387034
            ],
            [
              -64.36076380584784,
              -33.127217088885544
            ],
            [
              -64.36038074996453,
              -33.12631905763553
            ],
            [
              -64.36037965812636,
              -33.126316497914964
            ],
            [
              -64.36036502168999,
              -33.12628198204617
            ],
            [
              -64.36000218254466,
              -33.12542631954291
            ],
            [
              -64.3600010323266,
              -33.12542348209539
            ],
            [
              -64.35951344272108,
              -33.12422063974584
            ],
            [
              -64.35950714033748,
              -33.12420525369715
            ],
            [
              -64.35929170718752,
              -33.12367931179093
            ],
            [
              -64.35891185668406,
              -33.12275181683562
            ],
            [
              -64.35891160572956,
              -33.122751204063604
            ],
            [
              -64.35860741752782,
              -33.12202124491737
            ],
            [
              -64.35843365383994,
              -33.12157625179586
            ],
            [
              -64.3581898714863,
              -33.120943587005186
            ],
            [
              -64.35818966299288,
              -33.12094299033708
            ],
            [
              -64.35625795242964,
              -33.121419319295526
            ],
            [
              -64.35425690927721,
              -33.12189957152157
            ],
            [
              -64.35317883381398,
              -33.11852217664606
            ],
            [
              -64.35258577853814,
              -33.116649556204706
            ],
            [
              -64.35262380973738,
              -33.116585131876185
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 32,
        "codvec": 6,
        "nombre": "General Güemes",
        "nombre_oficial": "Bo. General Güemes",
        "id_oficial": 6,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3401,
        "hogares": 1112,
        "area_km2": 0.608,
        "center": [
          -33.135432,
          -64.325857
        ],
        "stats": {
          "demografia": {
            "Total Población": 3401,
            "Total Población Femenina": 1752,
            "Total Población Masculina": 1649,
            "Total Hogares": 1112,
            "Total Viviendas": 1167,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 791,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2189,
            "Población de Adultos Mayores (65 años y más)": 421,
            "Pob >= 65": 421,
            "Pob < 15": 791,
            "Poblacion Femenina en %": 0.5151426051161423,
            "Poblacion Masculina en %": 0.4848573948838577,
            "Indice de Feminidad": 106.24620982413585,
            "Indice de Envejecimiento": 53.22376738305942
          },
          "habitacional": {
            "Total Hogares": 1112,
            "Total Viviendas": 1167,
            "Casa": 1089,
            "Rancho": 3,
            "Casilla": 0,
            "Departamento": 65,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 2,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.28706083976007
          },
          "educacion": {
            "Total Población": 3401,
            "Total Población que Asiste": 1107,
            "Total Población que Nunca Asistió": 173,
            "Total Población que No Asiste pero Asistió": 2121,
            "Total Hombres que Asisten": 537,
            "Total Mujeres que Asisten": 570,
            "Total Hombres que Nunca Asisteron": 79,
            "Total Mujeres que Nunca Asisteron": 94,
            "Total Hombres que No Asisten pero Asistieron": 1034,
            "Total Mujeres que No Asisten pero Asistieron": 1087,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 72,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 90,
            "Poblacion Total que Asiste a Primario": 343,
            "Poblacion Total que Asiste a Secundario": 433,
            "Poblacion Total que Asiste a Terciario No Universitario": 37,
            "Poblacion Total que Asiste a Universitario de Grado": 123,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 9,
            "Población con Bajo Nivel Educativo": 266,
            "Mujeres con Bajo Nivel Educativo": 145,
            "Hombres con Bajo Nivel Educativo": 121,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2058,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1094,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 964,
            "Poblacion con Secundario Completo o mas": 762,
            "Mujeres con Secundario Completo o mas": 442,
            "Hombres con Secundario Completo o mas": 320,
            "Poblacion con Superior Completo": 168,
            "Mujeres con Superior Completo": 109,
            "Hombres con Superior Completo": 59
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2549,
            "Población En Edad Laboral Ocupada": 1518,
            "Población En Edad Laboral Desocupada": 132,
            "Población En Edad Laboral Inactiva": 899,
            "Hombres en Edad Laboral": 1206,
            "Hombres en Edad Laboral Ocupados": 868,
            "Hombres en Edad Laboral Desocupados": 42,
            "Hombres en Edad Laboral Inactivos": 296,
            "Mujeres en Edad Laboral": 1343,
            "Mujeres en Edad Laboral Ocupadas": 650,
            "Mujeres en Edad Laboral Desocupadas": 90,
            "Mujeres en Edad Laboral Inactivas": 603,
            "Total Ocupados en Servicio Domestico": 178,
            "Total Ocupados en Empleada(o) u obrera(o)": 767,
            "Total Ocupados en Cuenta Propia": 422,
            "Total Ocupados en Patrón(a) o empleador(a)": 55,
            "Total Ocupados en Trabajador(a) familiar": 45,
            "Total Ocupados en Ignorado": 51,
            "Total Mujeres Ocupadas en Servicio Domestico": 172,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 252,
            "Total Mujeres Ocupadas en Cuenta Propia": 163,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 13,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 22,
            "Total Mujeres Ocupadas en Ignorado": 28,
            "Total Hombres Ocupados en Servicio Domestico": 6,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 515,
            "Total Hombres Ocupados en Cuenta Propia": 259,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 42,
            "Total Hombres Ocupados en Trabajador(a) familiar": 23,
            "Total Hombres Ocupados en Ignorado": 23,
            "Nini_Total": 9.96376811594203,
            "Nini_Femenino": 13.405797101449277,
            "Nini_Masculino": 6.521739130434782
          },
          "salud": {
            "Total Población": 3401,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1879,
            "Total Poblacion con Programas o planes estatales de salud": 204,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1319,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 426,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1048,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 405,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 76,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 123,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 5,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 464,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 843,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 12
          },
          "vulnerabilidad": {
            "Total Hogares": 1112,
            "NBI general": 53,
            "NBI Escolaridad": 4,
            "NBI Condiciones Sanitarias": 3,
            "NBI Hacinamiento": 31,
            "NBI Calidad de la vivienda": 10,
            "NBI Capacidad de subsistencia": 9
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.3200447966678,
              -33.13463250208213
            ],
            [
              -64.3204777294061,
              -33.13592731874251
            ],
            [
              -64.3213078039679,
              -33.13847175063047
            ],
            [
              -64.32170387255809,
              -33.13976328128269
            ],
            [
              -64.32323804186986,
              -33.13942114901645
            ],
            [
              -64.32476348817102,
              -33.13906839513585
            ],
            [
              -64.32629266316324,
              -33.13870227913447
            ],
            [
              -64.3277914458795,
              -33.13835953628192
            ],
            [
              -64.33237252422207,
              -33.1373034024546
            ],
            [
              -64.33195617025977,
              -33.136028350651564
            ],
            [
              -64.33156513907271,
              -33.13477285994573
            ],
            [
              -64.33114578584448,
              -33.13347261989064
            ],
            [
              -64.33072264424226,
              -33.13220545775408
            ],
            [
              -64.32920728193955,
              -33.13255007914681
            ],
            [
              -64.3292059307989,
              -33.13255038641179
            ],
            [
              -64.32845354362071,
              -33.13271630486571
            ],
            [
              -64.32769945076896,
              -33.13288431503707
            ],
            [
              -64.32614838359738,
              -33.133230168938624
            ],
            [
              -64.32310058279776,
              -33.13391910668176
            ],
            [
              -64.32156342480718,
              -33.134268562769776
            ],
            [
              -64.3200576906951,
              -33.13462951088553
            ],
            [
              -64.3200447966678,
              -33.13463250208213
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 51,
        "codvec": 1,
        "nombre": "Roque Sáenz Peña",
        "nombre_oficial": "Bo. Roque Sáenz Peña",
        "id_oficial": 1,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 5519,
        "hogares": 2075,
        "area_km2": 1.031,
        "center": [
          -33.128009,
          -64.368807
        ],
        "stats": {
          "demografia": {
            "Total Población": 5519,
            "Total Población Femenina": 2896,
            "Total Población Masculina": 2623,
            "Total Hogares": 2075,
            "Total Viviendas": 2297,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1050,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3556,
            "Población de Adultos Mayores (65 años y más)": 913,
            "Pob >= 65": 913,
            "Pob < 15": 1050,
            "Poblacion Femenina en %": 0.5247327414386664,
            "Poblacion Masculina en %": 0.47526725856133356,
            "Indice de Feminidad": 110.40792985131529,
            "Indice de Envejecimiento": 86.95238095238095
          },
          "habitacional": {
            "Total Hogares": 2075,
            "Total Viviendas": 2297,
            "Casa": 1766,
            "Rancho": 2,
            "Casilla": 1,
            "Departamento": 517,
            "Pieza en inquilinato, hotel familiar o pensión": 10,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.33521985198084
          },
          "educacion": {
            "Total Población": 5519,
            "Total Población que Asiste": 1740,
            "Total Población que Nunca Asistió": 214,
            "Total Población que No Asiste pero Asistió": 3565,
            "Total Hombres que Asisten": 823,
            "Total Mujeres que Asisten": 917,
            "Total Hombres que Nunca Asisteron": 99,
            "Total Mujeres que Nunca Asisteron": 115,
            "Total Hombres que No Asisten pero Asistieron": 1701,
            "Total Mujeres que No Asisten pero Asistieron": 1864,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 107,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 127,
            "Poblacion Total que Asiste a Primario": 466,
            "Poblacion Total que Asiste a Secundario": 548,
            "Poblacion Total que Asiste a Terciario No Universitario": 92,
            "Poblacion Total que Asiste a Universitario de Grado": 338,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 62,
            "Población con Bajo Nivel Educativo": 311,
            "Mujeres con Bajo Nivel Educativo": 167,
            "Hombres con Bajo Nivel Educativo": 144,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3677,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1996,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1681,
            "Poblacion con Secundario Completo o mas": 2233,
            "Mujeres con Secundario Completo o mas": 1290,
            "Hombres con Secundario Completo o mas": 943,
            "Poblacion con Superior Completo": 855,
            "Mujeres con Superior Completo": 530,
            "Hombres con Superior Completo": 325
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4389,
            "Población En Edad Laboral Ocupada": 2660,
            "Población En Edad Laboral Desocupada": 197,
            "Población En Edad Laboral Inactiva": 1532,
            "Hombres en Edad Laboral": 2036,
            "Hombres en Edad Laboral Ocupados": 1434,
            "Hombres en Edad Laboral Desocupados": 77,
            "Hombres en Edad Laboral Inactivos": 525,
            "Mujeres en Edad Laboral": 2354,
            "Mujeres en Edad Laboral Ocupadas": 1226,
            "Mujeres en Edad Laboral Desocupadas": 121,
            "Mujeres en Edad Laboral Inactivas": 1007,
            "Total Ocupados en Servicio Domestico": 203,
            "Total Ocupados en Empleada(o) u obrera(o)": 1287,
            "Total Ocupados en Cuenta Propia": 891,
            "Total Ocupados en Patrón(a) o empleador(a)": 126,
            "Total Ocupados en Trabajador(a) familiar": 75,
            "Total Ocupados en Ignorado": 78,
            "Total Mujeres Ocupadas en Servicio Domestico": 194,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 550,
            "Total Mujeres Ocupadas en Cuenta Propia": 366,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 40,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 34,
            "Total Mujeres Ocupadas en Ignorado": 42,
            "Total Hombres Ocupados en Servicio Domestico": 9,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 737,
            "Total Hombres Ocupados en Cuenta Propia": 525,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 86,
            "Total Hombres Ocupados en Trabajador(a) familiar": 41,
            "Total Hombres Ocupados en Ignorado": 36,
            "Nini_Total": 7.206068268015171,
            "Nini_Femenino": 8.542713567839195,
            "Nini_Masculino": 5.852417302798982
          },
          "salud": {
            "Total Población": 5519,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 4100,
            "Total Poblacion con Programas o planes estatales de salud": 188,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1231,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 855,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 2352,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 893,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 65,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 114,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 9,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 358,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 862,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 11
          },
          "vulnerabilidad": {
            "Total Hogares": 2075,
            "NBI general": 42,
            "NBI Escolaridad": 5,
            "NBI Condiciones Sanitarias": 4,
            "NBI Hacinamiento": 19,
            "NBI Calidad de la vivienda": 12,
            "NBI Capacidad de subsistencia": 5
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.37700117735835,
              -33.12328015712374
            ],
            [
              -64.3754808121604,
              -33.123591610983
            ],
            [
              -64.37356400446544,
              -33.12397622882008
            ],
            [
              -64.37062589638532,
              -33.124470541982376
            ],
            [
              -64.36924912065359,
              -33.124701631794906
            ],
            [
              -64.36928093045942,
              -33.12478952225639
            ],
            [
              -64.36695771480018,
              -33.12517410286913
            ],
            [
              -64.36615986460897,
              -33.12531617902067
            ],
            [
              -64.36470628294946,
              -33.125563626089445
            ],
            [
              -64.36038074996453,
              -33.12631905763553
            ],
            [
              -64.36076380584784,
              -33.127217088885544
            ],
            [
              -64.36076550545931,
              -33.127221073387034
            ],
            [
              -64.36140780735799,
              -33.12882333065811
            ],
            [
              -64.36140852117178,
              -33.12882511907281
            ],
            [
              -64.36180178779615,
              -33.12981041109665
            ],
            [
              -64.3619627789258,
              -33.130210988825326
            ],
            [
              -64.36196898485578,
              -33.13022643032367
            ],
            [
              -64.36238347857305,
              -33.13120292692659
            ],
            [
              -64.3628958945401,
              -33.13245868637905
            ],
            [
              -64.36289749612435,
              -33.13245978260195
            ],
            [
              -64.36552421505917,
              -33.13182944633041
            ],
            [
              -64.36682681880643,
              -33.131491031060314
            ],
            [
              -64.3682675778878,
              -33.13113176472603
            ],
            [
              -64.37124036701124,
              -33.130388960519255
            ],
            [
              -64.37124179884076,
              -33.13038860273124
            ],
            [
              -64.37137459055243,
              -33.13035634905536
            ],
            [
              -64.37275157320686,
              -33.13002188513991
            ],
            [
              -64.37581037171309,
              -33.12928245591911
            ],
            [
              -64.37581182772995,
              -33.129282103923146
            ],
            [
              -64.37728721204381,
              -33.128904102359606
            ],
            [
              -64.37882155583715,
              -33.128503195223814
            ],
            [
              -64.37834459084432,
              -33.1271782478711
            ],
            [
              -64.37748837261249,
              -33.12463176858906
            ],
            [
              -64.37700117735835,
              -33.12328015712374
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 4,
        "codvec": 99,
        "nombre": "S/D N.º 1 - Sector A Alberdi",
        "nombre_oficial": "S/D N.º 1 - Sector A Alberdi",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.145601,
          -64.317566
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.31175173972363,
              -33.14425701231249
            ],
            [
              -64.31178487529323,
              -33.149146459995976
            ],
            [
              -64.31182238218904,
              -33.154734736983315
            ],
            [
              -64.32327491233386,
              -33.15477659366139
            ],
            [
              -64.32099053861035,
              -33.14763183632033
            ],
            [
              -64.32060472671303,
              -33.146340223509746
            ],
            [
              -64.3201710066264,
              -33.14510278017245
            ],
            [
              -64.31975446474688,
              -33.14379678350082
            ],
            [
              -64.31971721751808,
              -33.14366021180896
            ],
            [
              -64.319767442684,
              -33.14364882791941
            ],
            [
              -64.31964434173602,
              -33.14327508683368
            ],
            [
              -64.31939239876836,
              -33.14249779261021
            ],
            [
              -64.3193444853881,
              -33.14250911045428
            ],
            [
              -64.31779801364618,
              -33.14286394353223
            ],
            [
              -64.31628024423232,
              -33.14319130544404
            ],
            [
              -64.31476421842683,
              -33.14353495925294
            ],
            [
              -64.31175173972363,
              -33.14425701231249
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 5,
        "codvec": 99,
        "nombre": "S/D N.º 2 - Sector B Banda Norte",
        "nombre_oficial": "S/D N.º 2 - Sector B Banda Norte",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.089234,
          -64.339409
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.32057596130514,
              -33.09242542617306
            ],
            [
              -64.32246451449585,
              -33.092439633381964
            ],
            [
              -64.32427917538816,
              -33.09245325774004
            ],
            [
              -64.32457175990956,
              -33.09245545197117
            ],
            [
              -64.3246630999431,
              -33.092456136832965
            ],
            [
              -64.32673357683719,
              -33.09246360739293
            ],
            [
              -64.32716848300586,
              -33.092465172220514
            ],
            [
              -64.32716169884341,
              -33.090618204877806
            ],
            [
              -64.32716161058491,
              -33.09052698681739
            ],
            [
              -64.3272206857254,
              -33.08946573446317
            ],
            [
              -64.32724335896553,
              -33.08879835278623
            ],
            [
              -64.32723546735927,
              -33.08840117525143
            ],
            [
              -64.32733475635875,
              -33.0883947204512
            ],
            [
              -64.32886072566467,
              -33.08838898741289
            ],
            [
              -64.32997916786823,
              -33.08840161815199
            ],
            [
              -64.33119097028387,
              -33.088397319004635
            ],
            [
              -64.33185397356871,
              -33.088397523579275
            ],
            [
              -64.33252012922144,
              -33.08839418254235
            ],
            [
              -64.33317861198267,
              -33.088392269359396
            ],
            [
              -64.33451097149424,
              -33.08838880753445
            ],
            [
              -64.33612418308928,
              -33.08838582975266
            ],
            [
              -64.33749818793126,
              -33.088380270289925
            ],
            [
              -64.33882477554616,
              -33.088376824244904
            ],
            [
              -64.34026228823473,
              -33.08837325097317
            ],
            [
              -64.3402817214452,
              -33.089484940045566
            ],
            [
              -64.34030045552188,
              -33.09055048731864
            ],
            [
              -64.34033700060785,
              -33.09251183474834
            ],
            [
              -64.34238658269634,
              -33.09251897225807
            ],
            [
              -64.3445757887394,
              -33.0925265587588
            ],
            [
              -64.34793975286264,
              -33.09251825668252
            ],
            [
              -64.3482769122886,
              -33.09253279954169
            ],
            [
              -64.34834752667668,
              -33.092535845269616
            ],
            [
              -64.3489804150932,
              -33.09252731660708
            ],
            [
              -64.3490035204732,
              -33.092527005183335
            ],
            [
              -64.35071630831926,
              -33.092503907599756
            ],
            [
              -64.35122004822755,
              -33.09249710999897
            ],
            [
              -64.3534596783791,
              -33.09246686317867
            ],
            [
              -64.35435120812795,
              -33.092454811623696
            ],
            [
              -64.35929898230242,
              -33.09253916462234
            ],
            [
              -64.35931574354042,
              -33.09231198796366
            ],
            [
              -64.35931260746533,
              -33.09210428596096
            ],
            [
              -64.35892738930745,
              -33.089659592724416
            ],
            [
              -64.35819131202697,
              -33.08789522325031
            ],
            [
              -64.35730617006352,
              -33.086564733242774
            ],
            [
              -64.35684906017339,
              -33.085831504039156
            ],
            [
              -64.35641577434383,
              -33.08470686315125
            ],
            [
              -64.35662226715768,
              -33.0827584555082
            ],
            [
              -64.34138712255226,
              -33.08303475051661
            ],
            [
              -64.3413116538207,
              -33.08284655551447
            ],
            [
              -64.3412548167108,
              -33.08266679658432
            ],
            [
              -64.34122813434895,
              -33.0824968122591
            ],
            [
              -64.34121739633929,
              -33.082323275540325
            ],
            [
              -64.3411493216911,
              -33.076520675143314
            ],
            [
              -64.32717286224565,
              -33.087298953886645
            ],
            [
              -64.32059135666903,
              -33.087346963232704
            ],
            [
              -64.32057596130514,
              -33.09242542617306
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 10,
        "codvec": 99,
        "nombre": "Las Quintas (El Bañado)",
        "nombre_oficial": "Bo. Las Quintas (El Bañado)",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.099991,
          -64.37328
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.36059923837377,
              -33.094507624673916
            ],
            [
              -64.36642942597162,
              -33.09689774050778
            ],
            [
              -64.36669476780764,
              -33.0976778712022
            ],
            [
              -64.36729588217975,
              -33.099405297832305
            ],
            [
              -64.36759282771496,
              -33.100278087466855
            ],
            [
              -64.36818225788741,
              -33.10197233175988
            ],
            [
              -64.36970201562025,
              -33.10159340964547
            ],
            [
              -64.37060841468892,
              -33.10137803035979
            ],
            [
              -64.3727212078177,
              -33.10087285618714
            ],
            [
              -64.37421658473367,
              -33.10053355722274
            ],
            [
              -64.3747521751418,
              -33.10038483553132
            ],
            [
              -64.37484819693348,
              -33.10045685974128
            ],
            [
              -64.37508244524241,
              -33.10064676718725
            ],
            [
              -64.37531437001583,
              -33.10084284289986
            ],
            [
              -64.37554291548318,
              -33.10105431386001
            ],
            [
              -64.37572263400904,
              -33.10124049310244
            ],
            [
              -64.37576199201406,
              -33.10128029311902
            ],
            [
              -64.37600562754943,
              -33.101557328384686
            ],
            [
              -64.37622391618825,
              -33.10181548380577
            ],
            [
              -64.37639167491263,
              -33.10204545786031
            ],
            [
              -64.37658782008559,
              -33.10233834350311
            ],
            [
              -64.37677038739285,
              -33.10263521063221
            ],
            [
              -64.37691132207613,
              -33.10289230285918
            ],
            [
              -64.37702924946213,
              -33.103134321801754
            ],
            [
              -64.37716679849679,
              -33.103458508283765
            ],
            [
              -64.3773278695988,
              -33.10390099201495
            ],
            [
              -64.37797204585827,
              -33.10373827650807
            ],
            [
              -64.38311531329171,
              -33.10251579170854
            ],
            [
              -64.38606459198424,
              -33.10182371786565
            ],
            [
              -64.38606460137069,
              -33.10181534596256
            ],
            [
              -64.38607503706545,
              -33.092522813619524
            ],
            [
              -64.36117404930573,
              -33.092538379179956
            ],
            [
              -64.36116880059791,
              -33.092538381924385
            ],
            [
              -64.361070449864,
              -33.09288878730583
            ],
            [
              -64.36059923837377,
              -33.094507624673916
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 17,
        "codvec": 99,
        "nombre": "Río Limay",
        "nombre_oficial": "Bo. Río Limay",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.110743,
          -64.364513
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35884139794295,
              -33.10836127925564
            ],
            [
              -64.35884357197826,
              -33.10836756809484
            ],
            [
              -64.35904999746259,
              -33.10901097556291
            ],
            [
              -64.35925336155577,
              -33.109644830852396
            ],
            [
              -64.35949215857266,
              -33.11036073084686
            ],
            [
              -64.35967633725178,
              -33.11091901758777
            ],
            [
              -64.36011159067363,
              -33.11218676063277
            ],
            [
              -64.36018746796641,
              -33.11240282808768
            ],
            [
              -64.36047726690026,
              -33.11217138956899
            ],
            [
              -64.36073020090534,
              -33.11196577778646
            ],
            [
              -64.36124331620599,
              -33.111547148406224
            ],
            [
              -64.3613954093213,
              -33.11142377684857
            ],
            [
              -64.36143488853176,
              -33.11139149275363
            ],
            [
              -64.36180501491644,
              -33.11243475025857
            ],
            [
              -64.36216349531075,
              -33.11346885163265
            ],
            [
              -64.36250664494216,
              -33.11445216049803
            ],
            [
              -64.3626822522928,
              -33.11494062018827
            ],
            [
              -64.36268780563141,
              -33.11493530736325
            ],
            [
              -64.3634356562708,
              -33.114219837972726
            ],
            [
              -64.3640221225465,
              -33.11400096649608
            ],
            [
              -64.3654424599806,
              -33.11335451506281
            ],
            [
              -64.36687095075878,
              -33.112700986998775
            ],
            [
              -64.36830997657401,
              -33.11204437829887
            ],
            [
              -64.36893037771999,
              -33.11175718228731
            ],
            [
              -64.36966765806575,
              -33.11141587419622
            ],
            [
              -64.37014569859446,
              -33.11119457190607
            ],
            [
              -64.37103209893222,
              -33.110784165345606
            ],
            [
              -64.3713956754894,
              -33.11061440411469
            ],
            [
              -64.37146465672612,
              -33.11058232662486
            ],
            [
              -64.37114966111065,
              -33.11018338642896
            ],
            [
              -64.37092611217828,
              -33.109613769582346
            ],
            [
              -64.37044293494489,
              -33.10832016156266
            ],
            [
              -64.36992604948449,
              -33.10706048851846
            ],
            [
              -64.3694584498169,
              -33.1057783369403
            ],
            [
              -64.36792178687233,
              -33.10614377743145
            ],
            [
              -64.36642810983021,
              -33.106527363736156
            ],
            [
              -64.36490496697836,
              -33.106911589493805
            ],
            [
              -64.3627144947328,
              -33.10743820576344
            ],
            [
              -64.35884139794295,
              -33.10836127925564
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 42,
        "codvec": 99,
        "nombre": "San Eduardo",
        "nombre_oficial": "Bo. San Eduardo",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.117041,
          -64.402088
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.38606036632419,
              -33.105595152156525
            ],
            [
              -64.38600321530132,
              -33.10559757406033
            ],
            [
              -64.38598018155486,
              -33.10783928584251
            ],
            [
              -64.3859430734586,
              -33.108342402705205
            ],
            [
              -64.38607924175624,
              -33.10828846592268
            ],
            [
              -64.38633027113502,
              -33.10821246010516
            ],
            [
              -64.38648629358336,
              -33.10817899571634
            ],
            [
              -64.38674093558276,
              -33.108149307846446
            ],
            [
              -64.38701609150843,
              -33.108134029672804
            ],
            [
              -64.38765672254789,
              -33.10813296002746
            ],
            [
              -64.38845077815344,
              -33.10811796921369
            ],
            [
              -64.38976527265835,
              -33.108096871940575
            ],
            [
              -64.3927119190746,
              -33.10801776913552
            ],
            [
              -64.39333423870058,
              -33.11276761697447
            ],
            [
              -64.39602468385516,
              -33.11745514068043
            ],
            [
              -64.39560435431602,
              -33.11778356205811
            ],
            [
              -64.39508474689457,
              -33.11812210921788
            ],
            [
              -64.39220651241556,
              -33.11841118995864
            ],
            [
              -64.39216444840841,
              -33.118427384302095
            ],
            [
              -64.3921644197164,
              -33.118640149414105
            ],
            [
              -64.39216440117787,
              -33.118777696427536
            ],
            [
              -64.39216430045953,
              -33.119526008452176
            ],
            [
              -64.392164299999,
              -33.11952943408292
            ],
            [
              -64.39216427259451,
              -33.11973334704176
            ],
            [
              -64.3921642447475,
              -33.11994068562453
            ],
            [
              -64.39216421570897,
              -33.12015703891791
            ],
            [
              -64.39216418548133,
              -33.12038240693029
            ],
            [
              -64.39216415527501,
              -33.120607774934754
            ],
            [
              -64.39216412508995,
              -33.120833142931176
            ],
            [
              -64.39216409492617,
              -33.1210585109198
            ],
            [
              -64.3921640647837,
              -33.121283878900506
            ],
            [
              -64.39216403466249,
              -33.12150924687329
            ],
            [
              -64.39216400293779,
              -33.12174678470812
            ],
            [
              -64.39216395353775,
              -33.122117019178475
            ],
            [
              -64.39216389895118,
              -33.122526625401896
            ],
            [
              -64.3927654653826,
              -33.122534577311384
            ],
            [
              -64.40530093664073,
              -33.12269961788646
            ],
            [
              -64.40530095117458,
              -33.12238576736821
            ],
            [
              -64.40530095234689,
              -33.122360491165
            ],
            [
              -64.40530095467207,
              -33.122310375310946
            ],
            [
              -64.40530096317566,
              -33.12212728747346
            ],
            [
              -64.40530096582918,
              -33.12207021840582
            ],
            [
              -64.40530096819793,
              -33.12201929899982
            ],
            [
              -64.40530097447748,
              -33.121884425798264
            ],
            [
              -64.40530097656438,
              -33.12183963984976
            ],
            [
              -64.4053009768511,
              -33.121833488307495
            ],
            [
              -64.40530098287542,
              -33.12170431243508
            ],
            [
              -64.40530098525294,
              -33.12165337494289
            ],
            [
              -64.40530098998825,
              -33.12155199209592
            ],
            [
              -64.40530099128715,
              -33.12152419906671
            ],
            [
              -64.40530099366855,
              -33.12147326157309
            ],
            [
              -64.40530099971267,
              -33.121344085693394
            ],
            [
              -64.40530100209796,
              -33.121293148198355
            ],
            [
              -64.40530100344746,
              -33.121264340484565
            ],
            [
              -64.40530100815197,
              -33.12116397231492
            ],
            [
              -64.40530101054117,
              -33.12111303481842
            ],
            [
              -64.40530101660507,
              -33.12098385893149
            ],
            [
              -64.40530101692754,
              -33.12097699334108
            ],
            [
              -64.40530101899816,
              -33.120932921433585
            ],
            [
              -64.40530102505498,
              -33.12080410613585
            ],
            [
              -64.4053010274857,
              -33.120752451969075
            ],
            [
              -64.40530103099593,
              -33.12067790055742
            ],
            [
              -64.40530103342994,
              -33.120626235392116
            ],
            [
              -64.40530103929484,
              -33.12050184377431
            ],
            [
              -64.4053010416984,
              -33.12045090627255
            ],
            [
              -64.40530104402087,
              -33.12040170875691
            ],
            [
              -64.40530104758993,
              -33.120326147570196
            ],
            [
              -64.40530104999728,
              -33.12027521006704
            ],
            [
              -64.40530105589811,
              -33.12015045136127
            ],
            [
              -64.40530105762075,
              -33.12011405714079
            ],
            [
              -64.40530105830926,
              -33.120099513856715
            ],
            [
              -64.4053010642194,
              -33.119974755147666
            ],
            [
              -64.40530106663435,
              -33.11992381764175
            ],
            [
              -64.40530107125554,
              -33.11982640966675
            ],
            [
              -64.40530107255383,
              -33.11979905892912
            ],
            [
              -64.40530107497258,
              -33.11974812142181
            ],
            [
              -64.40530108090137,
              -33.11962336270588
            ],
            [
              -64.40530108332393,
              -33.119572425197155
            ],
            [
              -64.40530108491191,
              -33.11953904845271
            ],
            [
              -64.40530108926204,
              -33.11944766647772
            ],
            [
              -64.40530109168839,
              -33.119396728967594
            ],
            [
              -64.40530109560709,
              -33.11931451105974
            ],
            [
              -64.40530109763581,
              -33.11927197024485
            ],
            [
              -64.405301100066,
              -33.11922103234415
            ],
            [
              -64.40530110162815,
              -33.119188300836576
            ],
            [
              -64.40530110602272,
              -33.11909627400708
            ],
            [
              -64.40530110845668,
              -33.11904533649416
            ],
            [
              -64.40530111442273,
              -33.118920577764584
            ],
            [
              -64.40530111686051,
              -33.11886964025028
            ],
            [
              -64.40530111921993,
              -33.11882036163761
            ],
            [
              -64.40530112283587,
              -33.11874488151717
            ],
            [
              -64.40530112527743,
              -33.11869394400148
            ],
            [
              -64.40530113126214,
              -33.11856918526496
            ],
            [
              -64.4053011337076,
              -33.118518245901406
            ],
            [
              -64.4053011397015,
              -33.11839348900804
            ],
            [
              -64.40530113994238,
              -33.11838847843716
            ],
            [
              -64.40530114215069,
              -33.118342551489555
            ],
            [
              -64.405301148154,
              -33.11821779274621
            ],
            [
              -64.40530115060699,
              -33.11816685522633
            ],
            [
              -64.40530115377439,
              -33.11810111609327
            ],
            [
              -64.40530115661961,
              -33.11804209647967
            ],
            [
              -64.40530115907639,
              -33.1179911589584
            ],
            [
              -64.40530115986103,
              -33.11797489595072
            ],
            [
              -64.40530116509835,
              -33.117866400208214
            ],
            [
              -64.40530116755893,
              -33.11781546268553
            ],
            [
              -64.40530117359019,
              -33.11769070393206
            ],
            [
              -64.40530117375667,
              -33.11768726246516
            ],
            [
              -64.4053011760546,
              -33.11763976640799
            ],
            [
              -64.40530118209517,
              -33.11751500765098
            ],
            [
              -64.40530118456336,
              -33.117464070125514
            ],
            [
              -64.40530118768814,
              -33.117399614882444
            ],
            [
              -64.40530119061326,
              -33.1173393113652
            ],
            [
              -64.40530119308525,
              -33.11728837383835
            ],
            [
              -64.40530119914446,
              -33.1171636150745
            ],
            [
              -64.40530120161358,
              -33.11711281495518
            ],
            [
              -64.40530120161382,
              -33.11711281024707
            ],
            [
              -64.40530120768878,
              -33.116987918779095
            ],
            [
              -64.40530121016839,
              -33.11693698124945
            ],
            [
              -64.4053012156566,
              -33.11682431967834
            ],
            [
              -64.40530121624623,
              -33.11681222247876
            ],
            [
              -64.40530121872965,
              -33.11676128494773
            ],
            [
              -64.40530122481678,
              -33.11663652617375
            ],
            [
              -64.40530122659699,
              -33.11660006558962
            ],
            [
              -64.405301227304,
              -33.11658558864132
            ],
            [
              -64.40530123098125,
              -33.11651032051337
            ],
            [
              -64.4053012327636,
              -33.11647385598083
            ],
            [
              -64.40530123347119,
              -33.11645938297993
            ],
            [
              -64.40530123997148,
              -33.1163265109758
            ],
            [
              -64.40530124246571,
              -33.116275567083136
            ],
            [
              -64.40530124375121,
              -33.11624932019346
            ],
            [
              -64.40530124897607,
              -33.11614270143297
            ],
            [
              -64.40530125147396,
              -33.11609176389663
            ],
            [
              -64.40530125781719,
              -33.11596251323173
            ],
            [
              -64.405301257995,
              -33.11595889188488
            ],
            [
              -64.40530126049688,
              -33.11590795434707
            ],
            [
              -64.4053012670283,
              -33.11577508233152
            ],
            [
              -64.40530126953416,
              -33.115724144792246
            ],
            [
              -64.40530127607596,
              -33.115591272772896
            ],
            [
              -64.4053012785858,
              -33.11554033523216
            ],
            [
              -64.40530128513798,
              -33.11540746320889
            ],
            [
              -64.40530128617776,
              -33.11538639129776
            ],
            [
              -64.4053012876518,
              -33.1153565256667
            ],
            [
              -64.40530129421434,
              -33.11522365363973
            ],
            [
              -64.40530129673215,
              -33.11517271609608
            ],
            [
              -64.40530129725536,
              -33.115162133637796
            ],
            [
              -64.40530130330508,
              -33.11503984406531
            ],
            [
              -64.40530130345795,
              -33.11503675560506
            ],
            [
              -64.40530130582685,
              -33.114988906520196
            ],
            [
              -64.40530131241017,
              -33.11485603448563
            ],
            [
              -64.40530131458237,
              -33.11481222558346
            ],
            [
              -64.40530131493591,
              -33.114805096939065
            ],
            [
              -64.4053013215296,
              -33.11467222490068
            ],
            [
              -64.40530132405935,
              -33.11462128735265
            ],
            [
              -64.40530133143007,
              -33.11447300018993
            ],
            [
              -64.40530133396413,
              -33.11442206264032
            ],
            [
              -64.40530134318325,
              -33.114236932859
            ],
            [
              -64.40530134325651,
              -33.11423546302617
            ],
            [
              -64.40530134659885,
              -33.11416841912959
            ],
            [
              -64.40530135752269,
              -33.11394956367812
            ],
            [
              -64.40530137191054,
              -33.11366192815611
            ],
            [
              -64.40530137823502,
              -33.11353571384149
            ],
            [
              -64.4053014226095,
              -33.112653925043205
            ],
            [
              -64.40530144732578,
              -33.112165598970705
            ],
            [
              -64.40530148901962,
              -33.1113463410951
            ],
            [
              -64.40244314421965,
              -33.1116787340617
            ],
            [
              -64.40358899112502,
              -33.10985808009454
            ],
            [
              -64.40372595023602,
              -33.10965886195117
            ],
            [
              -64.40499868142064,
              -33.10765737383719
            ],
            [
              -64.40504587371042,
              -33.10752344864579
            ],
            [
              -64.40389530916387,
              -33.10755551088378
            ],
            [
              -64.40387135174291,
              -33.104979745234544
            ],
            [
              -64.38606036632419,
              -33.105595152156525
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 50,
        "codvec": 99,
        "nombre": "S/D N.º 4 - Sector C Centro",
        "nombre_oficial": "S/D N.º 4 - Sector C Centro",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.144091,
          -64.371146
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.38162979223617,
              -33.12233640291991
            ],
            [
              -64.38162212866187,
              -33.12233798626271
            ],
            [
              -64.38010976446257,
              -33.12265263567521
            ],
            [
              -64.37931336906523,
              -33.12281328247005
            ],
            [
              -64.378554073283,
              -33.12296644037454
            ],
            [
              -64.37700117735835,
              -33.12328015712374
            ],
            [
              -64.37748837261249,
              -33.12463176858906
            ],
            [
              -64.37834459084432,
              -33.1271782478711
            ],
            [
              -64.37882155583715,
              -33.128503195223814
            ],
            [
              -64.37883123281745,
              -33.12850066666443
            ],
            [
              -64.38026189733039,
              -33.12813409255746
            ],
            [
              -64.3817967516961,
              -33.12773628050972
            ],
            [
              -64.38333930555832,
              -33.12736008048989
            ],
            [
              -64.383579124165,
              -33.12730619372931
            ],
            [
              -64.38357129191112,
              -33.132728332749075
            ],
            [
              -64.38204341760539,
              -33.13308698704655
            ],
            [
              -64.380514366322,
              -33.13345643181606
            ],
            [
              -64.37738263046649,
              -33.13425657107272
            ],
            [
              -64.37726862590107,
              -33.13428525701509
            ],
            [
              -64.37867878081562,
              -33.13809826745706
            ],
            [
              -64.38003067522573,
              -33.13777235666679
            ],
            [
              -64.38179287179568,
              -33.137308433817374
            ],
            [
              -64.38341231859889,
              -33.13691932292742
            ],
            [
              -64.38353065070102,
              -33.136894259249225
            ],
            [
              -64.38353085452889,
              -33.1383033765912
            ],
            [
              -64.38351665659548,
              -33.13911768417826
            ],
            [
              -64.38350919043555,
              -33.139670361561066
            ],
            [
              -64.38351040224202,
              -33.14021164651551
            ],
            [
              -64.38351972803103,
              -33.1407726200625
            ],
            [
              -64.38350996083727,
              -33.14104608278331
            ],
            [
              -64.38351710802964,
              -33.14326206586473
            ],
            [
              -64.38352487164333,
              -33.143260214080705
            ],
            [
              -64.38354123994104,
              -33.146143937703776
            ],
            [
              -64.38352399174856,
              -33.14870728890462
            ],
            [
              -64.38351481208893,
              -33.15338636371555
            ],
            [
              -64.3824956353729,
              -33.15453274189658
            ],
            [
              -64.3749182067319,
              -33.15448809396315
            ],
            [
              -64.37044801770648,
              -33.15446153823485
            ],
            [
              -64.36813523428268,
              -33.15448091721645
            ],
            [
              -64.36311648165118,
              -33.150702036825976
            ],
            [
              -64.36191436097702,
              -33.14978178284033
            ],
            [
              -64.36168668488392,
              -33.14951900720658
            ],
            [
              -64.3603179451794,
              -33.14847214517371
            ],
            [
              -64.3594591846998,
              -33.147796630194655
            ],
            [
              -64.35896238124953,
              -33.147406272182366
            ],
            [
              -64.35797332326004,
              -33.14668068981943
            ],
            [
              -64.35749366553856,
              -33.14632498690668
            ],
            [
              -64.35744523511416,
              -33.14628907177187
            ],
            [
              -64.3563220804556,
              -33.145462856501496
            ],
            [
              -64.35785158087226,
              -33.150387766668594
            ],
            [
              -64.35785229783336,
              -33.15039011772329
            ],
            [
              -64.35787742251787,
              -33.15038588052378
            ],
            [
              -64.3582443339174,
              -33.15167565947456
            ],
            [
              -64.35833404921438,
              -33.15201064006659
            ],
            [
              -64.3586034483736,
              -33.15299585496115
            ],
            [
              -64.35908651490739,
              -33.15451586723363
            ],
            [
              -64.35911667929783,
              -33.155623258032286
            ],
            [
              -64.35904354116585,
              -33.156000397521204
            ],
            [
              -64.35850915494848,
              -33.156618705230215
            ],
            [
              -64.35738945455194,
              -33.15739835671128
            ],
            [
              -64.35570213140149,
              -33.15721012000999
            ],
            [
              -64.35570542400264,
              -33.15742408210481
            ],
            [
              -64.34827030701618,
              -33.156567644656405
            ],
            [
              -64.34829590731907,
              -33.154574754679054
            ],
            [
              -64.34808648461518,
              -33.15474364684152
            ],
            [
              -64.34608205209382,
              -33.154739204968536
            ],
            [
              -64.34441695359187,
              -33.15473549052728
            ],
            [
              -64.34284200791942,
              -33.154731376541314
            ],
            [
              -64.34186618950352,
              -33.15472881756483
            ],
            [
              -64.34088527222588,
              -33.15445922510627
            ],
            [
              -64.34061565407237,
              -33.15508955834712
            ],
            [
              -64.34061338671316,
              -33.15536563007456
            ],
            [
              -64.34063286437363,
              -33.1567909124646
            ],
            [
              -64.34063508741804,
              -33.15778827939637
            ],
            [
              -64.34063643641814,
              -33.15886982728646
            ],
            [
              -64.34064172780293,
              -33.160211088876224
            ],
            [
              -64.34064581134025,
              -33.16232348495491
            ],
            [
              -64.34065436598948,
              -33.164446693385024
            ],
            [
              -64.34066508452896,
              -33.16600569774057
            ],
            [
              -64.34072650256333,
              -33.16600503636611
            ],
            [
              -64.35559720497412,
              -33.16654589319217
            ],
            [
              -64.36756083206144,
              -33.16678513142388
            ],
            [
              -64.37414414671174,
              -33.16680402423901
            ],
            [
              -64.37814447182771,
              -33.166779866542925
            ],
            [
              -64.38427886256947,
              -33.16674257179751
            ],
            [
              -64.38238173819389,
              -33.165304706412535
            ],
            [
              -64.38591346758017,
              -33.157038264675656
            ],
            [
              -64.38590955418881,
              -33.15467096508356
            ],
            [
              -64.38590952530409,
              -33.154653486274185
            ],
            [
              -64.38584935785018,
              -33.15452320489705
            ],
            [
              -64.38585292628252,
              -33.15365060651293
            ],
            [
              -64.38587483081119,
              -33.15145128511122
            ],
            [
              -64.38589520399148,
              -33.14943058527796
            ],
            [
              -64.38588585105512,
              -33.14721302026266
            ],
            [
              -64.38589369068018,
              -33.14605758072454
            ],
            [
              -64.38590437889337,
              -33.14398489850599
            ],
            [
              -64.3858980414423,
              -33.141953343287504
            ],
            [
              -64.38589618832492,
              -33.13992545639455
            ],
            [
              -64.38590044476578,
              -33.138001684198656
            ],
            [
              -64.38591697324458,
              -33.135742884978164
            ],
            [
              -64.38593088726745,
              -33.133595743423946
            ],
            [
              -64.38591265059033,
              -33.13219502187174
            ],
            [
              -64.38591811607209,
              -33.13034565221268
            ],
            [
              -64.3859100771204,
              -33.12848155487482
            ],
            [
              -64.38589437772599,
              -33.12675894145324
            ],
            [
              -64.38588973661741,
              -33.12530847568707
            ],
            [
              -64.38588348121374,
              -33.124006455390315
            ],
            [
              -64.38588143187071,
              -33.122818588189595
            ],
            [
              -64.38587579917684,
              -33.12244333099249
            ],
            [
              -64.3858726356259,
              -33.12224448851506
            ],
            [
              -64.38586059921546,
              -33.12143065459502
            ],
            [
              -64.38467426846191,
              -33.12169266010239
            ],
            [
              -64.38397325328772,
              -33.121845484108746
            ],
            [
              -64.38318768957878,
              -33.12201452060076
            ],
            [
              -64.38162979223617,
              -33.12233640291991
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 58,
        "codvec": 99,
        "nombre": "S/D N.º 5 - Sector B Banda Norte",
        "nombre_oficial": "S/D N.º 5 - Sector B Banda Norte",
        "id_oficial": 99,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 6001,
        "hogares": 1915,
        "area_km2": 0.664,
        "center": [
          -33.115761,
          -64.333898
        ],
        "stats": {
          "demografia": {
            "Total Población": 6001,
            "Total Población Femenina": 3103,
            "Total Población Masculina": 2898,
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 1769,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 3743,
            "Población de Adultos Mayores (65 años y más)": 489,
            "Pob >= 65": 489,
            "Pob < 15": 1769,
            "Poblacion Femenina en %": 0.517080486585569,
            "Poblacion Masculina en %": 0.4829195134144309,
            "Indice de Feminidad": 107.07384403036578,
            "Indice de Envejecimiento": 27.64273600904466
          },
          "habitacional": {
            "Total Hogares": 1915,
            "Total Viviendas": 2022,
            "Casa": 1684,
            "Rancho": 41,
            "Casilla": 3,
            "Departamento": 285,
            "Pieza en inquilinato, hotel familiar o pensión": 8,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.70820969337291
          },
          "educacion": {
            "Total Población": 6001,
            "Total Población que Asiste": 2214,
            "Total Población que Nunca Asistió": 396,
            "Total Población que No Asiste pero Asistió": 3391,
            "Total Hombres que Asisten": 1020,
            "Total Mujeres que Asisten": 1194,
            "Total Hombres que Nunca Asisteron": 197,
            "Total Mujeres que Nunca Asisteron": 199,
            "Total Hombres que No Asisten pero Asistieron": 1682,
            "Total Mujeres que No Asisten pero Asistieron": 1709,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 137,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 198,
            "Poblacion Total que Asiste a Primario": 787,
            "Poblacion Total que Asiste a Secundario": 753,
            "Poblacion Total que Asiste a Terciario No Universitario": 50,
            "Poblacion Total que Asiste a Universitario de Grado": 254,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 35,
            "Población con Bajo Nivel Educativo": 477,
            "Mujeres con Bajo Nivel Educativo": 248,
            "Hombres con Bajo Nivel Educativo": 229,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3312,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1727,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1585,
            "Poblacion con Secundario Completo o mas": 1476,
            "Mujeres con Secundario Completo o mas": 838,
            "Hombres con Secundario Completo o mas": 638,
            "Poblacion con Superior Completo": 507,
            "Mujeres con Superior Completo": 300,
            "Hombres con Superior Completo": 207
          },
          "trabajo": {
            "Población Total en Edad Laboral": 4132,
            "Población En Edad Laboral Ocupada": 2661,
            "Población En Edad Laboral Desocupada": 194,
            "Población En Edad Laboral Inactiva": 1277,
            "Hombres en Edad Laboral": 1969,
            "Hombres en Edad Laboral Ocupados": 1510,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 396,
            "Mujeres en Edad Laboral": 2163,
            "Mujeres en Edad Laboral Ocupadas": 1151,
            "Mujeres en Edad Laboral Desocupadas": 131,
            "Mujeres en Edad Laboral Inactivas": 881,
            "Total Ocupados en Servicio Domestico": 268,
            "Total Ocupados en Empleada(o) u obrera(o)": 1318,
            "Total Ocupados en Cuenta Propia": 802,
            "Total Ocupados en Patrón(a) o empleador(a)": 130,
            "Total Ocupados en Trabajador(a) familiar": 61,
            "Total Ocupados en Ignorado": 82,
            "Total Mujeres Ocupadas en Servicio Domestico": 264,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 466,
            "Total Mujeres Ocupadas en Cuenta Propia": 308,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 37,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 28,
            "Total Mujeres Ocupadas en Ignorado": 48,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 852,
            "Total Hombres Ocupados en Cuenta Propia": 494,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 93,
            "Total Hombres Ocupados en Trabajador(a) familiar": 33,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 12.59500542888165,
            "Nini_Femenino": 16.83778234086242,
            "Nini_Masculino": 7.834101382488479
          },
          "salud": {
            "Total Población": 6001,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3128,
            "Total Poblacion con Programas o planes estatales de salud": 470,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 2403,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 902,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1767,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 458,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 218,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 248,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 955,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 1422,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 26
          },
          "vulnerabilidad": {
            "Total Hogares": 1915,
            "NBI general": 155,
            "NBI Escolaridad": 15,
            "NBI Condiciones Sanitarias": 35,
            "NBI Hacinamiento": 92,
            "NBI Calidad de la vivienda": 13,
            "NBI Capacidad de subsistencia": 13
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.35929896890592,
              -33.092539346193945
            ],
            [
              -64.35873783925716,
              -33.09434183314
            ],
            [
              -64.35851589967737,
              -33.09489860664438
            ],
            [
              -64.35784015694014,
              -33.09592459673853
            ],
            [
              -64.35636336369369,
              -33.0983971602527
            ],
            [
              -64.35538544815087,
              -33.09968059383913
            ],
            [
              -64.35316822499485,
              -33.10158649302304
            ],
            [
              -64.3532244752949,
              -33.10002359075272
            ],
            [
              -64.35277105514005,
              -33.100278138239915
            ],
            [
              -64.3492189595952,
              -33.10292635214733
            ],
            [
              -64.34799463795493,
              -33.103845701515255
            ],
            [
              -64.34682686094683,
              -33.10475972747681
            ],
            [
              -64.34757392818584,
              -33.10553356516558
            ],
            [
              -64.34673521305568,
              -33.10659797622246
            ],
            [
              -64.34665425598257,
              -33.106662560034124
            ],
            [
              -64.34433344340582,
              -33.10851393543336
            ],
            [
              -64.34468882509394,
              -33.108831501488766
            ],
            [
              -64.34376156178469,
              -33.11007433814582
            ],
            [
              -64.34248123250805,
              -33.11091484512244
            ],
            [
              -64.3422642002175,
              -33.11072744249713
            ],
            [
              -64.34109608003438,
              -33.11166592588926
            ],
            [
              -64.34001455262805,
              -33.11273075606974
            ],
            [
              -64.33894966321628,
              -33.11378726987739
            ],
            [
              -64.33885019220848,
              -33.113863906545056
            ],
            [
              -64.33777838458839,
              -33.114704445645266
            ],
            [
              -64.33777463107323,
              -33.114707389204696
            ],
            [
              -64.33657419349022,
              -33.115617860407305
            ],
            [
              -64.33657191553016,
              -33.115619588096386
            ],
            [
              -64.33536799140782,
              -33.11654533928266
            ],
            [
              -64.33418977085222,
              -33.1174525952087
            ],
            [
              -64.33377632169034,
              -33.11839694335252
            ],
            [
              -64.33329190963597,
              -33.118758502284145
            ],
            [
              -64.33207142154669,
              -33.119677526522786
            ],
            [
              -64.33207215282546,
              -33.119708177540936
            ],
            [
              -64.33088259182992,
              -33.120609623014204
            ],
            [
              -64.32941147660163,
              -33.12171670763128
            ],
            [
              -64.32988152310693,
              -33.12215336804171
            ],
            [
              -64.32993653398056,
              -33.12221631751721
            ],
            [
              -64.32944272443667,
              -33.1225984554669
            ],
            [
              -64.32834616573078,
              -33.123589199707695
            ],
            [
              -64.32774000479726,
              -33.123032313174555
            ],
            [
              -64.32654548974904,
              -33.12394788596904
            ],
            [
              -64.3253232589265,
              -33.12488208880648
            ],
            [
              -64.32410771648021,
              -33.12580574630755
            ],
            [
              -64.3228915551423,
              -33.12668980152263
            ],
            [
              -64.32171728177299,
              -33.12762289729575
            ],
            [
              -64.32129206743684,
              -33.12723142236806
            ],
            [
              -64.32097357854799,
              -33.12693684839603
            ],
            [
              -64.32060906864476,
              -33.126603502225464
            ],
            [
              -64.32031269736325,
              -33.12682619535204
            ],
            [
              -64.32032541648904,
              -33.125216697573244
            ],
            [
              -64.32033130776571,
              -33.12425548938888
            ],
            [
              -64.32040565932209,
              -33.1181522325988
            ],
            [
              -64.32045238922106,
              -33.11812573275979
            ],
            [
              -64.31899121436848,
              -33.11680528712603
            ],
            [
              -64.31903107002765,
              -33.11234931262751
            ],
            [
              -64.31817409834841,
              -33.111548853140576
            ],
            [
              -64.31637984221221,
              -33.10992744474549
            ],
            [
              -64.31613423445437,
              -33.10969470733344
            ],
            [
              -64.31472338686349,
              -33.10835775698998
            ],
            [
              -64.31398725352447,
              -33.10767960648329
            ],
            [
              -64.31254423615044,
              -33.10635020693316
            ],
            [
              -64.31174940073484,
              -33.105616458870934
            ],
            [
              -64.3112600517394,
              -33.105166374927144
            ],
            [
              -64.31106099755927,
              -33.12141811294131
            ],
            [
              -64.31104046594213,
              -33.12309455735599
            ],
            [
              -64.31190649455218,
              -33.12441856453835
            ],
            [
              -64.31225340940506,
              -33.12494301145331
            ],
            [
              -64.31245192639933,
              -33.12552864479076
            ],
            [
              -64.31250185238248,
              -33.12616269089863
            ],
            [
              -64.3125553784856,
              -33.12652838996241
            ],
            [
              -64.31249320091413,
              -33.12677180073772
            ],
            [
              -64.31238496971767,
              -33.12698162575886
            ],
            [
              -64.31235309265513,
              -33.127220458391996
            ],
            [
              -64.31237125289593,
              -33.12742043412243
            ],
            [
              -64.31252814952786,
              -33.12792984579662
            ],
            [
              -64.31275602169545,
              -33.12827667212585
            ],
            [
              -64.31321587524775,
              -33.128736042294676
            ],
            [
              -64.31360904786386,
              -33.128966134988445
            ],
            [
              -64.31416278183232,
              -33.12927119231798
            ],
            [
              -64.31500163377217,
              -33.12951787244464
            ],
            [
              -64.31553145852538,
              -33.12974651618465
            ],
            [
              -64.31591109992544,
              -33.12991712000343
            ],
            [
              -64.31635703087628,
              -33.129950738639764
            ],
            [
              -64.31691144063034,
              -33.12979155972687
            ],
            [
              -64.31739291088066,
              -33.129662961806936
            ],
            [
              -64.31787741910075,
              -33.129568400906685
            ],
            [
              -64.3184432860704,
              -33.12976008048363
            ],
            [
              -64.32099859172496,
              -33.13062561187271
            ],
            [
              -64.32148729412829,
              -33.13165533225375
            ],
            [
              -64.32296498833449,
              -33.13129467974942
            ],
            [
              -64.32376710949691,
              -33.13060899931992
            ],
            [
              -64.32515023096099,
              -33.12968289765176
            ],
            [
              -64.32651474539269,
              -33.128867709120215
            ],
            [
              -64.3279985763533,
              -33.127910691611405
            ],
            [
              -64.33010701371072,
              -33.12591634558398
            ],
            [
              -64.3304387288508,
              -33.12559338899072
            ],
            [
              -64.33119296972721,
              -33.12459301708165
            ],
            [
              -64.33187430088371,
              -33.1241965731306
            ],
            [
              -64.33192872701046,
              -33.12416490406608
            ],
            [
              -64.33199824532609,
              -33.124124453205575
            ],
            [
              -64.33258384459525,
              -33.12348467947443
            ],
            [
              -64.33287885322714,
              -33.12376601104527
            ],
            [
              -64.33651981316355,
              -33.12093561581046
            ],
            [
              -64.33655050960164,
              -33.120924176794276
            ],
            [
              -64.33650181267036,
              -33.120746078950994
            ],
            [
              -64.33683603621847,
              -33.11877922274974
            ],
            [
              -64.33955000499873,
              -33.1167781702537
            ],
            [
              -64.3411434348002,
              -33.115879028107635
            ],
            [
              -64.34230381042084,
              -33.11697444963408
            ],
            [
              -64.34235452707654,
              -33.11692575643284
            ],
            [
              -64.34331367761368,
              -33.11605461929826
            ],
            [
              -64.34409081480219,
              -33.11515133673774
            ],
            [
              -64.34434639023637,
              -33.11467091301694
            ],
            [
              -64.34466514887994,
              -33.11441607012716
            ],
            [
              -64.34494913481572,
              -33.11423199471782
            ],
            [
              -64.34498643105712,
              -33.113934936115804
            ],
            [
              -64.34531710745148,
              -33.11313359830396
            ],
            [
              -64.34540689134806,
              -33.112977507575195
            ],
            [
              -64.34576613613007,
              -33.112352948823364
            ],
            [
              -64.34589998696406,
              -33.11212024233565
            ],
            [
              -64.3474725499336,
              -33.109141580557065
            ],
            [
              -64.34771029385946,
              -33.108817156763614
            ],
            [
              -64.34870435475693,
              -33.10793368519162
            ],
            [
              -64.3484319722109,
              -33.10719389495273
            ],
            [
              -64.3508660139501,
              -33.10549637367264
            ],
            [
              -64.3513706206984,
              -33.10531140748841
            ],
            [
              -64.35223576139354,
              -33.10465831699406
            ],
            [
              -64.35376185982543,
              -33.10370713713692
            ],
            [
              -64.35429263317167,
              -33.10331143291247
            ],
            [
              -64.35527392200513,
              -33.10232282789733
            ],
            [
              -64.35667609688106,
              -33.10103556696252
            ],
            [
              -64.35729348097847,
              -33.1004687633802
            ],
            [
              -64.35781116740733,
              -33.10041979797676
            ],
            [
              -64.35993413327431,
              -33.095259383181315
            ],
            [
              -64.36040352202609,
              -33.09517998721971
            ],
            [
              -64.36059923837377,
              -33.094507624673916
            ],
            [
              -64.361070449864,
              -33.09288878730583
            ],
            [
              -64.36116880059791,
              -33.092538381924385
            ],
            [
              -64.3595978322894,
              -33.09253919341328
            ],
            [
              -64.35929896890592,
              -33.092539346193945
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "fid": 59,
        "codvec": 13,
        "nombre": "Banda Norte",
        "nombre_oficial": "Bo. Banda Norte",
        "id_oficial": 13,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4346,
        "hogares": 1773,
        "area_km2": 1.26,
        "center": [
          -33.106603,
          -64.336966
        ],
        "stats": {
          "demografia": {
            "Total Población": 4346,
            "Total Población Femenina": 2302,
            "Total Población Masculina": 2044,
            "Total Hogares": 1773,
            "Total Viviendas": 1969,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 770,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2757,
            "Población de Adultos Mayores (65 años y más)": 819,
            "Pob >= 65": 819,
            "Pob < 15": 770,
            "Poblacion Femenina en %": 0.5296824666359871,
            "Poblacion Masculina en %": 0.4703175333640129,
            "Indice de Feminidad": 112.62230919765166,
            "Indice de Envejecimiento": 106.36363636363637
          },
          "habitacional": {
            "Total Hogares": 1773,
            "Total Viviendas": 1969,
            "Casa": 1647,
            "Rancho": 2,
            "Casilla": 1,
            "Departamento": 315,
            "Pieza en inquilinato, hotel familiar o pensión": 4,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.04570848146267
          },
          "educacion": {
            "Total Población": 4346,
            "Total Población que Asiste": 1311,
            "Total Población que Nunca Asistió": 154,
            "Total Población que No Asiste pero Asistió": 2881,
            "Total Hombres que Asisten": 627,
            "Total Mujeres que Asisten": 684,
            "Total Hombres que Nunca Asisteron": 69,
            "Total Mujeres que Nunca Asisteron": 85,
            "Total Hombres que No Asisten pero Asistieron": 1348,
            "Total Mujeres que No Asisten pero Asistieron": 1533,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 81,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 106,
            "Poblacion Total que Asiste a Primario": 329,
            "Poblacion Total que Asiste a Secundario": 359,
            "Poblacion Total que Asiste a Terciario No Universitario": 84,
            "Poblacion Total que Asiste a Universitario de Grado": 307,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 45,
            "Población con Bajo Nivel Educativo": 219,
            "Mujeres con Bajo Nivel Educativo": 139,
            "Hombres con Bajo Nivel Educativo": 80,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 3041,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1662,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1379,
            "Poblacion con Secundario Completo o mas": 1901,
            "Mujeres con Secundario Completo o mas": 1052,
            "Hombres con Secundario Completo o mas": 849,
            "Poblacion con Superior Completo": 756,
            "Mujeres con Superior Completo": 464,
            "Hombres con Superior Completo": 292
          },
          "trabajo": {
            "Población Total en Edad Laboral": 3532,
            "Población En Edad Laboral Ocupada": 2077,
            "Población En Edad Laboral Desocupada": 164,
            "Población En Edad Laboral Inactiva": 1291,
            "Hombres en Edad Laboral": 1638,
            "Hombres en Edad Laboral Ocupados": 1122,
            "Hombres en Edad Laboral Desocupados": 63,
            "Hombres en Edad Laboral Inactivos": 453,
            "Mujeres en Edad Laboral": 1895,
            "Mujeres en Edad Laboral Ocupadas": 955,
            "Mujeres en Edad Laboral Desocupadas": 102,
            "Mujeres en Edad Laboral Inactivas": 838,
            "Total Ocupados en Servicio Domestico": 125,
            "Total Ocupados en Empleada(o) u obrera(o)": 1018,
            "Total Ocupados en Cuenta Propia": 690,
            "Total Ocupados en Patrón(a) o empleador(a)": 105,
            "Total Ocupados en Trabajador(a) familiar": 69,
            "Total Ocupados en Ignorado": 70,
            "Total Mujeres Ocupadas en Servicio Domestico": 121,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 460,
            "Total Mujeres Ocupadas en Cuenta Propia": 281,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 28,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 29,
            "Total Mujeres Ocupadas en Ignorado": 36,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 558,
            "Total Hombres Ocupados en Cuenta Propia": 409,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 77,
            "Total Hombres Ocupados en Trabajador(a) familiar": 40,
            "Total Hombres Ocupados en Ignorado": 34,
            "Nini_Total": 6.529850746268656,
            "Nini_Femenino": 8.235294117647058,
            "Nini_Masculino": 4.98220640569395
          },
          "salud": {
            "Total Población": 4346,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 3306,
            "Total Poblacion con Programas o planes estatales de salud": 168,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 873,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 630,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1868,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 807,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 60,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 103,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 4,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 231,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 634,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 8
          },
          "vulnerabilidad": {
            "Total Hogares": 1773,
            "NBI general": 28,
            "NBI Escolaridad": 2,
            "NBI Condiciones Sanitarias": 2,
            "NBI Hacinamiento": 17,
            "NBI Calidad de la vivienda": 6,
            "NBI Capacidad de subsistencia": 2
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.33873128408057,
              -33.09934808221831
            ],
            [
              -64.33752095256683,
              -33.10026842735629
            ],
            [
              -64.33398904854617,
              -33.10296290723501
            ],
            [
              -64.33392113675848,
              -33.10301523697133
            ],
            [
              -64.33353165491786,
              -33.10331535208678
            ],
            [
              -64.33140694660365,
              -33.104945781476694
            ],
            [
              -64.33030796104751,
              -33.105791334177276
            ],
            [
              -64.33029261394894,
              -33.10580313717434
            ],
            [
              -64.32938984749654,
              -33.1064974192518
            ],
            [
              -64.33023116818039,
              -33.107245525050644
            ],
            [
              -64.33071635935738,
              -33.1076756293435
            ],
            [
              -64.33079705354358,
              -33.10774684012523
            ],
            [
              -64.3304772129649,
              -33.10800216962506
            ],
            [
              -64.330590929605,
              -33.10810086230888
            ],
            [
              -64.33189497805617,
              -33.1092770455179
            ],
            [
              -64.33274810156566,
              -33.11007636879536
            ],
            [
              -64.33777838458839,
              -33.114704445645266
            ],
            [
              -64.33885019220848,
              -33.113863906545056
            ],
            [
              -64.33894966321628,
              -33.11378726987739
            ],
            [
              -64.34001455262805,
              -33.11273075606974
            ],
            [
              -64.34109608003438,
              -33.11166592588926
            ],
            [
              -64.3422642002175,
              -33.11072744249713
            ],
            [
              -64.34248123250805,
              -33.11091484512244
            ],
            [
              -64.34376156178469,
              -33.11007433814582
            ],
            [
              -64.34468882509394,
              -33.108831501488766
            ],
            [
              -64.34433344340582,
              -33.10851393543336
            ],
            [
              -64.34665425598257,
              -33.106662560034124
            ],
            [
              -64.34450437543086,
              -33.1046804395772
            ],
            [
              -64.34121618537532,
              -33.101629651157495
            ],
            [
              -64.34011816477098,
              -33.10061180979782
            ],
            [
              -64.33902031878901,
              -33.09960571444857
            ],
            [
              -64.33885837069903,
              -33.09946157843422
            ],
            [
              -64.33873128408057,
              -33.09934808221831
            ]
          ]
        ]
      }
    }
  ]
};

if(typeof module !== 'undefined') {
  module.exports = BARRIOS_GEOJSON;
}
