// Capa Oficial de Barrios de Río Cuarto (IDECOR / Catastro Municipal Oficial)
const BARRIOS_GEOJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "id": 44,
      "properties": {
        "fid": 1,
        "nombre": "Jardín Norte",
        "id_oficial": 44,
        "codvec": 44,
        "area_m2": 556699.402741,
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
              -64.335698,
              -33.092496
            ],
            [
              -64.335697,
              -33.092496
            ],
            [
              -64.333641,
              -33.092488
            ],
            [
              -64.331358,
              -33.09248
            ],
            [
              -64.331351,
              -33.09248
            ],
            [
              -64.329028,
              -33.092472
            ],
            [
              -64.327168,
              -33.092465
            ],
            [
              -64.327162,
              -33.090618
            ],
            [
              -64.327162,
              -33.090527
            ],
            [
              -64.327221,
              -33.089466
            ],
            [
              -64.327243,
              -33.088798
            ],
            [
              -64.327235,
              -33.088401
            ],
            [
              -64.327335,
              -33.088395
            ],
            [
              -64.328861,
              -33.088389
            ],
            [
              -64.329979,
              -33.088402
            ],
            [
              -64.331191,
              -33.088397
            ],
            [
              -64.331854,
              -33.088398
            ],
            [
              -64.33252,
              -33.088394
            ],
            [
              -64.333179,
              -33.088392
            ],
            [
              -64.334511,
              -33.088389
            ],
            [
              -64.336124,
              -33.088386
            ],
            [
              -64.337498,
              -33.08838
            ],
            [
              -64.338825,
              -33.088377
            ],
            [
              -64.340262,
              -33.088373
            ],
            [
              -64.340282,
              -33.089485
            ],
            [
              -64.3403,
              -33.09055
            ],
            [
              -64.340337,
              -33.092512
            ],
            [
              -64.340335,
              -33.092512
            ],
            [
              -64.340206,
              -33.092511
            ],
            [
              -64.340197,
              -33.092511
            ],
            [
              -64.337377,
              -33.092501
            ],
            [
              -64.335698,
              -33.092496
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 31,
      "properties": {
        "fid": 2,
        "nombre": "Cabrales (José Antonio y José Mario Cabral)",
        "id_oficial": 31,
        "codvec": 31,
        "area_m2": 107749.397785,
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
              -64.335698,
              -33.092496
            ],
            [
              -64.337377,
              -33.092501
            ],
            [
              -64.340197,
              -33.092511
            ],
            [
              -64.340206,
              -33.092511
            ],
            [
              -64.341671,
              -33.093893
            ],
            [
              -64.340083,
              -33.095113
            ],
            [
              -64.339244,
              -33.095758
            ],
            [
              -64.338299,
              -33.094897
            ],
            [
              -64.338132,
              -33.094745
            ],
            [
              -64.337023,
              -33.093732
            ],
            [
              -64.335927,
              -33.092711
            ],
            [
              -64.335698,
              -33.092496
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 3,
        "nombre": "Parque Alihuén",
        "id_oficial": 99,
        "codvec": 53,
        "area_m2": 302884.181154,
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
              -64.340206,
              -33.092511
            ],
            [
              -64.340335,
              -33.092512
            ],
            [
              -64.340337,
              -33.092512
            ],
            [
              -64.342387,
              -33.092519
            ],
            [
              -64.344576,
              -33.092527
            ],
            [
              -64.34794,
              -33.092518
            ],
            [
              -64.346034,
              -33.094013
            ],
            [
              -64.343671,
              -33.095813
            ],
            [
              -64.341373,
              -33.097549
            ],
            [
              -64.34007,
              -33.098554
            ],
            [
              -64.339662,
              -33.098869
            ],
            [
              -64.338858,
              -33.099462
            ],
            [
              -64.338731,
              -33.099348
            ],
            [
              -64.337932,
              -33.098582
            ],
            [
              -64.336836,
              -33.097581
            ],
            [
              -64.339244,
              -33.095758
            ],
            [
              -64.340083,
              -33.095113
            ],
            [
              -64.341671,
              -33.093893
            ],
            [
              -64.340206,
              -33.092511
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 4,
        "nombre": "S/D Nº 1 - Sector A Alberdi",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 1140901.90901,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 581,
        "hogares": 169,
        "area_km2": 1.141,
        "center": [
          -33.145601,
          -64.317565
        ],
        "stats": {
          "demografia": {
            "Total Población": 581,
            "Total Población Femenina": 292,
            "Total Población Masculina": 289,
            "Total Hogares": 169,
            "Total Viviendas": 185,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 172,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 377,
            "Población de Adultos Mayores (65 años y más)": 32,
            "Pob >= 65": 32,
            "Pob < 15": 172,
            "Poblacion Femenina en %": 0.5025817555938038,
            "Poblacion Masculina en %": 0.4974182444061962,
            "Indice de Feminidad": 101.03806228373702,
            "Indice de Envejecimiento": 18.6046511627907
          },
          "habitacional": {
            "Total Hogares": 169,
            "Total Viviendas": 185,
            "Casa": 171,
            "Rancho": 1,
            "Casilla": 0,
            "Departamento": 13,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 91.35135135135135
          },
          "educacion": {
            "Total Población": 581,
            "Total Población que Asiste": 218,
            "Total Población que Nunca Asistió": 30,
            "Total Población que No Asiste pero Asistió": 333,
            "Total Hombres que Asisten": 108,
            "Total Mujeres que Asisten": 110,
            "Total Hombres que Nunca Asisteron": 16,
            "Total Mujeres que Nunca Asisteron": 14,
            "Total Hombres que No Asisten pero Asistieron": 165,
            "Total Mujeres que No Asisten pero Asistieron": 168,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 16,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 18,
            "Poblacion Total que Asiste a Primario": 80,
            "Poblacion Total que Asiste a Secundario": 78,
            "Poblacion Total que Asiste a Terciario No Universitario": 8,
            "Poblacion Total que Asiste a Universitario de Grado": 15,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 3,
            "Población con Bajo Nivel Educativo": 36,
            "Mujeres con Bajo Nivel Educativo": 17,
            "Hombres con Bajo Nivel Educativo": 19,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 311,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 163,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 148,
            "Poblacion con Secundario Completo o mas": 125,
            "Mujeres con Secundario Completo o mas": 76,
            "Hombres con Secundario Completo o mas": 49,
            "Poblacion con Superior Completo": 34,
            "Mujeres con Superior Completo": 27,
            "Hombres con Superior Completo": 7
          },
          "trabajo": {
            "Población Total en Edad Laboral": 396,
            "Población En Edad Laboral Ocupada": 269,
            "Población En Edad Laboral Desocupada": 19,
            "Población En Edad Laboral Inactiva": 108,
            "Hombres en Edad Laboral": 191,
            "Hombres en Edad Laboral Ocupados": 151,
            "Hombres en Edad Laboral Desocupados": 4,
            "Hombres en Edad Laboral Inactivos": 36,
            "Mujeres en Edad Laboral": 207,
            "Mujeres en Edad Laboral Ocupadas": 118,
            "Mujeres en Edad Laboral Desocupadas": 16,
            "Mujeres en Edad Laboral Inactivas": 73,
            "Total Ocupados en Servicio Domestico": 36,
            "Total Ocupados en Empleada(o) u obrera(o)": 131,
            "Total Ocupados en Cuenta Propia": 81,
            "Total Ocupados en Patrón(a) o empleador(a)": 6,
            "Total Ocupados en Trabajador(a) familiar": 5,
            "Total Ocupados en Ignorado": 10,
            "Total Mujeres Ocupadas en Servicio Domestico": 35,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 47,
            "Total Mujeres Ocupadas en Cuenta Propia": 29,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 1,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 2,
            "Total Mujeres Ocupadas en Ignorado": 4,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 84,
            "Total Hombres Ocupados en Cuenta Propia": 52,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 5,
            "Total Hombres Ocupados en Trabajador(a) familiar": 3,
            "Total Hombres Ocupados en Ignorado": 6,
            "Nini_Total": 10.204081632653061,
            "Nini_Femenino": 18.367346938775512,
            "Nini_Masculino": 2.0408163265306123
          },
          "salud": {
            "Total Población": 581,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 278,
            "Total Poblacion con Programas o planes estatales de salud": 26,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 277,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 78,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 171,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 28,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 14,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 12,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 109,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 165,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 3
          },
          "vulnerabilidad": {
            "Total Hogares": 169,
            "NBI general": 13,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 1,
            "NBI Hacinamiento": 11,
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
              -64.311752,
              -33.144257
            ],
            [
              -64.314764,
              -33.143535
            ],
            [
              -64.31628,
              -33.143191
            ],
            [
              -64.317798,
              -33.142864
            ],
            [
              -64.319344,
              -33.142509
            ],
            [
              -64.319392,
              -33.142498
            ],
            [
              -64.319644,
              -33.143275
            ],
            [
              -64.319767,
              -33.143649
            ],
            [
              -64.319717,
              -33.14366
            ],
            [
              -64.319754,
              -33.143797
            ],
            [
              -64.320171,
              -33.145103
            ],
            [
              -64.320605,
              -33.14634
            ],
            [
              -64.320991,
              -33.147632
            ],
            [
              -64.323275,
              -33.154777
            ],
            [
              -64.311822,
              -33.154735
            ],
            [
              -64.311785,
              -33.149146
            ],
            [
              -64.311752,
              -33.144257
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 5,
        "nombre": "S/D Nº 2 - Sector B Banda Norte",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 2994450.89278,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2036,
        "hogares": 582,
        "area_km2": 2.994,
        "center": [
          -33.089234,
          -64.339409
        ],
        "stats": {
          "demografia": {
            "Total Población": 2036,
            "Total Población Femenina": 1032,
            "Total Población Masculina": 1004,
            "Total Hogares": 582,
            "Total Viviendas": 607,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 618,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1302,
            "Población de Adultos Mayores (65 años y más)": 116,
            "Pob >= 65": 116,
            "Pob < 15": 618,
            "Poblacion Femenina en %": 0.5068762278978389,
            "Poblacion Masculina en %": 0.4931237721021611,
            "Indice de Feminidad": 102.78884462151395,
            "Indice de Envejecimiento": 18.77022653721683
          },
          "habitacional": {
            "Total Hogares": 582,
            "Total Viviendas": 607,
            "Casa": 587,
            "Rancho": 6,
            "Casilla": 4,
            "Departamento": 9,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 95.88138385502472
          },
          "educacion": {
            "Total Población": 2036,
            "Total Población que Asiste": 762,
            "Total Población que Nunca Asistió": 142,
            "Total Población que No Asiste pero Asistió": 1132,
            "Total Hombres que Asisten": 369,
            "Total Mujeres que Asisten": 393,
            "Total Hombres que Nunca Asisteron": 69,
            "Total Mujeres que Nunca Asisteron": 73,
            "Total Hombres que No Asisten pero Asistieron": 567,
            "Total Mujeres que No Asisten pero Asistieron": 565,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 45,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 80,
            "Poblacion Total que Asiste a Primario": 283,
            "Poblacion Total que Asiste a Secundario": 291,
            "Poblacion Total que Asiste a Terciario No Universitario": 12,
            "Poblacion Total que Asiste a Universitario de Grado": 49,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 2,
            "Población con Bajo Nivel Educativo": 204,
            "Mujeres con Bajo Nivel Educativo": 87,
            "Hombres con Bajo Nivel Educativo": 117,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 1058,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 547,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 511,
            "Poblacion con Secundario Completo o mas": 329,
            "Mujeres con Secundario Completo o mas": 185,
            "Hombres con Secundario Completo o mas": 144,
            "Poblacion con Superior Completo": 101,
            "Mujeres con Superior Completo": 58,
            "Hombres con Superior Completo": 43
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1377,
            "Población En Edad Laboral Ocupada": 855,
            "Población En Edad Laboral Desocupada": 72,
            "Población En Edad Laboral Inactiva": 450,
            "Hombres en Edad Laboral": 671,
            "Hombres en Edad Laboral Ocupados": 505,
            "Hombres en Edad Laboral Desocupados": 23,
            "Hombres en Edad Laboral Inactivos": 143,
            "Mujeres en Edad Laboral": 707,
            "Mujeres en Edad Laboral Ocupadas": 350,
            "Mujeres en Edad Laboral Desocupadas": 50,
            "Mujeres en Edad Laboral Inactivas": 307,
            "Total Ocupados en Servicio Domestico": 109,
            "Total Ocupados en Empleada(o) u obrera(o)": 412,
            "Total Ocupados en Cuenta Propia": 262,
            "Total Ocupados en Patrón(a) o empleador(a)": 34,
            "Total Ocupados en Trabajador(a) familiar": 16,
            "Total Ocupados en Ignorado": 22,
            "Total Mujeres Ocupadas en Servicio Domestico": 106,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 123,
            "Total Mujeres Ocupadas en Cuenta Propia": 93,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 10,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 6,
            "Total Mujeres Ocupadas en Ignorado": 12,
            "Total Hombres Ocupados en Servicio Domestico": 3,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 289,
            "Total Hombres Ocupados en Cuenta Propia": 169,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 24,
            "Total Hombres Ocupados en Trabajador(a) familiar": 10,
            "Total Hombres Ocupados en Ignorado": 10,
            "Nini_Total": 13.055555555555557,
            "Nini_Femenino": 16.847826086956523,
            "Nini_Masculino": 9.090909090909092
          },
          "salud": {
            "Total Población": 2036,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 905,
            "Total Poblacion con Programas o planes estatales de salud": 161,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 970,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 289,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 510,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 106,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 64,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 95,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 2,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 398,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 564,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 8
          },
          "vulnerabilidad": {
            "Total Hogares": 582,
            "NBI general": 42,
            "NBI Escolaridad": 3,
            "NBI Condiciones Sanitarias": 9,
            "NBI Hacinamiento": 26,
            "NBI Calidad de la vivienda": 1,
            "NBI Capacidad de subsistencia": 7
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.320576,
              -33.092425
            ],
            [
              -64.320591,
              -33.087347
            ],
            [
              -64.327173,
              -33.087299
            ],
            [
              -64.341149,
              -33.076521
            ],
            [
              -64.341217,
              -33.082323
            ],
            [
              -64.341228,
              -33.082497
            ],
            [
              -64.341255,
              -33.082667
            ],
            [
              -64.341312,
              -33.082847
            ],
            [
              -64.341387,
              -33.083035
            ],
            [
              -64.356622,
              -33.082758
            ],
            [
              -64.356416,
              -33.084707
            ],
            [
              -64.356849,
              -33.085832
            ],
            [
              -64.357306,
              -33.086565
            ],
            [
              -64.358191,
              -33.087895
            ],
            [
              -64.358927,
              -33.08966
            ],
            [
              -64.359313,
              -33.092104
            ],
            [
              -64.359316,
              -33.092312
            ],
            [
              -64.359299,
              -33.092539
            ],
            [
              -64.354351,
              -33.092455
            ],
            [
              -64.35346,
              -33.092467
            ],
            [
              -64.35122,
              -33.092497
            ],
            [
              -64.350716,
              -33.092504
            ],
            [
              -64.349004,
              -33.092527
            ],
            [
              -64.34898,
              -33.092527
            ],
            [
              -64.348348,
              -33.092536
            ],
            [
              -64.348277,
              -33.092533
            ],
            [
              -64.34794,
              -33.092518
            ],
            [
              -64.344576,
              -33.092527
            ],
            [
              -64.342387,
              -33.092519
            ],
            [
              -64.340337,
              -33.092512
            ],
            [
              -64.3403,
              -33.09055
            ],
            [
              -64.340282,
              -33.089485
            ],
            [
              -64.340262,
              -33.088373
            ],
            [
              -64.338825,
              -33.088377
            ],
            [
              -64.337498,
              -33.08838
            ],
            [
              -64.336124,
              -33.088386
            ],
            [
              -64.334511,
              -33.088389
            ],
            [
              -64.333179,
              -33.088392
            ],
            [
              -64.33252,
              -33.088394
            ],
            [
              -64.331854,
              -33.088398
            ],
            [
              -64.331191,
              -33.088397
            ],
            [
              -64.329979,
              -33.088402
            ],
            [
              -64.328861,
              -33.088389
            ],
            [
              -64.327335,
              -33.088395
            ],
            [
              -64.327235,
              -33.088401
            ],
            [
              -64.327243,
              -33.088798
            ],
            [
              -64.327221,
              -33.089466
            ],
            [
              -64.327162,
              -33.090527
            ],
            [
              -64.327162,
              -33.090618
            ],
            [
              -64.327168,
              -33.092465
            ],
            [
              -64.326734,
              -33.092464
            ],
            [
              -64.324663,
              -33.092456
            ],
            [
              -64.324572,
              -33.092455
            ],
            [
              -64.324279,
              -33.092453
            ],
            [
              -64.322465,
              -33.09244
            ],
            [
              -64.320576,
              -33.092425
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 40,
      "properties": {
        "fid": 6,
        "nombre": "Valacco",
        "id_oficial": 40,
        "codvec": 40,
        "area_m2": 1188005.48337,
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
              -64.320576,
              -33.092425
            ],
            [
              -64.322465,
              -33.09244
            ],
            [
              -64.324279,
              -33.092453
            ],
            [
              -64.323296,
              -33.0932
            ],
            [
              -64.323272,
              -33.093219
            ],
            [
              -64.315899,
              -33.098824
            ],
            [
              -64.31607,
              -33.098996
            ],
            [
              -64.318045,
              -33.100827
            ],
            [
              -64.318233,
              -33.100686
            ],
            [
              -64.320424,
              -33.102721
            ],
            [
              -64.318615,
              -33.104107
            ],
            [
              -64.316792,
              -33.105493
            ],
            [
              -64.316232,
              -33.105914
            ],
            [
              -64.315712,
              -33.106298
            ],
            [
              -64.313987,
              -33.10768
            ],
            [
              -64.312544,
              -33.10635
            ],
            [
              -64.311749,
              -33.105616
            ],
            [
              -64.31126,
              -33.105166
            ],
            [
              -64.311264,
              -33.104856
            ],
            [
              -64.309777,
              -33.103463
            ],
            [
              -64.310847,
              -33.102545
            ],
            [
              -64.310966,
              -33.092453
            ],
            [
              -64.320576,
              -33.092425
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 35,
      "properties": {
        "fid": 7,
        "nombre": "Pueblo Nuevo",
        "id_oficial": 35,
        "codvec": 35,
        "area_m2": 976219.029354,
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
              -64.324279,
              -33.092453
            ],
            [
              -64.324572,
              -33.092455
            ],
            [
              -64.324663,
              -33.092456
            ],
            [
              -64.326734,
              -33.092464
            ],
            [
              -64.327168,
              -33.092465
            ],
            [
              -64.329028,
              -33.092472
            ],
            [
              -64.331351,
              -33.09248
            ],
            [
              -64.331358,
              -33.09248
            ],
            [
              -64.333641,
              -33.092488
            ],
            [
              -64.335697,
              -33.092496
            ],
            [
              -64.335698,
              -33.092496
            ],
            [
              -64.335927,
              -33.092711
            ],
            [
              -64.337023,
              -33.093732
            ],
            [
              -64.338132,
              -33.094745
            ],
            [
              -64.338299,
              -33.094897
            ],
            [
              -64.339244,
              -33.095758
            ],
            [
              -64.336836,
              -33.097581
            ],
            [
              -64.337932,
              -33.098582
            ],
            [
              -64.338731,
              -33.099348
            ],
            [
              -64.337521,
              -33.100268
            ],
            [
              -64.333989,
              -33.102963
            ],
            [
              -64.333921,
              -33.103015
            ],
            [
              -64.333861,
              -33.102959
            ],
            [
              -64.332015,
              -33.101256
            ],
            [
              -64.328732,
              -33.098231
            ],
            [
              -64.327642,
              -33.097219
            ],
            [
              -64.326531,
              -33.096188
            ],
            [
              -64.325449,
              -33.095184
            ],
            [
              -64.325425,
              -33.095162
            ],
            [
              -64.323693,
              -33.093552
            ],
            [
              -64.323296,
              -33.0932
            ],
            [
              -64.324279,
              -33.092453
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 43,
      "properties": {
        "fid": 8,
        "nombre": "San Martín",
        "id_oficial": 43,
        "codvec": 43,
        "area_m2": 1164902.78236,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4057,
        "hogares": 1424,
        "area_km2": 1.165,
        "center": [
          -33.098728,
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
              -64.34794,
              -33.092518
            ],
            [
              -64.348277,
              -33.092533
            ],
            [
              -64.348348,
              -33.092536
            ],
            [
              -64.34898,
              -33.092527
            ],
            [
              -64.349004,
              -33.092527
            ],
            [
              -64.350374,
              -33.093855
            ],
            [
              -64.352319,
              -33.095633
            ],
            [
              -64.35348,
              -33.09672
            ],
            [
              -64.35347,
              -33.097775
            ],
            [
              -64.355385,
              -33.099681
            ],
            [
              -64.353168,
              -33.101586
            ],
            [
              -64.353224,
              -33.100024
            ],
            [
              -64.352771,
              -33.100278
            ],
            [
              -64.349219,
              -33.102926
            ],
            [
              -64.347995,
              -33.103846
            ],
            [
              -64.346827,
              -33.10476
            ],
            [
              -64.347574,
              -33.105534
            ],
            [
              -64.346735,
              -33.106598
            ],
            [
              -64.346654,
              -33.106663
            ],
            [
              -64.344504,
              -33.10468
            ],
            [
              -64.341216,
              -33.10163
            ],
            [
              -64.340118,
              -33.100612
            ],
            [
              -64.33902,
              -33.099606
            ],
            [
              -64.338858,
              -33.099462
            ],
            [
              -64.339662,
              -33.098869
            ],
            [
              -64.34007,
              -33.098554
            ],
            [
              -64.341373,
              -33.097549
            ],
            [
              -64.343671,
              -33.095813
            ],
            [
              -64.346034,
              -33.094013
            ],
            [
              -64.34794,
              -33.092518
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 38,
      "properties": {
        "fid": 9,
        "nombre": "Alto Privado Norte",
        "id_oficial": 38,
        "codvec": 38,
        "area_m2": 391182.326137,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 701,
        "hogares": 222,
        "area_km2": 0.391,
        "center": [
          -33.094671,
          -64.353971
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
              -64.349004,
              -33.092527
            ],
            [
              -64.350716,
              -33.092504
            ],
            [
              -64.35122,
              -33.092497
            ],
            [
              -64.35346,
              -33.092467
            ],
            [
              -64.354351,
              -33.092455
            ],
            [
              -64.359299,
              -33.092539
            ],
            [
              -64.358738,
              -33.094342
            ],
            [
              -64.358516,
              -33.094899
            ],
            [
              -64.35784,
              -33.095925
            ],
            [
              -64.356363,
              -33.098397
            ],
            [
              -64.355385,
              -33.099681
            ],
            [
              -64.35347,
              -33.097775
            ],
            [
              -64.35348,
              -33.09672
            ],
            [
              -64.352319,
              -33.095633
            ],
            [
              -64.350374,
              -33.093855
            ],
            [
              -64.349004,
              -33.092527
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 41,
      "properties": {
        "fid": 10,
        "nombre": "Residencial Norte",
        "id_oficial": 41,
        "codvec": 41,
        "area_m2": 554266.584822,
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
              -64.327642,
              -33.097219
            ],
            [
              -64.326442,
              -33.098121
            ],
            [
              -64.324031,
              -33.099961
            ],
            [
              -64.322804,
              -33.100869
            ],
            [
              -64.321595,
              -33.101797
            ],
            [
              -64.320424,
              -33.102721
            ],
            [
              -64.318233,
              -33.100686
            ],
            [
              -64.318045,
              -33.100827
            ],
            [
              -64.31607,
              -33.098996
            ],
            [
              -64.315899,
              -33.098824
            ],
            [
              -64.323272,
              -33.093219
            ],
            [
              -64.323296,
              -33.0932
            ],
            [
              -64.323693,
              -33.093552
            ],
            [
              -64.325425,
              -33.095162
            ],
            [
              -64.325449,
              -33.095184
            ],
            [
              -64.326531,
              -33.096188
            ],
            [
              -64.327642,
              -33.097219
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 39,
      "properties": {
        "fid": 11,
        "nombre": "Jardín",
        "id_oficial": 39,
        "codvec": 39,
        "area_m2": 1526656.55682,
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
              -64.327642,
              -33.097219
            ],
            [
              -64.328732,
              -33.098231
            ],
            [
              -64.332015,
              -33.101256
            ],
            [
              -64.333861,
              -33.102959
            ],
            [
              -64.333921,
              -33.103015
            ],
            [
              -64.333532,
              -33.103315
            ],
            [
              -64.331407,
              -33.104946
            ],
            [
              -64.330308,
              -33.105791
            ],
            [
              -64.330293,
              -33.105803
            ],
            [
              -64.32939,
              -33.106497
            ],
            [
              -64.329075,
              -33.10674
            ],
            [
              -64.329047,
              -33.106761
            ],
            [
              -64.328486,
              -33.107192
            ],
            [
              -64.327884,
              -33.107654
            ],
            [
              -64.327882,
              -33.107655
            ],
            [
              -64.325514,
              -33.109476
            ],
            [
              -64.325489,
              -33.109495
            ],
            [
              -64.324901,
              -33.109942
            ],
            [
              -64.324436,
              -33.110554
            ],
            [
              -64.323993,
              -33.111142
            ],
            [
              -64.323382,
              -33.111586
            ],
            [
              -64.320536,
              -33.113721
            ],
            [
              -64.320489,
              -33.11368
            ],
            [
              -64.319873,
              -33.113136
            ],
            [
              -64.319031,
              -33.112349
            ],
            [
              -64.318174,
              -33.111549
            ],
            [
              -64.31638,
              -33.109927
            ],
            [
              -64.316134,
              -33.109695
            ],
            [
              -64.314723,
              -33.108358
            ],
            [
              -64.313987,
              -33.10768
            ],
            [
              -64.315712,
              -33.106298
            ],
            [
              -64.316232,
              -33.105914
            ],
            [
              -64.316792,
              -33.105493
            ],
            [
              -64.318615,
              -33.104107
            ],
            [
              -64.320424,
              -33.102721
            ],
            [
              -64.321595,
              -33.101797
            ],
            [
              -64.322804,
              -33.100869
            ],
            [
              -64.324031,
              -33.099961
            ],
            [
              -64.326442,
              -33.098121
            ],
            [
              -64.327642,
              -33.097219
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 12,
        "nombre": "S/D Nº 3 - Sector C Centro",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 143337.214409,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 935,
        "hogares": 310,
        "area_km2": 0.143,
        "center": [
          -33.105127,
          -64.333305
        ],
        "stats": {
          "demografia": {
            "Total Población": 935,
            "Total Población Femenina": 474,
            "Total Población Masculina": 461,
            "Total Hogares": 310,
            "Total Viviendas": 329,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 261,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 610,
            "Población de Adultos Mayores (65 años y más)": 64,
            "Pob >= 65": 64,
            "Pob < 15": 261,
            "Poblacion Femenina en %": 0.506951871657754,
            "Poblacion Masculina en %": 0.493048128342246,
            "Indice de Feminidad": 102.81995661605205,
            "Indice de Envejecimiento": 24.521072796934863
          },
          "habitacional": {
            "Total Hogares": 310,
            "Total Viviendas": 329,
            "Casa": 309,
            "Rancho": 3,
            "Casilla": 2,
            "Departamento": 13,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.22492401215806
          },
          "educacion": {
            "Total Población": 935,
            "Total Población que Asiste": 330,
            "Total Población que Nunca Asistió": 52,
            "Total Población que No Asiste pero Asistió": 553,
            "Total Hombres que Asisten": 155,
            "Total Mujeres que Asisten": 175,
            "Total Hombres que Nunca Asisteron": 28,
            "Total Mujeres que Nunca Asisteron": 24,
            "Total Hombres que No Asisten pero Asistieron": 278,
            "Total Mujeres que No Asisten pero Asistieron": 275,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 35,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 33,
            "Poblacion Total que Asiste a Primario": 101,
            "Poblacion Total que Asiste a Secundario": 102,
            "Poblacion Total que Asiste a Terciario No Universitario": 7,
            "Poblacion Total que Asiste a Universitario de Grado": 41,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 11,
            "Población con Bajo Nivel Educativo": 61,
            "Mujeres con Bajo Nivel Educativo": 28,
            "Hombres con Bajo Nivel Educativo": 33,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 542,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 279,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 263,
            "Poblacion con Secundario Completo o mas": 320,
            "Mujeres con Secundario Completo o mas": 172,
            "Hombres con Secundario Completo o mas": 148,
            "Poblacion con Superior Completo": 155,
            "Mujeres con Superior Completo": 91,
            "Hombres con Superior Completo": 64
          },
          "trabajo": {
            "Población Total en Edad Laboral": 662,
            "Población En Edad Laboral Ocupada": 449,
            "Población En Edad Laboral Desocupada": 32,
            "Población En Edad Laboral Inactiva": 181,
            "Hombres en Edad Laboral": 321,
            "Hombres en Edad Laboral Ocupados": 256,
            "Hombres en Edad Laboral Desocupados": 11,
            "Hombres en Edad Laboral Inactivos": 54,
            "Mujeres en Edad Laboral": 340,
            "Mujeres en Edad Laboral Ocupadas": 193,
            "Mujeres en Edad Laboral Desocupadas": 21,
            "Mujeres en Edad Laboral Inactivas": 126,
            "Total Ocupados en Servicio Domestico": 36,
            "Total Ocupados en Empleada(o) u obrera(o)": 195,
            "Total Ocupados en Cuenta Propia": 157,
            "Total Ocupados en Patrón(a) o empleador(a)": 27,
            "Total Ocupados en Trabajador(a) familiar": 18,
            "Total Ocupados en Ignorado": 16,
            "Total Mujeres Ocupadas en Servicio Domestico": 36,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 69,
            "Total Mujeres Ocupadas en Cuenta Propia": 65,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 7,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 8,
            "Total Mujeres Ocupadas en Ignorado": 8,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 126,
            "Total Hombres Ocupados en Cuenta Propia": 92,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 20,
            "Total Hombres Ocupados en Trabajador(a) familiar": 10,
            "Total Hombres Ocupados en Ignorado": 8,
            "Nini_Total": 12.781954887218044,
            "Nini_Femenino": 16.176470588235293,
            "Nini_Masculino": 9.230769230769232
          },
          "salud": {
            "Total Población": 935,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 623,
            "Total Poblacion con Programas o planes estatales de salud": 49,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 264,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 184,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 377,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 62,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 17,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 31,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 103,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 159,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 2
          },
          "vulnerabilidad": {
            "Total Hogares": 310,
            "NBI general": 17,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 5,
            "NBI Hacinamiento": 10,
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
              -64.333921,
              -33.103015
            ],
            [
              -64.334214,
              -33.10329
            ],
            [
              -64.335314,
              -33.1043
            ],
            [
              -64.336396,
              -33.105312
            ],
            [
              -64.334295,
              -33.106914
            ],
            [
              -64.333766,
              -33.106824
            ],
            [
              -64.333436,
              -33.106621
            ],
            [
              -64.332163,
              -33.107508
            ],
            [
              -64.330293,
              -33.105803
            ],
            [
              -64.330308,
              -33.105791
            ],
            [
              -64.331407,
              -33.104946
            ],
            [
              -64.333532,
              -33.103315
            ],
            [
              -64.333921,
              -33.103015
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 20,
      "properties": {
        "fid": 13,
        "nombre": "San Antonio de Padua",
        "id_oficial": 20,
        "codvec": 20,
        "area_m2": 483230.654514,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2492,
        "hogares": 954,
        "area_km2": 0.483,
        "center": [
          -33.110954,
          -64.356838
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
              -64.360187,
              -33.112403
            ],
            [
              -64.360197,
              -33.11243
            ],
            [
              -64.358915,
              -33.113529
            ],
            [
              -64.358034,
              -33.114338
            ],
            [
              -64.357728,
              -33.114615
            ],
            [
              -64.357138,
              -33.115246
            ],
            [
              -64.356339,
              -33.115545
            ],
            [
              -64.356101,
              -33.114822
            ],
            [
              -64.355362,
              -33.115059
            ],
            [
              -64.35535,
              -33.115095
            ],
            [
              -64.353372,
              -33.115319
            ],
            [
              -64.353844,
              -33.114083
            ],
            [
              -64.353921,
              -33.113894
            ],
            [
              -64.353849,
              -33.112326
            ],
            [
              -64.353812,
              -33.111406
            ],
            [
              -64.353769,
              -33.11138
            ],
            [
              -64.354248,
              -33.110896
            ],
            [
              -64.354512,
              -33.109358
            ],
            [
              -64.354868,
              -33.107927
            ],
            [
              -64.355266,
              -33.106447
            ],
            [
              -64.35581,
              -33.104681
            ],
            [
              -64.355896,
              -33.104339
            ],
            [
              -64.355962,
              -33.104067
            ],
            [
              -64.357314,
              -33.103925
            ],
            [
              -64.358403,
              -33.107094
            ],
            [
              -64.358841,
              -33.108361
            ],
            [
              -64.358844,
              -33.108368
            ],
            [
              -64.35905,
              -33.109011
            ],
            [
              -64.359253,
              -33.109645
            ],
            [
              -64.359492,
              -33.110361
            ],
            [
              -64.359676,
              -33.110919
            ],
            [
              -64.360112,
              -33.112187
            ],
            [
              -64.360187,
              -33.112403
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 33,
      "properties": {
        "fid": 14,
        "nombre": "La Agustina",
        "id_oficial": 33,
        "codvec": 33,
        "area_m2": 1345196.59248,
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
              -64.32939,
              -33.106497
            ],
            [
              -64.330231,
              -33.107246
            ],
            [
              -64.330716,
              -33.107676
            ],
            [
              -64.330797,
              -33.107747
            ],
            [
              -64.330477,
              -33.108002
            ],
            [
              -64.330591,
              -33.108101
            ],
            [
              -64.331895,
              -33.109277
            ],
            [
              -64.332748,
              -33.110076
            ],
            [
              -64.337778,
              -33.114704
            ],
            [
              -64.337775,
              -33.114707
            ],
            [
              -64.336574,
              -33.115618
            ],
            [
              -64.336572,
              -33.11562
            ],
            [
              -64.335368,
              -33.116545
            ],
            [
              -64.33419,
              -33.117453
            ],
            [
              -64.333776,
              -33.118397
            ],
            [
              -64.333292,
              -33.118759
            ],
            [
              -64.332071,
              -33.119678
            ],
            [
              -64.332072,
              -33.119708
            ],
            [
              -64.330883,
              -33.12061
            ],
            [
              -64.329411,
              -33.121717
            ],
            [
              -64.326151,
              -33.118688
            ],
            [
              -64.325447,
              -33.118033
            ],
            [
              -64.324406,
              -33.117179
            ],
            [
              -64.323302,
              -33.116274
            ],
            [
              -64.322255,
              -33.115283
            ],
            [
              -64.321133,
              -33.114249
            ],
            [
              -64.320536,
              -33.113721
            ],
            [
              -64.323382,
              -33.111586
            ],
            [
              -64.323993,
              -33.111142
            ],
            [
              -64.324436,
              -33.110554
            ],
            [
              -64.324901,
              -33.109942
            ],
            [
              -64.325489,
              -33.109495
            ],
            [
              -64.325514,
              -33.109476
            ],
            [
              -64.327882,
              -33.107655
            ],
            [
              -64.327884,
              -33.107654
            ],
            [
              -64.328486,
              -33.107192
            ],
            [
              -64.329047,
              -33.106761
            ],
            [
              -64.329075,
              -33.10674
            ],
            [
              -64.32939,
              -33.106497
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 12,
      "properties": {
        "fid": 15,
        "nombre": "Buena Vista",
        "id_oficial": 12,
        "codvec": 12,
        "area_m2": 627862.284857,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4230,
        "hogares": 2036,
        "area_km2": 0.628,
        "center": [
          -33.115778,
          -64.359008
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
              -64.360187,
              -33.112403
            ],
            [
              -64.360477,
              -33.112171
            ],
            [
              -64.36073,
              -33.111966
            ],
            [
              -64.361243,
              -33.111547
            ],
            [
              -64.361395,
              -33.111424
            ],
            [
              -64.361435,
              -33.111391
            ],
            [
              -64.361805,
              -33.112435
            ],
            [
              -64.362163,
              -33.113469
            ],
            [
              -64.362507,
              -33.114452
            ],
            [
              -64.362682,
              -33.114941
            ],
            [
              -64.362688,
              -33.114935
            ],
            [
              -64.362698,
              -33.114971
            ],
            [
              -64.36316,
              -33.116307
            ],
            [
              -64.363815,
              -33.118227
            ],
            [
              -64.363816,
              -33.118232
            ],
            [
              -64.362292,
              -33.118593
            ],
            [
              -64.360758,
              -33.118961
            ],
            [
              -64.359261,
              -33.119314
            ],
            [
              -64.357744,
              -33.119667
            ],
            [
              -64.357744,
              -33.119668
            ],
            [
              -64.357878,
              -33.120052
            ],
            [
              -64.35819,
              -33.120943
            ],
            [
              -64.356258,
              -33.121419
            ],
            [
              -64.354257,
              -33.1219
            ],
            [
              -64.353179,
              -33.118522
            ],
            [
              -64.352586,
              -33.11665
            ],
            [
              -64.352624,
              -33.116585
            ],
            [
              -64.353372,
              -33.115319
            ],
            [
              -64.35535,
              -33.115095
            ],
            [
              -64.355362,
              -33.115059
            ],
            [
              -64.356101,
              -33.114822
            ],
            [
              -64.356339,
              -33.115545
            ],
            [
              -64.357138,
              -33.115246
            ],
            [
              -64.357728,
              -33.114615
            ],
            [
              -64.358034,
              -33.114338
            ],
            [
              -64.358915,
              -33.113529
            ],
            [
              -64.360197,
              -33.11243
            ],
            [
              -64.360187,
              -33.112403
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 18,
      "properties": {
        "fid": 16,
        "nombre": "Lomitas de Oro",
        "id_oficial": 18,
        "codvec": 18,
        "area_m2": 449438.914762,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2550,
        "hogares": 1015,
        "area_km2": 0.449,
        "center": [
          -33.114705,
          -64.368253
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
              -64.362688,
              -33.114935
            ],
            [
              -64.363436,
              -33.11422
            ],
            [
              -64.364022,
              -33.114001
            ],
            [
              -64.365442,
              -33.113355
            ],
            [
              -64.366871,
              -33.112701
            ],
            [
              -64.36831,
              -33.112044
            ],
            [
              -64.36893,
              -33.111757
            ],
            [
              -64.369096,
              -33.112238
            ],
            [
              -64.369124,
              -33.112232
            ],
            [
              -64.36921,
              -33.11249
            ],
            [
              -64.369277,
              -33.112693
            ],
            [
              -64.369321,
              -33.112828
            ],
            [
              -64.369404,
              -33.113079
            ],
            [
              -64.369384,
              -33.113084
            ],
            [
              -64.369437,
              -33.113236
            ],
            [
              -64.369452,
              -33.113279
            ],
            [
              -64.369503,
              -33.113424
            ],
            [
              -64.369549,
              -33.113554
            ],
            [
              -64.369564,
              -33.113598
            ],
            [
              -64.369626,
              -33.113775
            ],
            [
              -64.369693,
              -33.113965
            ],
            [
              -64.369694,
              -33.11397
            ],
            [
              -64.369746,
              -33.114116
            ],
            [
              -64.36976,
              -33.114113
            ],
            [
              -64.369884,
              -33.114082
            ],
            [
              -64.370079,
              -33.114035
            ],
            [
              -64.370177,
              -33.114012
            ],
            [
              -64.370275,
              -33.113988
            ],
            [
              -64.370469,
              -33.113941
            ],
            [
              -64.370563,
              -33.113918
            ],
            [
              -64.371827,
              -33.117632
            ],
            [
              -64.371785,
              -33.117642
            ],
            [
              -64.37106,
              -33.117827
            ],
            [
              -64.370322,
              -33.118015
            ],
            [
              -64.369404,
              -33.118257
            ],
            [
              -64.368814,
              -33.118413
            ],
            [
              -64.367299,
              -33.118786
            ],
            [
              -64.365772,
              -33.11914
            ],
            [
              -64.364259,
              -33.119513
            ],
            [
              -64.363815,
              -33.118227
            ],
            [
              -64.36316,
              -33.116307
            ],
            [
              -64.362698,
              -33.114971
            ],
            [
              -64.362688,
              -33.114935
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 34,
      "properties": {
        "fid": 17,
        "nombre": "Paraíso",
        "id_oficial": 34,
        "codvec": 34,
        "area_m2": 67668.6591337,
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
              -64.320489,
              -33.11368
            ],
            [
              -64.320452,
              -33.118126
            ],
            [
              -64.318991,
              -33.116805
            ],
            [
              -64.319031,
              -33.112349
            ],
            [
              -64.319873,
              -33.113136
            ],
            [
              -64.320489,
              -33.11368
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 26,
      "properties": {
        "fid": 18,
        "nombre": "Nueva Argentina",
        "id_oficial": 26,
        "codvec": 26,
        "area_m2": 1054686.84169,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3696,
        "hogares": 1038,
        "area_km2": 1.055,
        "center": [
          -33.130503,
          -64.315278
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
              -64.318443,
              -33.12976
            ],
            [
              -64.319358,
              -33.132507
            ],
            [
              -64.319631,
              -33.133339
            ],
            [
              -64.318878,
              -33.133525
            ],
            [
              -64.319302,
              -33.134805
            ],
            [
              -64.320045,
              -33.134633
            ],
            [
              -64.320478,
              -33.135927
            ],
            [
              -64.321308,
              -33.138472
            ],
            [
              -64.321704,
              -33.139763
            ],
            [
              -64.320201,
              -33.140107
            ],
            [
              -64.318679,
              -33.140472
            ],
            [
              -64.314017,
              -33.141557
            ],
            [
              -64.311737,
              -33.142049
            ],
            [
              -64.311652,
              -33.129521
            ],
            [
              -64.31163,
              -33.126338
            ],
            [
              -64.31103,
              -33.123968
            ],
            [
              -64.311039,
              -33.123221
            ],
            [
              -64.31104,
              -33.123095
            ],
            [
              -64.311906,
              -33.124419
            ],
            [
              -64.312253,
              -33.124943
            ],
            [
              -64.312452,
              -33.125529
            ],
            [
              -64.312502,
              -33.126163
            ],
            [
              -64.312555,
              -33.126528
            ],
            [
              -64.312493,
              -33.126772
            ],
            [
              -64.312385,
              -33.126982
            ],
            [
              -64.312353,
              -33.12722
            ],
            [
              -64.312371,
              -33.12742
            ],
            [
              -64.312528,
              -33.12793
            ],
            [
              -64.312756,
              -33.128277
            ],
            [
              -64.313216,
              -33.128736
            ],
            [
              -64.313609,
              -33.128966
            ],
            [
              -64.314163,
              -33.129271
            ],
            [
              -64.315002,
              -33.129518
            ],
            [
              -64.315531,
              -33.129747
            ],
            [
              -64.315911,
              -33.129917
            ],
            [
              -64.316357,
              -33.129951
            ],
            [
              -64.316911,
              -33.129792
            ],
            [
              -64.317393,
              -33.129663
            ],
            [
              -64.317877,
              -33.129568
            ],
            [
              -64.318443,
              -33.12976
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 37,
      "properties": {
        "fid": 19,
        "nombre": "Las Delicias",
        "id_oficial": 37,
        "codvec": 37,
        "area_m2": 707362.689325,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3075,
        "hogares": 865,
        "area_km2": 0.707,
        "center": [
          -33.121372,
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
              -64.320536,
              -33.113721
            ],
            [
              -64.321133,
              -33.114249
            ],
            [
              -64.322255,
              -33.115283
            ],
            [
              -64.323302,
              -33.116274
            ],
            [
              -64.324406,
              -33.117179
            ],
            [
              -64.325447,
              -33.118033
            ],
            [
              -64.326151,
              -33.118688
            ],
            [
              -64.329411,
              -33.121717
            ],
            [
              -64.329882,
              -33.122153
            ],
            [
              -64.329937,
              -33.122216
            ],
            [
              -64.329443,
              -33.122598
            ],
            [
              -64.328346,
              -33.123589
            ],
            [
              -64.32774,
              -33.123032
            ],
            [
              -64.326545,
              -33.123948
            ],
            [
              -64.325323,
              -33.124882
            ],
            [
              -64.324108,
              -33.125806
            ],
            [
              -64.322892,
              -33.12669
            ],
            [
              -64.321717,
              -33.127623
            ],
            [
              -64.321292,
              -33.127231
            ],
            [
              -64.320974,
              -33.126937
            ],
            [
              -64.320609,
              -33.126604
            ],
            [
              -64.320313,
              -33.126826
            ],
            [
              -64.320325,
              -33.125217
            ],
            [
              -64.320331,
              -33.124255
            ],
            [
              -64.320406,
              -33.118152
            ],
            [
              -64.320452,
              -33.118126
            ],
            [
              -64.320489,
              -33.11368
            ],
            [
              -64.320536,
              -33.113721
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 21,
      "properties": {
        "fid": 20,
        "nombre": "Alberdi Norte",
        "id_oficial": 21,
        "codvec": 21,
        "area_m2": 846130.590425,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3835,
        "hogares": 1260,
        "area_km2": 0.846,
        "center": [
          -33.130024,
          -64.329523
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
              -64.320045,
              -33.134633
            ],
            [
              -64.319302,
              -33.134805
            ],
            [
              -64.318878,
              -33.133525
            ],
            [
              -64.319631,
              -33.133339
            ],
            [
              -64.319358,
              -33.132507
            ],
            [
              -64.318443,
              -33.12976
            ],
            [
              -64.320999,
              -33.130626
            ],
            [
              -64.321487,
              -33.131655
            ],
            [
              -64.322965,
              -33.131295
            ],
            [
              -64.323767,
              -33.130609
            ],
            [
              -64.32515,
              -33.129683
            ],
            [
              -64.326515,
              -33.128868
            ],
            [
              -64.327999,
              -33.127911
            ],
            [
              -64.330107,
              -33.125916
            ],
            [
              -64.330439,
              -33.125593
            ],
            [
              -64.331193,
              -33.124593
            ],
            [
              -64.331874,
              -33.124197
            ],
            [
              -64.331929,
              -33.124165
            ],
            [
              -64.33196,
              -33.124248
            ],
            [
              -64.333385,
              -33.125554
            ],
            [
              -64.333839,
              -33.125955
            ],
            [
              -64.334458,
              -33.1265
            ],
            [
              -64.334494,
              -33.126715
            ],
            [
              -64.33478,
              -33.126988
            ],
            [
              -64.335327,
              -33.127504
            ],
            [
              -64.336102,
              -33.128234
            ],
            [
              -64.336116,
              -33.128244
            ],
            [
              -64.336793,
              -33.128866
            ],
            [
              -64.336784,
              -33.128871
            ],
            [
              -64.336128,
              -33.129341
            ],
            [
              -64.336296,
              -33.129511
            ],
            [
              -64.336298,
              -33.129515
            ],
            [
              -64.336334,
              -33.129561
            ],
            [
              -64.336479,
              -33.129697
            ],
            [
              -64.337479,
              -33.130591
            ],
            [
              -64.337507,
              -33.130618
            ],
            [
              -64.336805,
              -33.13078
            ],
            [
              -64.335283,
              -33.131131
            ],
            [
              -64.333768,
              -33.131495
            ],
            [
              -64.33225,
              -33.131855
            ],
            [
              -64.330727,
              -33.132205
            ],
            [
              -64.330723,
              -33.132205
            ],
            [
              -64.329207,
              -33.13255
            ],
            [
              -64.329206,
              -33.13255
            ],
            [
              -64.328454,
              -33.132716
            ],
            [
              -64.327699,
              -33.132884
            ],
            [
              -64.326148,
              -33.13323
            ],
            [
              -64.323101,
              -33.133919
            ],
            [
              -64.321563,
              -33.134269
            ],
            [
              -64.320058,
              -33.13463
            ],
            [
              -64.320045,
              -33.134633
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 6,
      "properties": {
        "fid": 21,
        "nombre": "Güemes",
        "id_oficial": 6,
        "codvec": 6,
        "area_m2": 608070.258635,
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
              -64.320045,
              -33.134633
            ],
            [
              -64.320058,
              -33.13463
            ],
            [
              -64.321563,
              -33.134269
            ],
            [
              -64.323101,
              -33.133919
            ],
            [
              -64.326148,
              -33.13323
            ],
            [
              -64.327699,
              -33.132884
            ],
            [
              -64.328454,
              -33.132716
            ],
            [
              -64.329206,
              -33.13255
            ],
            [
              -64.329207,
              -33.13255
            ],
            [
              -64.330723,
              -33.132205
            ],
            [
              -64.331146,
              -33.133473
            ],
            [
              -64.331565,
              -33.134773
            ],
            [
              -64.331956,
              -33.136028
            ],
            [
              -64.332373,
              -33.137303
            ],
            [
              -64.327791,
              -33.13836
            ],
            [
              -64.326293,
              -33.138702
            ],
            [
              -64.324763,
              -33.139068
            ],
            [
              -64.323238,
              -33.139421
            ],
            [
              -64.321704,
              -33.139763
            ],
            [
              -64.321308,
              -33.138472
            ],
            [
              -64.320478,
              -33.135927
            ],
            [
              -64.320045,
              -33.134633
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 47,
      "properties": {
        "fid": 22,
        "nombre": "Cielos del Oeste",
        "id_oficial": 47,
        "codvec": 50,
        "area_m2": 1013247.53903,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 336,
        "hogares": 105,
        "area_km2": 1.013,
        "center": [
          -33.116607,
          -64.405731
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
              -64.403871,
              -33.10498
            ],
            [
              -64.403868,
              -33.104602
            ],
            [
              -64.408373,
              -33.104531
            ],
            [
              -64.408375,
              -33.106113
            ],
            [
              -64.409433,
              -33.106105
            ],
            [
              -64.409429,
              -33.105856
            ],
            [
              -64.412119,
              -33.105754
            ],
            [
              -64.412132,
              -33.106182
            ],
            [
              -64.413208,
              -33.106162
            ],
            [
              -64.413262,
              -33.107231
            ],
            [
              -64.414706,
              -33.107179
            ],
            [
              -64.41471,
              -33.107659
            ],
            [
              -64.41475,
              -33.112775
            ],
            [
              -64.407361,
              -33.112763
            ],
            [
              -64.407476,
              -33.122728
            ],
            [
              -64.405301,
              -33.1227
            ],
            [
              -64.405301,
              -33.122386
            ],
            [
              -64.405301,
              -33.12236
            ],
            [
              -64.405301,
              -33.12231
            ],
            [
              -64.405301,
              -33.122127
            ],
            [
              -64.405301,
              -33.12207
            ],
            [
              -64.405301,
              -33.122019
            ],
            [
              -64.405301,
              -33.121884
            ],
            [
              -64.405301,
              -33.12184
            ],
            [
              -64.405301,
              -33.121833
            ],
            [
              -64.405301,
              -33.121704
            ],
            [
              -64.405301,
              -33.121653
            ],
            [
              -64.405301,
              -33.121552
            ],
            [
              -64.405301,
              -33.121524
            ],
            [
              -64.405301,
              -33.121473
            ],
            [
              -64.405301,
              -33.121344
            ],
            [
              -64.405301,
              -33.121293
            ],
            [
              -64.405301,
              -33.121264
            ],
            [
              -64.405301,
              -33.121164
            ],
            [
              -64.405301,
              -33.121113
            ],
            [
              -64.405301,
              -33.120984
            ],
            [
              -64.405301,
              -33.120977
            ],
            [
              -64.405301,
              -33.120933
            ],
            [
              -64.405301,
              -33.120804
            ],
            [
              -64.405301,
              -33.120752
            ],
            [
              -64.405301,
              -33.120678
            ],
            [
              -64.405301,
              -33.120626
            ],
            [
              -64.405301,
              -33.120502
            ],
            [
              -64.405301,
              -33.120451
            ],
            [
              -64.405301,
              -33.120402
            ],
            [
              -64.405301,
              -33.120326
            ],
            [
              -64.405301,
              -33.120275
            ],
            [
              -64.405301,
              -33.12015
            ],
            [
              -64.405301,
              -33.120114
            ],
            [
              -64.405301,
              -33.1201
            ],
            [
              -64.405301,
              -33.119975
            ],
            [
              -64.405301,
              -33.119924
            ],
            [
              -64.405301,
              -33.119826
            ],
            [
              -64.405301,
              -33.119799
            ],
            [
              -64.405301,
              -33.119748
            ],
            [
              -64.405301,
              -33.119623
            ],
            [
              -64.405301,
              -33.119572
            ],
            [
              -64.405301,
              -33.119539
            ],
            [
              -64.405301,
              -33.119448
            ],
            [
              -64.405301,
              -33.119397
            ],
            [
              -64.405301,
              -33.119315
            ],
            [
              -64.405301,
              -33.119272
            ],
            [
              -64.405301,
              -33.119221
            ],
            [
              -64.405301,
              -33.119188
            ],
            [
              -64.405301,
              -33.119096
            ],
            [
              -64.405301,
              -33.119045
            ],
            [
              -64.405301,
              -33.118921
            ],
            [
              -64.405301,
              -33.11887
            ],
            [
              -64.405301,
              -33.11882
            ],
            [
              -64.405301,
              -33.118745
            ],
            [
              -64.405301,
              -33.118694
            ],
            [
              -64.405301,
              -33.118569
            ],
            [
              -64.405301,
              -33.118518
            ],
            [
              -64.405301,
              -33.118393
            ],
            [
              -64.405301,
              -33.118388
            ],
            [
              -64.405301,
              -33.118343
            ],
            [
              -64.405301,
              -33.118218
            ],
            [
              -64.405301,
              -33.118167
            ],
            [
              -64.405301,
              -33.118101
            ],
            [
              -64.405301,
              -33.118042
            ],
            [
              -64.405301,
              -33.117991
            ],
            [
              -64.405301,
              -33.117975
            ],
            [
              -64.405301,
              -33.117866
            ],
            [
              -64.405301,
              -33.117815
            ],
            [
              -64.405301,
              -33.117691
            ],
            [
              -64.405301,
              -33.117687
            ],
            [
              -64.405301,
              -33.11764
            ],
            [
              -64.405301,
              -33.117515
            ],
            [
              -64.405301,
              -33.117464
            ],
            [
              -64.405301,
              -33.1174
            ],
            [
              -64.405301,
              -33.117339
            ],
            [
              -64.405301,
              -33.117288
            ],
            [
              -64.405301,
              -33.117164
            ],
            [
              -64.405301,
              -33.117113
            ],
            [
              -64.405301,
              -33.116988
            ],
            [
              -64.405301,
              -33.116937
            ],
            [
              -64.405301,
              -33.116824
            ],
            [
              -64.405301,
              -33.116812
            ],
            [
              -64.405301,
              -33.116761
            ],
            [
              -64.405301,
              -33.116637
            ],
            [
              -64.405301,
              -33.1166
            ],
            [
              -64.405301,
              -33.116586
            ],
            [
              -64.405301,
              -33.11651
            ],
            [
              -64.405301,
              -33.116474
            ],
            [
              -64.405301,
              -33.116459
            ],
            [
              -64.405301,
              -33.116327
            ],
            [
              -64.405301,
              -33.116276
            ],
            [
              -64.405301,
              -33.116249
            ],
            [
              -64.405301,
              -33.116143
            ],
            [
              -64.405301,
              -33.116092
            ],
            [
              -64.405301,
              -33.115963
            ],
            [
              -64.405301,
              -33.115959
            ],
            [
              -64.405301,
              -33.115908
            ],
            [
              -64.405301,
              -33.115775
            ],
            [
              -64.405301,
              -33.115724
            ],
            [
              -64.405301,
              -33.115591
            ],
            [
              -64.405301,
              -33.11554
            ],
            [
              -64.405301,
              -33.115407
            ],
            [
              -64.405301,
              -33.115386
            ],
            [
              -64.405301,
              -33.115357
            ],
            [
              -64.405301,
              -33.115224
            ],
            [
              -64.405301,
              -33.115173
            ],
            [
              -64.405301,
              -33.115162
            ],
            [
              -64.405301,
              -33.11504
            ],
            [
              -64.405301,
              -33.115037
            ],
            [
              -64.405301,
              -33.114989
            ],
            [
              -64.405301,
              -33.114856
            ],
            [
              -64.405301,
              -33.114812
            ],
            [
              -64.405301,
              -33.114805
            ],
            [
              -64.405301,
              -33.114672
            ],
            [
              -64.405301,
              -33.114621
            ],
            [
              -64.405301,
              -33.114473
            ],
            [
              -64.405301,
              -33.114422
            ],
            [
              -64.405301,
              -33.114237
            ],
            [
              -64.405301,
              -33.114235
            ],
            [
              -64.405301,
              -33.114168
            ],
            [
              -64.405301,
              -33.11395
            ],
            [
              -64.405301,
              -33.113662
            ],
            [
              -64.405301,
              -33.113536
            ],
            [
              -64.405301,
              -33.112654
            ],
            [
              -64.405301,
              -33.112166
            ],
            [
              -64.405301,
              -33.111346
            ],
            [
              -64.402443,
              -33.111679
            ],
            [
              -64.403589,
              -33.109858
            ],
            [
              -64.403726,
              -33.109659
            ],
            [
              -64.404999,
              -33.107657
            ],
            [
              -64.405046,
              -33.107523
            ],
            [
              -64.403895,
              -33.107556
            ],
            [
              -64.403871,
              -33.10498
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 23,
        "nombre": "S/D Nº 4 - Sector B Banda Norte",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 2250687.23938,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 232,
        "hogares": 108,
        "area_km2": 2.251,
        "center": [
          -33.117037,
          -64.402174
        ],
        "stats": {
          "demografia": {
            "Total Población": 232,
            "Total Población Femenina": 122,
            "Total Población Masculina": 110,
            "Total Hogares": 108,
            "Total Viviendas": 130,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 36,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 142,
            "Población de Adultos Mayores (65 años y más)": 54,
            "Pob >= 65": 54,
            "Pob < 15": 36,
            "Poblacion Femenina en %": 0.5258620689655172,
            "Poblacion Masculina en %": 0.47413793103448276,
            "Indice de Feminidad": 110.9090909090909,
            "Indice de Envejecimiento": 150
          },
          "habitacional": {
            "Total Hogares": 108,
            "Total Viviendas": 130,
            "Casa": 77,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 52,
            "Pieza en inquilinato, hotel familiar o pensión": 1,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 83.07692307692308
          },
          "educacion": {
            "Total Población": 232,
            "Total Población que Asiste": 59,
            "Total Población que Nunca Asistió": 10,
            "Total Población que No Asiste pero Asistió": 163,
            "Total Hombres que Asisten": 33,
            "Total Mujeres que Asisten": 26,
            "Total Hombres que Nunca Asisteron": 4,
            "Total Mujeres que Nunca Asisteron": 6,
            "Total Hombres que No Asisten pero Asistieron": 72,
            "Total Mujeres que No Asisten pero Asistieron": 91,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 5,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 5,
            "Poblacion Total que Asiste a Primario": 15,
            "Poblacion Total que Asiste a Secundario": 13,
            "Poblacion Total que Asiste a Terciario No Universitario": 3,
            "Poblacion Total que Asiste a Universitario de Grado": 15,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 3,
            "Población con Bajo Nivel Educativo": 7,
            "Mujeres con Bajo Nivel Educativo": 4,
            "Hombres con Bajo Nivel Educativo": 3,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 174,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 97,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 77,
            "Poblacion con Secundario Completo o mas": 127,
            "Mujeres con Secundario Completo o mas": 69,
            "Hombres con Secundario Completo o mas": 58,
            "Poblacion con Superior Completo": 62,
            "Mujeres con Superior Completo": 35,
            "Hombres con Superior Completo": 27
          },
          "trabajo": {
            "Población Total en Edad Laboral": 193,
            "Población En Edad Laboral Ocupada": 122,
            "Población En Edad Laboral Desocupada": 8,
            "Población En Edad Laboral Inactiva": 63,
            "Hombres en Edad Laboral": 88,
            "Hombres en Edad Laboral Ocupados": 64,
            "Hombres en Edad Laboral Desocupados": 3,
            "Hombres en Edad Laboral Inactivos": 21,
            "Mujeres en Edad Laboral": 105,
            "Mujeres en Edad Laboral Ocupadas": 58,
            "Mujeres en Edad Laboral Desocupadas": 4,
            "Mujeres en Edad Laboral Inactivas": 43,
            "Total Ocupados en Servicio Domestico": 4,
            "Total Ocupados en Empleada(o) u obrera(o)": 58,
            "Total Ocupados en Cuenta Propia": 45,
            "Total Ocupados en Patrón(a) o empleador(a)": 9,
            "Total Ocupados en Trabajador(a) familiar": 4,
            "Total Ocupados en Ignorado": 2,
            "Total Mujeres Ocupadas en Servicio Domestico": 4,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 28,
            "Total Mujeres Ocupadas en Cuenta Propia": 21,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 2,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 2,
            "Total Mujeres Ocupadas en Ignorado": 1,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 30,
            "Total Hombres Ocupados en Cuenta Propia": 24,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 7,
            "Total Hombres Ocupados en Trabajador(a) familiar": 2,
            "Total Hombres Ocupados en Ignorado": 1,
            "Nini_Total": 4.545454545454546,
            "Nini_Femenino": 11.11111111111111,
            "Nini_Masculino": 0
          },
          "salud": {
            "Total Población": 232,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 194,
            "Total Poblacion con Programas o planes estatales de salud": 3,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 34,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 33,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 108,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 53,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 1,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 3,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 7,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 26,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 1
          },
          "vulnerabilidad": {
            "Total Hogares": 108,
            "NBI general": 2,
            "NBI Escolaridad": 0,
            "NBI Condiciones Sanitarias": 0,
            "NBI Hacinamiento": 0,
            "NBI Calidad de la vivienda": 1,
            "NBI Capacidad de subsistencia": 0
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.403871,
              -33.10498
            ],
            [
              -64.403895,
              -33.107556
            ],
            [
              -64.405046,
              -33.107523
            ],
            [
              -64.404999,
              -33.107657
            ],
            [
              -64.403726,
              -33.109659
            ],
            [
              -64.403589,
              -33.109858
            ],
            [
              -64.402443,
              -33.111679
            ],
            [
              -64.405301,
              -33.111346
            ],
            [
              -64.405301,
              -33.112166
            ],
            [
              -64.405301,
              -33.112654
            ],
            [
              -64.405301,
              -33.113536
            ],
            [
              -64.405301,
              -33.113662
            ],
            [
              -64.405301,
              -33.11395
            ],
            [
              -64.405301,
              -33.114168
            ],
            [
              -64.405301,
              -33.114235
            ],
            [
              -64.405301,
              -33.114237
            ],
            [
              -64.405301,
              -33.114422
            ],
            [
              -64.405301,
              -33.114473
            ],
            [
              -64.405301,
              -33.114621
            ],
            [
              -64.405301,
              -33.114672
            ],
            [
              -64.405301,
              -33.114805
            ],
            [
              -64.405301,
              -33.114812
            ],
            [
              -64.405301,
              -33.114856
            ],
            [
              -64.405301,
              -33.114989
            ],
            [
              -64.405301,
              -33.115037
            ],
            [
              -64.405301,
              -33.11504
            ],
            [
              -64.405301,
              -33.115162
            ],
            [
              -64.405301,
              -33.115173
            ],
            [
              -64.405301,
              -33.115224
            ],
            [
              -64.405301,
              -33.115357
            ],
            [
              -64.405301,
              -33.115386
            ],
            [
              -64.405301,
              -33.115407
            ],
            [
              -64.405301,
              -33.11554
            ],
            [
              -64.405301,
              -33.115591
            ],
            [
              -64.405301,
              -33.115724
            ],
            [
              -64.405301,
              -33.115775
            ],
            [
              -64.405301,
              -33.115908
            ],
            [
              -64.405301,
              -33.115959
            ],
            [
              -64.405301,
              -33.115963
            ],
            [
              -64.405301,
              -33.116092
            ],
            [
              -64.405301,
              -33.116143
            ],
            [
              -64.405301,
              -33.116249
            ],
            [
              -64.405301,
              -33.116276
            ],
            [
              -64.405301,
              -33.116327
            ],
            [
              -64.405301,
              -33.116459
            ],
            [
              -64.405301,
              -33.116474
            ],
            [
              -64.405301,
              -33.11651
            ],
            [
              -64.405301,
              -33.116586
            ],
            [
              -64.405301,
              -33.1166
            ],
            [
              -64.405301,
              -33.116637
            ],
            [
              -64.405301,
              -33.116761
            ],
            [
              -64.405301,
              -33.116812
            ],
            [
              -64.405301,
              -33.116824
            ],
            [
              -64.405301,
              -33.116937
            ],
            [
              -64.405301,
              -33.116988
            ],
            [
              -64.405301,
              -33.117113
            ],
            [
              -64.405301,
              -33.117164
            ],
            [
              -64.405301,
              -33.117288
            ],
            [
              -64.405301,
              -33.117339
            ],
            [
              -64.405301,
              -33.1174
            ],
            [
              -64.405301,
              -33.117464
            ],
            [
              -64.405301,
              -33.117515
            ],
            [
              -64.405301,
              -33.11764
            ],
            [
              -64.405301,
              -33.117687
            ],
            [
              -64.405301,
              -33.117691
            ],
            [
              -64.405301,
              -33.117815
            ],
            [
              -64.405301,
              -33.117866
            ],
            [
              -64.405301,
              -33.117975
            ],
            [
              -64.405301,
              -33.117991
            ],
            [
              -64.405301,
              -33.118042
            ],
            [
              -64.405301,
              -33.118101
            ],
            [
              -64.405301,
              -33.118167
            ],
            [
              -64.405301,
              -33.118218
            ],
            [
              -64.405301,
              -33.118343
            ],
            [
              -64.405301,
              -33.118388
            ],
            [
              -64.405301,
              -33.118393
            ],
            [
              -64.405301,
              -33.118518
            ],
            [
              -64.405301,
              -33.118569
            ],
            [
              -64.405301,
              -33.118694
            ],
            [
              -64.405301,
              -33.118745
            ],
            [
              -64.405301,
              -33.11882
            ],
            [
              -64.405301,
              -33.11887
            ],
            [
              -64.405301,
              -33.118921
            ],
            [
              -64.405301,
              -33.119045
            ],
            [
              -64.405301,
              -33.119096
            ],
            [
              -64.405301,
              -33.119188
            ],
            [
              -64.405301,
              -33.119221
            ],
            [
              -64.405301,
              -33.119272
            ],
            [
              -64.405301,
              -33.119315
            ],
            [
              -64.405301,
              -33.119397
            ],
            [
              -64.405301,
              -33.119448
            ],
            [
              -64.405301,
              -33.119539
            ],
            [
              -64.405301,
              -33.119572
            ],
            [
              -64.405301,
              -33.119623
            ],
            [
              -64.405301,
              -33.119748
            ],
            [
              -64.405301,
              -33.119799
            ],
            [
              -64.405301,
              -33.119826
            ],
            [
              -64.405301,
              -33.119924
            ],
            [
              -64.405301,
              -33.119975
            ],
            [
              -64.405301,
              -33.1201
            ],
            [
              -64.405301,
              -33.120114
            ],
            [
              -64.405301,
              -33.12015
            ],
            [
              -64.405301,
              -33.120275
            ],
            [
              -64.405301,
              -33.120326
            ],
            [
              -64.405301,
              -33.120402
            ],
            [
              -64.405301,
              -33.120451
            ],
            [
              -64.405301,
              -33.120502
            ],
            [
              -64.405301,
              -33.120626
            ],
            [
              -64.405301,
              -33.120678
            ],
            [
              -64.405301,
              -33.120752
            ],
            [
              -64.405301,
              -33.120804
            ],
            [
              -64.405301,
              -33.120933
            ],
            [
              -64.405301,
              -33.120977
            ],
            [
              -64.405301,
              -33.120984
            ],
            [
              -64.405301,
              -33.121113
            ],
            [
              -64.405301,
              -33.121164
            ],
            [
              -64.405301,
              -33.121264
            ],
            [
              -64.405301,
              -33.121293
            ],
            [
              -64.405301,
              -33.121344
            ],
            [
              -64.405301,
              -33.121473
            ],
            [
              -64.405301,
              -33.121524
            ],
            [
              -64.405301,
              -33.121552
            ],
            [
              -64.405301,
              -33.121653
            ],
            [
              -64.405301,
              -33.121704
            ],
            [
              -64.405301,
              -33.121833
            ],
            [
              -64.405301,
              -33.12184
            ],
            [
              -64.405301,
              -33.121884
            ],
            [
              -64.405301,
              -33.122019
            ],
            [
              -64.405301,
              -33.12207
            ],
            [
              -64.405301,
              -33.122127
            ],
            [
              -64.405301,
              -33.12231
            ],
            [
              -64.405301,
              -33.12236
            ],
            [
              -64.405301,
              -33.122386
            ],
            [
              -64.405301,
              -33.1227
            ],
            [
              -64.392765,
              -33.122535
            ],
            [
              -64.392164,
              -33.122527
            ],
            [
              -64.392164,
              -33.122117
            ],
            [
              -64.392164,
              -33.121747
            ],
            [
              -64.392164,
              -33.121509
            ],
            [
              -64.392164,
              -33.121284
            ],
            [
              -64.392164,
              -33.121059
            ],
            [
              -64.392164,
              -33.120833
            ],
            [
              -64.392164,
              -33.120608
            ],
            [
              -64.392164,
              -33.120382
            ],
            [
              -64.392164,
              -33.120157
            ],
            [
              -64.392164,
              -33.119941
            ],
            [
              -64.392164,
              -33.119733
            ],
            [
              -64.392164,
              -33.119529
            ],
            [
              -64.392164,
              -33.119526
            ],
            [
              -64.392164,
              -33.118778
            ],
            [
              -64.392164,
              -33.11864
            ],
            [
              -64.392164,
              -33.118427
            ],
            [
              -64.392207,
              -33.118411
            ],
            [
              -64.395085,
              -33.118122
            ],
            [
              -64.395604,
              -33.117784
            ],
            [
              -64.396025,
              -33.117455
            ],
            [
              -64.393334,
              -33.112768
            ],
            [
              -64.392712,
              -33.108018
            ],
            [
              -64.389765,
              -33.108097
            ],
            [
              -64.388451,
              -33.108118
            ],
            [
              -64.387657,
              -33.108133
            ],
            [
              -64.387016,
              -33.108134
            ],
            [
              -64.386741,
              -33.108149
            ],
            [
              -64.386486,
              -33.108179
            ],
            [
              -64.38633,
              -33.108212
            ],
            [
              -64.386079,
              -33.108288
            ],
            [
              -64.385943,
              -33.108342
            ],
            [
              -64.38598,
              -33.107839
            ],
            [
              -64.386003,
              -33.105598
            ],
            [
              -64.38606,
              -33.105595
            ],
            [
              -64.403871,
              -33.10498
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 15,
      "properties": {
        "fid": 24,
        "nombre": "Peirano",
        "id_oficial": 15,
        "codvec": 15,
        "area_m2": 864774.051397,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3634,
        "hogares": 1204,
        "area_km2": 0.865,
        "center": [
          -33.142083,
          -64.322597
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
              -64.321704,
              -33.139763
            ],
            [
              -64.323238,
              -33.139421
            ],
            [
              -64.324763,
              -33.139068
            ],
            [
              -64.326293,
              -33.138702
            ],
            [
              -64.327791,
              -33.13836
            ],
            [
              -64.332373,
              -33.137303
            ],
            [
              -64.332657,
              -33.138168
            ],
            [
              -64.333054,
              -33.139441
            ],
            [
              -64.331514,
              -33.139769
            ],
            [
              -64.329989,
              -33.140106
            ],
            [
              -64.328456,
              -33.140454
            ],
            [
              -64.329228,
              -33.142983
            ],
            [
              -64.32965,
              -33.144289
            ],
            [
              -64.328156,
              -33.144616
            ],
            [
              -64.326662,
              -33.14495
            ],
            [
              -64.325152,
              -33.14529
            ],
            [
              -64.323627,
              -33.14563
            ],
            [
              -64.322108,
              -33.145976
            ],
            [
              -64.320605,
              -33.14634
            ],
            [
              -64.320171,
              -33.145103
            ],
            [
              -64.319754,
              -33.143797
            ],
            [
              -64.319717,
              -33.14366
            ],
            [
              -64.319767,
              -33.143649
            ],
            [
              -64.319644,
              -33.143275
            ],
            [
              -64.319392,
              -33.142498
            ],
            [
              -64.319344,
              -33.142509
            ],
            [
              -64.317798,
              -33.142864
            ],
            [
              -64.31628,
              -33.143191
            ],
            [
              -64.314764,
              -33.143535
            ],
            [
              -64.311752,
              -33.144257
            ],
            [
              -64.311737,
              -33.142061
            ],
            [
              -64.311737,
              -33.142049
            ],
            [
              -64.314017,
              -33.141557
            ],
            [
              -64.318679,
              -33.140472
            ],
            [
              -64.320201,
              -33.140107
            ],
            [
              -64.321704,
              -33.139763
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 48,
      "properties": {
        "fid": 25,
        "nombre": "Barrios Unidos",
        "id_oficial": 48,
        "codvec": 48,
        "area_m2": 955763.232959,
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
              -64.320605,
              -33.14634
            ],
            [
              -64.322108,
              -33.145976
            ],
            [
              -64.323627,
              -33.14563
            ],
            [
              -64.325152,
              -33.14529
            ],
            [
              -64.326662,
              -33.14495
            ],
            [
              -64.328156,
              -33.144616
            ],
            [
              -64.32965,
              -33.144289
            ],
            [
              -64.330071,
              -33.145592
            ],
            [
              -64.331496,
              -33.150052
            ],
            [
              -64.331718,
              -33.150735
            ],
            [
              -64.332051,
              -33.151758
            ],
            [
              -64.332283,
              -33.152523
            ],
            [
              -64.332513,
              -33.153266
            ],
            [
              -64.333,
              -33.154811
            ],
            [
              -64.323275,
              -33.154777
            ],
            [
              -64.320991,
              -33.147632
            ],
            [
              -64.320605,
              -33.14634
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 26,
        "nombre": "S/D Nº 5 - Sector C Centro",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 336488.898132,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 736,
        "hogares": 240,
        "area_km2": 0.336,
        "center": [
          -33.151872,
          -64.336083
        ],
        "stats": {
          "demografia": {
            "Total Población": 736,
            "Total Población Femenina": 389,
            "Total Población Masculina": 347,
            "Total Hogares": 240,
            "Total Viviendas": 253,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 197,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 485,
            "Población de Adultos Mayores (65 años y más)": 54,
            "Pob >= 65": 54,
            "Pob < 15": 197,
            "Poblacion Femenina en %": 0.5285326086956522,
            "Poblacion Masculina en %": 0.47146739130434784,
            "Indice de Feminidad": 112.10374639769452,
            "Indice de Envejecimiento": 27.411167512690355
          },
          "habitacional": {
            "Total Hogares": 240,
            "Total Viviendas": 253,
            "Casa": 223,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 28,
            "Pieza en inquilinato, hotel familiar o pensión": 2,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 94.86166007905138
          },
          "educacion": {
            "Total Población": 736,
            "Total Población que Asiste": 247,
            "Total Población que Nunca Asistió": 48,
            "Total Población que No Asiste pero Asistió": 441,
            "Total Hombres que Asisten": 105,
            "Total Mujeres que Asisten": 142,
            "Total Hombres que Nunca Asisteron": 23,
            "Total Mujeres que Nunca Asisteron": 25,
            "Total Hombres que No Asisten pero Asistieron": 218,
            "Total Mujeres que No Asisten pero Asistieron": 223,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 16,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 28,
            "Poblacion Total que Asiste a Primario": 87,
            "Poblacion Total que Asiste a Secundario": 72,
            "Poblacion Total que Asiste a Terciario No Universitario": 10,
            "Poblacion Total que Asiste a Universitario de Grado": 28,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 6,
            "Población con Bajo Nivel Educativo": 51,
            "Mujeres con Bajo Nivel Educativo": 27,
            "Hombres con Bajo Nivel Educativo": 24,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 449,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 234,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 215,
            "Poblacion con Secundario Completo o mas": 236,
            "Mujeres con Secundario Completo o mas": 132,
            "Hombres con Secundario Completo o mas": 104,
            "Poblacion con Superior Completo": 94,
            "Mujeres con Superior Completo": 55,
            "Hombres con Superior Completo": 39
          },
          "trabajo": {
            "Población Total en Edad Laboral": 527,
            "Población En Edad Laboral Ocupada": 355,
            "Población En Edad Laboral Desocupada": 29,
            "Población En Edad Laboral Inactiva": 143,
            "Hombres en Edad Laboral": 249,
            "Hombres en Edad Laboral Ocupados": 196,
            "Hombres en Edad Laboral Desocupados": 5,
            "Hombres en Edad Laboral Inactivos": 48,
            "Mujeres en Edad Laboral": 277,
            "Mujeres en Edad Laboral Ocupadas": 159,
            "Mujeres en Edad Laboral Desocupadas": 23,
            "Mujeres en Edad Laboral Inactivas": 95,
            "Total Ocupados en Servicio Domestico": 32,
            "Total Ocupados en Empleada(o) u obrera(o)": 181,
            "Total Ocupados en Cuenta Propia": 103,
            "Total Ocupados en Patrón(a) o empleador(a)": 16,
            "Total Ocupados en Trabajador(a) familiar": 7,
            "Total Ocupados en Ignorado": 16,
            "Total Mujeres Ocupadas en Servicio Domestico": 32,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 68,
            "Total Mujeres Ocupadas en Cuenta Propia": 41,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 3,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 5,
            "Total Mujeres Ocupadas en Ignorado": 10,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 113,
            "Total Hombres Ocupados en Cuenta Propia": 62,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 13,
            "Total Hombres Ocupados en Trabajador(a) familiar": 2,
            "Total Hombres Ocupados en Ignorado": 6,
            "Nini_Total": 14.285714285714285,
            "Nini_Femenino": 18,
            "Nini_Masculino": 9.75609756097561
          },
          "salud": {
            "Total Población": 736,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 463,
            "Total Poblacion con Programas o planes estatales de salud": 36,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 236,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 132,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 283,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 49,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 11,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 25,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 82,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 149,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 5
          },
          "vulnerabilidad": {
            "Total Hogares": 240,
            "NBI general": 9,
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
              -64.333,
              -33.154811
            ],
            [
              -64.332513,
              -33.153266
            ],
            [
              -64.332283,
              -33.152523
            ],
            [
              -64.332051,
              -33.151758
            ],
            [
              -64.331718,
              -33.150735
            ],
            [
              -64.331496,
              -33.150052
            ],
            [
              -64.339701,
              -33.148197
            ],
            [
              -64.339548,
              -33.148614
            ],
            [
              -64.339387,
              -33.149053
            ],
            [
              -64.338693,
              -33.150703
            ],
            [
              -64.338628,
              -33.150834
            ],
            [
              -64.338553,
              -33.150984
            ],
            [
              -64.33799,
              -33.152046
            ],
            [
              -64.337973,
              -33.152076
            ],
            [
              -64.337699,
              -33.15257
            ],
            [
              -64.337639,
              -33.152673
            ],
            [
              -64.337011,
              -33.153394
            ],
            [
              -64.336913,
              -33.153522
            ],
            [
              -64.335857,
              -33.154821
            ],
            [
              -64.333,
              -33.154811
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 13,
      "properties": {
        "fid": 27,
        "nombre": "Banda Norte",
        "id_oficial": 13,
        "codvec": 13,
        "area_m2": 1259857.07892,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4346,
        "hogares": 1773,
        "area_km2": 1.26,
        "center": [
          -33.106614,
          -64.336874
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
              -64.338858,
              -33.099462
            ],
            [
              -64.33902,
              -33.099606
            ],
            [
              -64.340118,
              -33.100612
            ],
            [
              -64.341216,
              -33.10163
            ],
            [
              -64.344504,
              -33.10468
            ],
            [
              -64.346654,
              -33.106663
            ],
            [
              -64.344333,
              -33.108514
            ],
            [
              -64.344689,
              -33.108832
            ],
            [
              -64.343762,
              -33.110074
            ],
            [
              -64.342481,
              -33.110915
            ],
            [
              -64.342264,
              -33.110727
            ],
            [
              -64.341096,
              -33.111666
            ],
            [
              -64.340015,
              -33.112731
            ],
            [
              -64.33895,
              -33.113787
            ],
            [
              -64.33885,
              -33.113864
            ],
            [
              -64.337778,
              -33.114704
            ],
            [
              -64.332748,
              -33.110076
            ],
            [
              -64.331895,
              -33.109277
            ],
            [
              -64.330591,
              -33.108101
            ],
            [
              -64.330477,
              -33.108002
            ],
            [
              -64.330797,
              -33.107747
            ],
            [
              -64.330716,
              -33.107676
            ],
            [
              -64.330231,
              -33.107246
            ],
            [
              -64.32939,
              -33.106497
            ],
            [
              -64.330293,
              -33.105803
            ],
            [
              -64.332163,
              -33.107508
            ],
            [
              -64.333436,
              -33.106621
            ],
            [
              -64.333766,
              -33.106824
            ],
            [
              -64.334295,
              -33.106914
            ],
            [
              -64.336396,
              -33.105312
            ],
            [
              -64.335314,
              -33.1043
            ],
            [
              -64.334214,
              -33.10329
            ],
            [
              -64.333921,
              -33.103015
            ],
            [
              -64.333989,
              -33.102963
            ],
            [
              -64.337521,
              -33.100268
            ],
            [
              -64.338731,
              -33.099348
            ],
            [
              -64.338858,
              -33.099462
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 3,
      "properties": {
        "fid": 28,
        "nombre": "José de Calasanz",
        "id_oficial": 3,
        "codvec": 3,
        "area_m2": 928399.736486,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2762,
        "hogares": 1124,
        "area_km2": 0.928,
        "center": [
          -33.110367,
          -64.35132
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
              -64.353372,
              -33.115319
            ],
            [
              -64.352624,
              -33.116585
            ],
            [
              -64.351461,
              -33.116699
            ],
            [
              -64.351254,
              -33.116769
            ],
            [
              -64.349754,
              -33.117451
            ],
            [
              -64.348718,
              -33.117678
            ],
            [
              -64.347699,
              -33.117902
            ],
            [
              -64.347482,
              -33.117214
            ],
            [
              -64.347265,
              -33.116537
            ],
            [
              -64.346754,
              -33.114903
            ],
            [
              -64.34642,
              -33.113831
            ],
            [
              -64.34631,
              -33.113633
            ],
            [
              -64.346124,
              -33.113485
            ],
            [
              -64.346095,
              -33.113459
            ],
            [
              -64.345853,
              -33.113285
            ],
            [
              -64.345407,
              -33.112978
            ],
            [
              -64.345766,
              -33.112353
            ],
            [
              -64.3459,
              -33.11212
            ],
            [
              -64.347473,
              -33.109142
            ],
            [
              -64.34771,
              -33.108817
            ],
            [
              -64.348704,
              -33.107934
            ],
            [
              -64.348432,
              -33.107194
            ],
            [
              -64.350866,
              -33.105496
            ],
            [
              -64.351371,
              -33.105311
            ],
            [
              -64.352236,
              -33.104658
            ],
            [
              -64.353762,
              -33.103707
            ],
            [
              -64.354293,
              -33.103311
            ],
            [
              -64.355274,
              -33.102323
            ],
            [
              -64.356676,
              -33.101036
            ],
            [
              -64.356908,
              -33.10221
            ],
            [
              -64.35633,
              -33.103087
            ],
            [
              -64.355985,
              -33.103974
            ],
            [
              -64.355962,
              -33.104067
            ],
            [
              -64.355896,
              -33.104339
            ],
            [
              -64.35581,
              -33.104681
            ],
            [
              -64.355266,
              -33.106447
            ],
            [
              -64.354868,
              -33.107927
            ],
            [
              -64.354512,
              -33.109358
            ],
            [
              -64.354248,
              -33.110896
            ],
            [
              -64.353769,
              -33.11138
            ],
            [
              -64.353812,
              -33.111406
            ],
            [
              -64.353849,
              -33.112326
            ],
            [
              -64.353921,
              -33.113894
            ],
            [
              -64.353844,
              -33.114083
            ],
            [
              -64.353372,
              -33.115319
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 45,
      "properties": {
        "fid": 29,
        "nombre": "Santa Teodora",
        "id_oficial": 45,
        "codvec": 45,
        "area_m2": 331943.017674,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2153,
        "hogares": 1083,
        "area_km2": 0.332,
        "center": [
          -33.116971,
          -64.345228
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
              -64.347699,
              -33.117902
            ],
            [
              -64.347977,
              -33.11882
            ],
            [
              -64.348515,
              -33.120507
            ],
            [
              -64.347512,
              -33.120723
            ],
            [
              -64.346487,
              -33.12096
            ],
            [
              -64.34549,
              -33.121189
            ],
            [
              -64.34442,
              -33.121429
            ],
            [
              -64.343415,
              -33.121661
            ],
            [
              -64.343121,
              -33.120815
            ],
            [
              -64.342845,
              -33.119965
            ],
            [
              -64.342474,
              -33.118783
            ],
            [
              -64.34248,
              -33.118781
            ],
            [
              -64.342984,
              -33.118714
            ],
            [
              -64.342441,
              -33.117079
            ],
            [
              -64.342355,
              -33.116926
            ],
            [
              -64.343314,
              -33.116055
            ],
            [
              -64.344091,
              -33.115151
            ],
            [
              -64.344346,
              -33.114671
            ],
            [
              -64.344665,
              -33.114416
            ],
            [
              -64.344949,
              -33.114232
            ],
            [
              -64.344986,
              -33.113935
            ],
            [
              -64.345317,
              -33.113134
            ],
            [
              -64.345407,
              -33.112978
            ],
            [
              -64.345853,
              -33.113285
            ],
            [
              -64.346095,
              -33.113459
            ],
            [
              -64.346124,
              -33.113485
            ],
            [
              -64.34631,
              -33.113633
            ],
            [
              -64.34642,
              -33.113831
            ],
            [
              -64.346754,
              -33.114903
            ],
            [
              -64.347265,
              -33.116537
            ],
            [
              -64.347482,
              -33.117214
            ],
            [
              -64.347699,
              -33.117902
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 47,
      "properties": {
        "fid": 30,
        "nombre": "Villa Golf",
        "id_oficial": 47,
        "codvec": 47,
        "area_m2": 1124537.92899,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1083,
        "hogares": 390,
        "area_km2": 1.125,
        "center": [
          -33.116354,
          -64.389459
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
              -64.385861,
              -33.121431
            ],
            [
              -64.385861,
              -33.121429
            ],
            [
              -64.385842,
              -33.119842
            ],
            [
              -64.385877,
              -33.11844
            ],
            [
              -64.385895,
              -33.117029
            ],
            [
              -64.385895,
              -33.117026
            ],
            [
              -64.385898,
              -33.116897
            ],
            [
              -64.385934,
              -33.115657
            ],
            [
              -64.385933,
              -33.114288
            ],
            [
              -64.385913,
              -33.110162
            ],
            [
              -64.38591,
              -33.108793
            ],
            [
              -64.385931,
              -33.1085
            ],
            [
              -64.385943,
              -33.108342
            ],
            [
              -64.386079,
              -33.108288
            ],
            [
              -64.38633,
              -33.108212
            ],
            [
              -64.386486,
              -33.108179
            ],
            [
              -64.386741,
              -33.108149
            ],
            [
              -64.387016,
              -33.108134
            ],
            [
              -64.387657,
              -33.108133
            ],
            [
              -64.388451,
              -33.108118
            ],
            [
              -64.389765,
              -33.108097
            ],
            [
              -64.392712,
              -33.108018
            ],
            [
              -64.393334,
              -33.112768
            ],
            [
              -64.396025,
              -33.117455
            ],
            [
              -64.395604,
              -33.117784
            ],
            [
              -64.395085,
              -33.118122
            ],
            [
              -64.392207,
              -33.118411
            ],
            [
              -64.392164,
              -33.118427
            ],
            [
              -64.392164,
              -33.11864
            ],
            [
              -64.392164,
              -33.118778
            ],
            [
              -64.392164,
              -33.119526
            ],
            [
              -64.392164,
              -33.119529
            ],
            [
              -64.392164,
              -33.119733
            ],
            [
              -64.392164,
              -33.119941
            ],
            [
              -64.392164,
              -33.120157
            ],
            [
              -64.392164,
              -33.120382
            ],
            [
              -64.392164,
              -33.120608
            ],
            [
              -64.392164,
              -33.120833
            ],
            [
              -64.392164,
              -33.121059
            ],
            [
              -64.392164,
              -33.121284
            ],
            [
              -64.392164,
              -33.121509
            ],
            [
              -64.392164,
              -33.121747
            ],
            [
              -64.392164,
              -33.122117
            ],
            [
              -64.392164,
              -33.122527
            ],
            [
              -64.385876,
              -33.122443
            ],
            [
              -64.385873,
              -33.122244
            ],
            [
              -64.385861,
              -33.121431
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 28,
      "properties": {
        "fid": 31,
        "nombre": "San Pablo",
        "id_oficial": 28,
        "codvec": 28,
        "area_m2": 393203.288357,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 982,
        "hogares": 319,
        "area_km2": 0.393,
        "center": [
          -33.118038,
          -64.383913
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
              -64.385861,
              -33.121431
            ],
            [
              -64.384674,
              -33.121693
            ],
            [
              -64.383973,
              -33.121845
            ],
            [
              -64.383188,
              -33.122015
            ],
            [
              -64.38163,
              -33.122336
            ],
            [
              -64.379412,
              -33.115812
            ],
            [
              -64.3808,
              -33.115484
            ],
            [
              -64.380942,
              -33.115451
            ],
            [
              -64.381199,
              -33.115393
            ],
            [
              -64.381703,
              -33.115278
            ],
            [
              -64.381815,
              -33.115252
            ],
            [
              -64.38397,
              -33.114762
            ],
            [
              -64.385933,
              -33.114288
            ],
            [
              -64.385934,
              -33.115657
            ],
            [
              -64.385898,
              -33.116897
            ],
            [
              -64.385895,
              -33.117026
            ],
            [
              -64.385895,
              -33.117029
            ],
            [
              -64.385877,
              -33.11844
            ],
            [
              -64.385842,
              -33.119842
            ],
            [
              -64.385861,
              -33.121429
            ],
            [
              -64.385861,
              -33.121431
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 19,
      "properties": {
        "fid": 32,
        "nombre": "Santa Rosa",
        "id_oficial": 19,
        "codvec": 19,
        "area_m2": 792660.775951,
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
              -64.342355,
              -33.116926
            ],
            [
              -64.342441,
              -33.117079
            ],
            [
              -64.342984,
              -33.118714
            ],
            [
              -64.34248,
              -33.118781
            ],
            [
              -64.342474,
              -33.118783
            ],
            [
              -64.342845,
              -33.119965
            ],
            [
              -64.343121,
              -33.120815
            ],
            [
              -64.341108,
              -33.121269
            ],
            [
              -64.341399,
              -33.122111
            ],
            [
              -64.341724,
              -33.123061
            ],
            [
              -64.342651,
              -33.12581
            ],
            [
              -64.342945,
              -33.126638
            ],
            [
              -64.342937,
              -33.12664
            ],
            [
              -64.341923,
              -33.126871
            ],
            [
              -64.337173,
              -33.127987
            ],
            [
              -64.336216,
              -33.128201
            ],
            [
              -64.336116,
              -33.128244
            ],
            [
              -64.336102,
              -33.128234
            ],
            [
              -64.335327,
              -33.127504
            ],
            [
              -64.33478,
              -33.126988
            ],
            [
              -64.334494,
              -33.126715
            ],
            [
              -64.334458,
              -33.1265
            ],
            [
              -64.333839,
              -33.125955
            ],
            [
              -64.333385,
              -33.125554
            ],
            [
              -64.33196,
              -33.124248
            ],
            [
              -64.331929,
              -33.124165
            ],
            [
              -64.331998,
              -33.124124
            ],
            [
              -64.332584,
              -33.123485
            ],
            [
              -64.332879,
              -33.123766
            ],
            [
              -64.33652,
              -33.120936
            ],
            [
              -64.336551,
              -33.120924
            ],
            [
              -64.336502,
              -33.120746
            ],
            [
              -64.336836,
              -33.118779
            ],
            [
              -64.33955,
              -33.116778
            ],
            [
              -64.341143,
              -33.115879
            ],
            [
              -64.342304,
              -33.116974
            ],
            [
              -64.342355,
              -33.116926
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 98,
      "properties": {
        "fid": 33,
        "nombre": "Centro",
        "id_oficial": 98,
        "codvec": 98,
        "area_m2": 2621702.07126,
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
              -64.352624,
              -33.116585
            ],
            [
              -64.352586,
              -33.11665
            ],
            [
              -64.353179,
              -33.118522
            ],
            [
              -64.354257,
              -33.1219
            ],
            [
              -64.356258,
              -33.121419
            ],
            [
              -64.35819,
              -33.120943
            ],
            [
              -64.35819,
              -33.120944
            ],
            [
              -64.358434,
              -33.121576
            ],
            [
              -64.358607,
              -33.122021
            ],
            [
              -64.358912,
              -33.122751
            ],
            [
              -64.358912,
              -33.122752
            ],
            [
              -64.359292,
              -33.123679
            ],
            [
              -64.359507,
              -33.124205
            ],
            [
              -64.359513,
              -33.124221
            ],
            [
              -64.360001,
              -33.125423
            ],
            [
              -64.360002,
              -33.125426
            ],
            [
              -64.360365,
              -33.126282
            ],
            [
              -64.36038,
              -33.126316
            ],
            [
              -64.360381,
              -33.126319
            ],
            [
              -64.360764,
              -33.127217
            ],
            [
              -64.360766,
              -33.127221
            ],
            [
              -64.361408,
              -33.128823
            ],
            [
              -64.361409,
              -33.128825
            ],
            [
              -64.361802,
              -33.12981
            ],
            [
              -64.361963,
              -33.130211
            ],
            [
              -64.361969,
              -33.130226
            ],
            [
              -64.362383,
              -33.131203
            ],
            [
              -64.362896,
              -33.132459
            ],
            [
              -64.362897,
              -33.13246
            ],
            [
              -64.362974,
              -33.132643
            ],
            [
              -64.360629,
              -33.133184
            ],
            [
              -64.35911,
              -33.13354
            ],
            [
              -64.359041,
              -33.133557
            ],
            [
              -64.359034,
              -33.133558
            ],
            [
              -64.358595,
              -33.132175
            ],
            [
              -64.357587,
              -33.132435
            ],
            [
              -64.356626,
              -33.132682
            ],
            [
              -64.354627,
              -33.133189
            ],
            [
              -64.353644,
              -33.13344
            ],
            [
              -64.35265,
              -33.133699
            ],
            [
              -64.352602,
              -33.133713
            ],
            [
              -64.351597,
              -33.133965
            ],
            [
              -64.350572,
              -33.13423
            ],
            [
              -64.347654,
              -33.134988
            ],
            [
              -64.346602,
              -33.135259
            ],
            [
              -64.345922,
              -33.13544
            ],
            [
              -64.345068,
              -33.135656
            ],
            [
              -64.344434,
              -33.13581
            ],
            [
              -64.345368,
              -33.136664
            ],
            [
              -64.343717,
              -33.13704
            ],
            [
              -64.343311,
              -33.135743
            ],
            [
              -64.343062,
              -33.135196
            ],
            [
              -64.342619,
              -33.134394
            ],
            [
              -64.342025,
              -33.134858
            ],
            [
              -64.341083,
              -33.133955
            ],
            [
              -64.339888,
              -33.132826
            ],
            [
              -64.339169,
              -33.132158
            ],
            [
              -64.33872,
              -33.131743
            ],
            [
              -64.338704,
              -33.131728
            ],
            [
              -64.338168,
              -33.131233
            ],
            [
              -64.337507,
              -33.130618
            ],
            [
              -64.337479,
              -33.130591
            ],
            [
              -64.336479,
              -33.129697
            ],
            [
              -64.336334,
              -33.129561
            ],
            [
              -64.336298,
              -33.129515
            ],
            [
              -64.336296,
              -33.129511
            ],
            [
              -64.336128,
              -33.129341
            ],
            [
              -64.336784,
              -33.128871
            ],
            [
              -64.336793,
              -33.128866
            ],
            [
              -64.336116,
              -33.128244
            ],
            [
              -64.336216,
              -33.128201
            ],
            [
              -64.337173,
              -33.127987
            ],
            [
              -64.337528,
              -33.12831
            ],
            [
              -64.338041,
              -33.128786
            ],
            [
              -64.33851,
              -33.129217
            ],
            [
              -64.338779,
              -33.129465
            ],
            [
              -64.339465,
              -33.130102
            ],
            [
              -64.340363,
              -33.130941
            ],
            [
              -64.340849,
              -33.131391
            ],
            [
              -64.341219,
              -33.131736
            ],
            [
              -64.34129,
              -33.131801
            ],
            [
              -64.341782,
              -33.132256
            ],
            [
              -64.342192,
              -33.132635
            ],
            [
              -64.342245,
              -33.132686
            ],
            [
              -64.346736,
              -33.131704
            ],
            [
              -64.345775,
              -33.128775
            ],
            [
              -64.345377,
              -33.127576
            ],
            [
              -64.344919,
              -33.12619
            ],
            [
              -64.343863,
              -33.126429
            ],
            [
              -64.342945,
              -33.126638
            ],
            [
              -64.342651,
              -33.12581
            ],
            [
              -64.341724,
              -33.123061
            ],
            [
              -64.341399,
              -33.122111
            ],
            [
              -64.341108,
              -33.121269
            ],
            [
              -64.343121,
              -33.120815
            ],
            [
              -64.343415,
              -33.121661
            ],
            [
              -64.34442,
              -33.121429
            ],
            [
              -64.34549,
              -33.121189
            ],
            [
              -64.346487,
              -33.12096
            ],
            [
              -64.347512,
              -33.120723
            ],
            [
              -64.348515,
              -33.120507
            ],
            [
              -64.347977,
              -33.11882
            ],
            [
              -64.347699,
              -33.117902
            ],
            [
              -64.348718,
              -33.117678
            ],
            [
              -64.349754,
              -33.117451
            ],
            [
              -64.351254,
              -33.116769
            ],
            [
              -64.351461,
              -33.116699
            ],
            [
              -64.352624,
              -33.116585
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 10,
      "properties": {
        "fid": 34,
        "nombre": "Intendente Mójica",
        "id_oficial": 10,
        "codvec": 10,
        "area_m2": 952592.894397,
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
              -64.371827,
              -33.117632
            ],
            [
              -64.371847,
              -33.117627
            ],
            [
              -64.372271,
              -33.118949
            ],
            [
              -64.372689,
              -33.120262
            ],
            [
              -64.372319,
              -33.120336
            ],
            [
              -64.372748,
              -33.121617
            ],
            [
              -64.373128,
              -33.122718
            ],
            [
              -64.373564,
              -33.123976
            ],
            [
              -64.370626,
              -33.124471
            ],
            [
              -64.369249,
              -33.124702
            ],
            [
              -64.369281,
              -33.12479
            ],
            [
              -64.366958,
              -33.125174
            ],
            [
              -64.36616,
              -33.125316
            ],
            [
              -64.364706,
              -33.125564
            ],
            [
              -64.360381,
              -33.126319
            ],
            [
              -64.36038,
              -33.126316
            ],
            [
              -64.360365,
              -33.126282
            ],
            [
              -64.360002,
              -33.125426
            ],
            [
              -64.360001,
              -33.125423
            ],
            [
              -64.359513,
              -33.124221
            ],
            [
              -64.359507,
              -33.124205
            ],
            [
              -64.359292,
              -33.123679
            ],
            [
              -64.358912,
              -33.122752
            ],
            [
              -64.358912,
              -33.122751
            ],
            [
              -64.358607,
              -33.122021
            ],
            [
              -64.358434,
              -33.121576
            ],
            [
              -64.35819,
              -33.120944
            ],
            [
              -64.35819,
              -33.120943
            ],
            [
              -64.357878,
              -33.120052
            ],
            [
              -64.357744,
              -33.119668
            ],
            [
              -64.357744,
              -33.119667
            ],
            [
              -64.359261,
              -33.119314
            ],
            [
              -64.360758,
              -33.118961
            ],
            [
              -64.362292,
              -33.118593
            ],
            [
              -64.363816,
              -33.118232
            ],
            [
              -64.363815,
              -33.118227
            ],
            [
              -64.364259,
              -33.119513
            ],
            [
              -64.365772,
              -33.11914
            ],
            [
              -64.367299,
              -33.118786
            ],
            [
              -64.368814,
              -33.118413
            ],
            [
              -64.369404,
              -33.118257
            ],
            [
              -64.370322,
              -33.118015
            ],
            [
              -64.37106,
              -33.117827
            ],
            [
              -64.371785,
              -33.117642
            ],
            [
              -64.371827,
              -33.117632
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 35,
        "nombre": "S/D Nº 6 - Sector C Centro",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 6915860.84493,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1553,
        "hogares": 465,
        "area_km2": 6.916,
        "center": [
          -33.149089,
          -64.369263
        ],
        "stats": {
          "demografia": {
            "Total Población": 1553,
            "Total Población Femenina": 782,
            "Total Población Masculina": 771,
            "Total Hogares": 465,
            "Total Viviendas": 512,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 420,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 1046,
            "Población de Adultos Mayores (65 años y más)": 87,
            "Pob >= 65": 87,
            "Pob < 15": 420,
            "Poblacion Femenina en %": 0.5035415325177076,
            "Poblacion Masculina en %": 0.49645846748229233,
            "Indice de Feminidad": 101.42671854734111,
            "Indice de Envejecimiento": 20.714285714285715
          },
          "habitacional": {
            "Total Hogares": 465,
            "Total Viviendas": 512,
            "Casa": 510,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 2,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 90.8203125
          },
          "educacion": {
            "Total Población": 1553,
            "Total Población que Asiste": 663,
            "Total Población que Nunca Asistió": 30,
            "Total Población que No Asiste pero Asistió": 860,
            "Total Hombres que Asisten": 333,
            "Total Mujeres que Asisten": 330,
            "Total Hombres que Nunca Asisteron": 15,
            "Total Mujeres que Nunca Asisteron": 15,
            "Total Hombres que No Asisten pero Asistieron": 423,
            "Total Mujeres que No Asisten pero Asistieron": 437,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 43,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 42,
            "Poblacion Total que Asiste a Primario": 200,
            "Poblacion Total que Asiste a Secundario": 205,
            "Poblacion Total que Asiste a Terciario No Universitario": 12,
            "Poblacion Total que Asiste a Universitario de Grado": 139,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 22,
            "Población con Bajo Nivel Educativo": 6,
            "Mujeres con Bajo Nivel Educativo": 2,
            "Hombres con Bajo Nivel Educativo": 4,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 889,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 455,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 434,
            "Poblacion con Secundario Completo o mas": 837,
            "Mujeres con Secundario Completo o mas": 437,
            "Hombres con Secundario Completo o mas": 400,
            "Poblacion con Superior Completo": 596,
            "Mujeres con Superior Completo": 325,
            "Hombres con Superior Completo": 271
          },
          "trabajo": {
            "Población Total en Edad Laboral": 1109,
            "Población En Edad Laboral Ocupada": 799,
            "Población En Edad Laboral Desocupada": 13,
            "Población En Edad Laboral Inactiva": 297,
            "Hombres en Edad Laboral": 540,
            "Hombres en Edad Laboral Ocupados": 418,
            "Hombres en Edad Laboral Desocupados": 3,
            "Hombres en Edad Laboral Inactivos": 119,
            "Mujeres en Edad Laboral": 570,
            "Mujeres en Edad Laboral Ocupadas": 381,
            "Mujeres en Edad Laboral Desocupadas": 10,
            "Mujeres en Edad Laboral Inactivas": 179,
            "Total Ocupados en Servicio Domestico": 9,
            "Total Ocupados en Empleada(o) u obrera(o)": 196,
            "Total Ocupados en Cuenta Propia": 418,
            "Total Ocupados en Patrón(a) o empleador(a)": 138,
            "Total Ocupados en Trabajador(a) familiar": 22,
            "Total Ocupados en Ignorado": 16,
            "Total Mujeres Ocupadas en Servicio Domestico": 8,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 112,
            "Total Mujeres Ocupadas en Cuenta Propia": 213,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 33,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 7,
            "Total Mujeres Ocupadas en Ignorado": 8,
            "Total Hombres Ocupados en Servicio Domestico": 1,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 84,
            "Total Hombres Ocupados en Cuenta Propia": 205,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 105,
            "Total Hombres Ocupados en Trabajador(a) familiar": 15,
            "Total Hombres Ocupados en Ignorado": 8,
            "Nini_Total": 2.857142857142857,
            "Nini_Femenino": 3.968253968253968,
            "Nini_Masculino": 1.680672268907563
          },
          "salud": {
            "Total Población": 1553,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 1512,
            "Total Poblacion con Programas o planes estatales de salud": 12,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 29,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 499,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 928,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 85,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 3,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 7,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 2,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 8,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 21,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 0
          },
          "vulnerabilidad": {
            "Total Hogares": 465,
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
              -64.38163,
              -33.122336
            ],
            [
              -64.383188,
              -33.122015
            ],
            [
              -64.383973,
              -33.121845
            ],
            [
              -64.384674,
              -33.121693
            ],
            [
              -64.385861,
              -33.121431
            ],
            [
              -64.385873,
              -33.122244
            ],
            [
              -64.385876,
              -33.122443
            ],
            [
              -64.385881,
              -33.122819
            ],
            [
              -64.385883,
              -33.124006
            ],
            [
              -64.38589,
              -33.125308
            ],
            [
              -64.385894,
              -33.126759
            ],
            [
              -64.38591,
              -33.128482
            ],
            [
              -64.385918,
              -33.130346
            ],
            [
              -64.385913,
              -33.132195
            ],
            [
              -64.385931,
              -33.133596
            ],
            [
              -64.385917,
              -33.135743
            ],
            [
              -64.3859,
              -33.138002
            ],
            [
              -64.385896,
              -33.139925
            ],
            [
              -64.385898,
              -33.141953
            ],
            [
              -64.385904,
              -33.143985
            ],
            [
              -64.385894,
              -33.146058
            ],
            [
              -64.385886,
              -33.147213
            ],
            [
              -64.385895,
              -33.149431
            ],
            [
              -64.385875,
              -33.151451
            ],
            [
              -64.385853,
              -33.153651
            ],
            [
              -64.385849,
              -33.154523
            ],
            [
              -64.38591,
              -33.154653
            ],
            [
              -64.38591,
              -33.154671
            ],
            [
              -64.385913,
              -33.157038
            ],
            [
              -64.382382,
              -33.165305
            ],
            [
              -64.384279,
              -33.166743
            ],
            [
              -64.382098,
              -33.166756
            ],
            [
              -64.382087,
              -33.166664
            ],
            [
              -64.38164,
              -33.166665
            ],
            [
              -64.379981,
              -33.166656
            ],
            [
              -64.378395,
              -33.166642
            ],
            [
              -64.376827,
              -33.166624
            ],
            [
              -64.374509,
              -33.166605
            ],
            [
              -64.373056,
              -33.16659
            ],
            [
              -64.371532,
              -33.166575
            ],
            [
              -64.369781,
              -33.166564
            ],
            [
              -64.36859,
              -33.16656
            ],
            [
              -64.366644,
              -33.16653
            ],
            [
              -64.364789,
              -33.166515
            ],
            [
              -64.362867,
              -33.166475
            ],
            [
              -64.362526,
              -33.16646
            ],
            [
              -64.360996,
              -33.166435
            ],
            [
              -64.358936,
              -33.166415
            ],
            [
              -64.358312,
              -33.166378
            ],
            [
              -64.358176,
              -33.166402
            ],
            [
              -64.357776,
              -33.166455
            ],
            [
              -64.356355,
              -33.166464
            ],
            [
              -64.356329,
              -33.166471
            ],
            [
              -64.356311,
              -33.166476
            ],
            [
              -64.356293,
              -33.166481
            ],
            [
              -64.356276,
              -33.166486
            ],
            [
              -64.356259,
              -33.166492
            ],
            [
              -64.356241,
              -33.166498
            ],
            [
              -64.356224,
              -33.166504
            ],
            [
              -64.356207,
              -33.166511
            ],
            [
              -64.356191,
              -33.166517
            ],
            [
              -64.356174,
              -33.166524
            ],
            [
              -64.356157,
              -33.166531
            ],
            [
              -64.356141,
              -33.166539
            ],
            [
              -64.356125,
              -33.166546
            ],
            [
              -64.356109,
              -33.166554
            ],
            [
              -64.356105,
              -33.166556
            ],
            [
              -64.355597,
              -33.166546
            ],
            [
              -64.340727,
              -33.166005
            ],
            [
              -64.340665,
              -33.166006
            ],
            [
              -64.340654,
              -33.164447
            ],
            [
              -64.340646,
              -33.162323
            ],
            [
              -64.340642,
              -33.160211
            ],
            [
              -64.340636,
              -33.15887
            ],
            [
              -64.340635,
              -33.157788
            ],
            [
              -64.340633,
              -33.156791
            ],
            [
              -64.340613,
              -33.155366
            ],
            [
              -64.340616,
              -33.15509
            ],
            [
              -64.340885,
              -33.154459
            ],
            [
              -64.341866,
              -33.154729
            ],
            [
              -64.342842,
              -33.154731
            ],
            [
              -64.344417,
              -33.154735
            ],
            [
              -64.346082,
              -33.154739
            ],
            [
              -64.348086,
              -33.154744
            ],
            [
              -64.348296,
              -33.154575
            ],
            [
              -64.34827,
              -33.156568
            ],
            [
              -64.355705,
              -33.157424
            ],
            [
              -64.355702,
              -33.15721
            ],
            [
              -64.357389,
              -33.157398
            ],
            [
              -64.358509,
              -33.156619
            ],
            [
              -64.359044,
              -33.156
            ],
            [
              -64.359117,
              -33.155623
            ],
            [
              -64.359087,
              -33.154516
            ],
            [
              -64.358603,
              -33.152996
            ],
            [
              -64.358334,
              -33.152011
            ],
            [
              -64.358244,
              -33.151676
            ],
            [
              -64.357877,
              -33.150386
            ],
            [
              -64.357852,
              -33.15039
            ],
            [
              -64.357852,
              -33.150388
            ],
            [
              -64.356322,
              -33.145463
            ],
            [
              -64.357445,
              -33.146289
            ],
            [
              -64.357494,
              -33.146325
            ],
            [
              -64.357973,
              -33.146681
            ],
            [
              -64.358962,
              -33.147406
            ],
            [
              -64.359459,
              -33.147797
            ],
            [
              -64.360318,
              -33.148472
            ],
            [
              -64.361687,
              -33.149519
            ],
            [
              -64.361914,
              -33.149782
            ],
            [
              -64.363116,
              -33.150702
            ],
            [
              -64.368135,
              -33.154481
            ],
            [
              -64.370448,
              -33.154462
            ],
            [
              -64.374918,
              -33.154488
            ],
            [
              -64.382496,
              -33.154533
            ],
            [
              -64.383515,
              -33.153386
            ],
            [
              -64.383524,
              -33.148707
            ],
            [
              -64.383541,
              -33.146144
            ],
            [
              -64.383525,
              -33.14326
            ],
            [
              -64.383517,
              -33.143262
            ],
            [
              -64.38351,
              -33.141046
            ],
            [
              -64.38352,
              -33.140773
            ],
            [
              -64.38351,
              -33.140212
            ],
            [
              -64.383509,
              -33.13967
            ],
            [
              -64.383517,
              -33.139118
            ],
            [
              -64.383531,
              -33.138303
            ],
            [
              -64.383531,
              -33.136894
            ],
            [
              -64.383412,
              -33.136919
            ],
            [
              -64.381793,
              -33.137308
            ],
            [
              -64.380031,
              -33.137772
            ],
            [
              -64.378679,
              -33.138098
            ],
            [
              -64.377269,
              -33.134285
            ],
            [
              -64.377383,
              -33.134257
            ],
            [
              -64.380514,
              -33.133456
            ],
            [
              -64.382043,
              -33.133087
            ],
            [
              -64.383571,
              -33.132728
            ],
            [
              -64.383579,
              -33.127306
            ],
            [
              -64.383339,
              -33.12736
            ],
            [
              -64.381797,
              -33.127736
            ],
            [
              -64.380262,
              -33.128134
            ],
            [
              -64.378831,
              -33.128501
            ],
            [
              -64.378822,
              -33.128503
            ],
            [
              -64.378345,
              -33.127178
            ],
            [
              -64.377488,
              -33.124632
            ],
            [
              -64.377001,
              -33.12328
            ],
            [
              -64.378554,
              -33.122966
            ],
            [
              -64.379313,
              -33.122813
            ],
            [
              -64.38011,
              -33.122653
            ],
            [
              -64.381622,
              -33.122338
            ],
            [
              -64.38163,
              -33.122336
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 1,
      "properties": {
        "fid": 36,
        "nombre": "Roque Sáenz Peña",
        "id_oficial": 1,
        "codvec": 1,
        "area_m2": 1031177.57309,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 5519,
        "hogares": 2075,
        "area_km2": 1.031,
        "center": [
          -33.12803,
          -64.368706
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
              -64.373564,
              -33.123976
            ],
            [
              -64.375481,
              -33.123592
            ],
            [
              -64.377001,
              -33.12328
            ],
            [
              -64.377488,
              -33.124632
            ],
            [
              -64.378345,
              -33.127178
            ],
            [
              -64.378822,
              -33.128503
            ],
            [
              -64.377287,
              -33.128904
            ],
            [
              -64.375812,
              -33.129282
            ],
            [
              -64.37581,
              -33.129282
            ],
            [
              -64.372752,
              -33.130022
            ],
            [
              -64.371375,
              -33.130356
            ],
            [
              -64.371242,
              -33.130389
            ],
            [
              -64.37124,
              -33.130389
            ],
            [
              -64.368268,
              -33.131132
            ],
            [
              -64.366827,
              -33.131491
            ],
            [
              -64.365524,
              -33.131829
            ],
            [
              -64.362897,
              -33.13246
            ],
            [
              -64.362896,
              -33.132459
            ],
            [
              -64.362383,
              -33.131203
            ],
            [
              -64.361969,
              -33.130226
            ],
            [
              -64.361963,
              -33.130211
            ],
            [
              -64.361802,
              -33.12981
            ],
            [
              -64.361409,
              -33.128825
            ],
            [
              -64.361408,
              -33.128823
            ],
            [
              -64.360766,
              -33.127221
            ],
            [
              -64.360764,
              -33.127217
            ],
            [
              -64.360381,
              -33.126319
            ],
            [
              -64.364706,
              -33.125564
            ],
            [
              -64.36616,
              -33.125316
            ],
            [
              -64.366958,
              -33.125174
            ],
            [
              -64.369281,
              -33.12479
            ],
            [
              -64.369249,
              -33.124702
            ],
            [
              -64.370626,
              -33.124471
            ],
            [
              -64.373564,
              -33.123976
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 7,
      "properties": {
        "fid": 37,
        "nombre": "General Roca",
        "id_oficial": 7,
        "codvec": 7,
        "area_m2": 373490.758955,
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
              -64.342945,
              -33.126638
            ],
            [
              -64.343863,
              -33.126429
            ],
            [
              -64.344919,
              -33.12619
            ],
            [
              -64.345377,
              -33.127576
            ],
            [
              -64.345775,
              -33.128775
            ],
            [
              -64.346736,
              -33.131704
            ],
            [
              -64.342245,
              -33.132686
            ],
            [
              -64.342192,
              -33.132635
            ],
            [
              -64.341782,
              -33.132256
            ],
            [
              -64.34129,
              -33.131801
            ],
            [
              -64.341219,
              -33.131736
            ],
            [
              -64.340849,
              -33.131391
            ],
            [
              -64.340363,
              -33.130941
            ],
            [
              -64.339465,
              -33.130102
            ],
            [
              -64.338779,
              -33.129465
            ],
            [
              -64.33851,
              -33.129217
            ],
            [
              -64.338041,
              -33.128786
            ],
            [
              -64.337528,
              -33.12831
            ],
            [
              -64.337173,
              -33.127987
            ],
            [
              -64.341923,
              -33.126871
            ],
            [
              -64.342937,
              -33.12664
            ],
            [
              -64.342945,
              -33.126638
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 42,
      "properties": {
        "fid": 38,
        "nombre": "Tiro Federal",
        "id_oficial": 42,
        "codvec": 42,
        "area_m2": 1334393.69136,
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
              -64.378822,
              -33.128503
            ],
            [
              -64.378831,
              -33.128501
            ],
            [
              -64.380262,
              -33.128134
            ],
            [
              -64.381797,
              -33.127736
            ],
            [
              -64.383339,
              -33.12736
            ],
            [
              -64.383579,
              -33.127306
            ],
            [
              -64.383571,
              -33.132728
            ],
            [
              -64.382043,
              -33.133087
            ],
            [
              -64.380514,
              -33.133456
            ],
            [
              -64.377383,
              -33.134257
            ],
            [
              -64.377269,
              -33.134285
            ],
            [
              -64.37457,
              -33.134964
            ],
            [
              -64.373257,
              -33.135292
            ],
            [
              -64.372406,
              -33.135509
            ],
            [
              -64.368548,
              -33.136462
            ],
            [
              -64.364861,
              -33.137402
            ],
            [
              -64.364861,
              -33.137403
            ],
            [
              -64.364992,
              -33.137751
            ],
            [
              -64.364993,
              -33.137752
            ],
            [
              -64.36446,
              -33.137873
            ],
            [
              -64.363008,
              -33.138202
            ],
            [
              -64.360724,
              -33.13872
            ],
            [
              -64.360712,
              -33.138723
            ],
            [
              -64.359931,
              -33.136117
            ],
            [
              -64.359802,
              -33.135683
            ],
            [
              -64.35911,
              -33.13354
            ],
            [
              -64.360629,
              -33.133184
            ],
            [
              -64.362974,
              -33.132643
            ],
            [
              -64.362897,
              -33.13246
            ],
            [
              -64.365524,
              -33.131829
            ],
            [
              -64.366827,
              -33.131491
            ],
            [
              -64.368268,
              -33.131132
            ],
            [
              -64.37124,
              -33.130389
            ],
            [
              -64.371242,
              -33.130389
            ],
            [
              -64.371375,
              -33.130356
            ],
            [
              -64.372752,
              -33.130022
            ],
            [
              -64.37581,
              -33.129282
            ],
            [
              -64.375812,
              -33.129282
            ],
            [
              -64.377287,
              -33.128904
            ],
            [
              -64.378822,
              -33.128503
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 5,
      "properties": {
        "fid": 39,
        "nombre": "Pueblo Alberdi",
        "id_oficial": 5,
        "codvec": 5,
        "area_m2": 923664.174456,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 4705,
        "hogares": 1711,
        "area_km2": 0.924,
        "center": [
          -33.135712,
          -64.335471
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
              -64.330723,
              -33.132205
            ],
            [
              -64.330727,
              -33.132205
            ],
            [
              -64.33225,
              -33.131855
            ],
            [
              -64.333768,
              -33.131495
            ],
            [
              -64.335283,
              -33.131131
            ],
            [
              -64.336805,
              -33.13078
            ],
            [
              -64.337507,
              -33.130618
            ],
            [
              -64.338168,
              -33.131233
            ],
            [
              -64.338704,
              -33.131728
            ],
            [
              -64.33872,
              -33.131743
            ],
            [
              -64.339169,
              -33.132158
            ],
            [
              -64.339888,
              -33.132826
            ],
            [
              -64.341083,
              -33.133955
            ],
            [
              -64.342025,
              -33.134858
            ],
            [
              -64.341545,
              -33.135228
            ],
            [
              -64.340733,
              -33.135413
            ],
            [
              -64.340014,
              -33.135577
            ],
            [
              -64.33848,
              -33.135915
            ],
            [
              -64.338476,
              -33.135916
            ],
            [
              -64.338757,
              -33.136786
            ],
            [
              -64.339958,
              -33.140647
            ],
            [
              -64.338457,
              -33.140994
            ],
            [
              -64.336902,
              -33.141329
            ],
            [
              -64.333847,
              -33.142012
            ],
            [
              -64.332312,
              -33.142332
            ],
            [
              -64.329228,
              -33.142983
            ],
            [
              -64.328456,
              -33.140454
            ],
            [
              -64.329989,
              -33.140106
            ],
            [
              -64.331514,
              -33.139769
            ],
            [
              -64.333054,
              -33.139441
            ],
            [
              -64.332657,
              -33.138168
            ],
            [
              -64.332373,
              -33.137303
            ],
            [
              -64.331956,
              -33.136028
            ],
            [
              -64.331565,
              -33.134773
            ],
            [
              -64.331146,
              -33.133473
            ],
            [
              -64.330723,
              -33.132205
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 24,
      "properties": {
        "fid": 40,
        "nombre": "General Paz",
        "id_oficial": 24,
        "codvec": 24,
        "area_m2": 829877.166708,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3701,
        "hogares": 1606,
        "area_km2": 0.83,
        "center": [
          -33.137311,
          -64.35254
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
              -64.35911,
              -33.13354
            ],
            [
              -64.359802,
              -33.135683
            ],
            [
              -64.359931,
              -33.136117
            ],
            [
              -64.358402,
              -33.136465
            ],
            [
              -64.356857,
              -33.136816
            ],
            [
              -64.355341,
              -33.137163
            ],
            [
              -64.353823,
              -33.137512
            ],
            [
              -64.355813,
              -33.143959
            ],
            [
              -64.355794,
              -33.143964
            ],
            [
              -64.35443,
              -33.144263
            ],
            [
              -64.354222,
              -33.144113
            ],
            [
              -64.353937,
              -33.143906
            ],
            [
              -64.353012,
              -33.143217
            ],
            [
              -64.352093,
              -33.142527
            ],
            [
              -64.351686,
              -33.142133
            ],
            [
              -64.350268,
              -33.141075
            ],
            [
              -64.349638,
              -33.140624
            ],
            [
              -64.348878,
              -33.140008
            ],
            [
              -64.348964,
              -33.139991
            ],
            [
              -64.34771,
              -33.138895
            ],
            [
              -64.347766,
              -33.138881
            ],
            [
              -64.346513,
              -33.137776
            ],
            [
              -64.346595,
              -33.137762
            ],
            [
              -64.34537,
              -33.136666
            ],
            [
              -64.345368,
              -33.136664
            ],
            [
              -64.344434,
              -33.13581
            ],
            [
              -64.345068,
              -33.135656
            ],
            [
              -64.345922,
              -33.13544
            ],
            [
              -64.346602,
              -33.135259
            ],
            [
              -64.347654,
              -33.134988
            ],
            [
              -64.350572,
              -33.13423
            ],
            [
              -64.351597,
              -33.133965
            ],
            [
              -64.352602,
              -33.133713
            ],
            [
              -64.35265,
              -33.133699
            ],
            [
              -64.353644,
              -33.13344
            ],
            [
              -64.354627,
              -33.133189
            ],
            [
              -64.356626,
              -33.132682
            ],
            [
              -64.357587,
              -33.132435
            ],
            [
              -64.358595,
              -33.132175
            ],
            [
              -64.359034,
              -33.133558
            ],
            [
              -64.359041,
              -33.133557
            ],
            [
              -64.35911,
              -33.13354
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 32,
      "properties": {
        "fid": 41,
        "nombre": "Ex Cuarteles",
        "id_oficial": 32,
        "codvec": 32,
        "area_m2": 216314.414131,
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
              -64.342025,
              -33.134858
            ],
            [
              -64.342619,
              -33.134394
            ],
            [
              -64.343062,
              -33.135196
            ],
            [
              -64.343311,
              -33.135743
            ],
            [
              -64.343717,
              -33.13704
            ],
            [
              -64.343707,
              -33.13717
            ],
            [
              -64.343215,
              -33.138494
            ],
            [
              -64.3432,
              -33.138562
            ],
            [
              -64.342694,
              -33.139981
            ],
            [
              -64.342686,
              -33.140017
            ],
            [
              -64.341483,
              -33.140287
            ],
            [
              -64.339969,
              -33.140644
            ],
            [
              -64.339958,
              -33.140647
            ],
            [
              -64.338757,
              -33.136786
            ],
            [
              -64.338476,
              -33.135916
            ],
            [
              -64.33848,
              -33.135915
            ],
            [
              -64.340014,
              -33.135577
            ],
            [
              -64.340733,
              -33.135413
            ],
            [
              -64.341545,
              -33.135228
            ],
            [
              -64.342025,
              -33.134858
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 14,
      "properties": {
        "fid": 42,
        "nombre": "Parque Bimaco",
        "id_oficial": 14,
        "codvec": 14,
        "area_m2": 593897.88227,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 2757,
        "hogares": 1037,
        "area_km2": 0.594,
        "center": [
          -33.138962,
          -64.370442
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
              -64.377269,
              -33.134285
            ],
            [
              -64.378679,
              -33.138098
            ],
            [
              -64.378569,
              -33.138126
            ],
            [
              -64.3771,
              -33.138469
            ],
            [
              -64.374839,
              -33.138983
            ],
            [
              -64.373334,
              -33.139336
            ],
            [
              -64.372866,
              -33.139446
            ],
            [
              -64.371354,
              -33.139804
            ],
            [
              -64.36984,
              -33.140185
            ],
            [
              -64.370058,
              -33.140811
            ],
            [
              -64.370512,
              -33.142075
            ],
            [
              -64.369823,
              -33.142233
            ],
            [
              -64.368229,
              -33.142587
            ],
            [
              -64.366939,
              -33.142873
            ],
            [
              -64.366938,
              -33.142869
            ],
            [
              -64.366535,
              -33.141604
            ],
            [
              -64.366533,
              -33.141597
            ],
            [
              -64.366059,
              -33.140324
            ],
            [
              -64.366058,
              -33.140321
            ],
            [
              -64.36554,
              -33.139056
            ],
            [
              -64.364993,
              -33.137752
            ],
            [
              -64.364992,
              -33.137751
            ],
            [
              -64.364861,
              -33.137403
            ],
            [
              -64.364861,
              -33.137402
            ],
            [
              -64.368548,
              -33.136462
            ],
            [
              -64.372406,
              -33.135509
            ],
            [
              -64.373257,
              -33.135292
            ],
            [
              -64.37457,
              -33.134964
            ],
            [
              -64.377269,
              -33.134285
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 46,
      "properties": {
        "fid": 43,
        "nombre": "Juan Martín de Pueyrredón",
        "id_oficial": 46,
        "codvec": 46,
        "area_m2": 436281.779515,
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
              -64.359931,
              -33.136117
            ],
            [
              -64.360712,
              -33.138723
            ],
            [
              -64.361122,
              -33.140058
            ],
            [
              -64.361519,
              -33.141323
            ],
            [
              -64.361913,
              -33.142602
            ],
            [
              -64.361188,
              -33.142758
            ],
            [
              -64.355813,
              -33.143959
            ],
            [
              -64.353823,
              -33.137512
            ],
            [
              -64.355341,
              -33.137163
            ],
            [
              -64.356857,
              -33.136816
            ],
            [
              -64.358402,
              -33.136465
            ],
            [
              -64.359931,
              -33.136117
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 2,
      "properties": {
        "fid": 44,
        "nombre": "Fénix",
        "id_oficial": 2,
        "codvec": 2,
        "area_m2": 940969.669638,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 5105,
        "hogares": 1843,
        "area_km2": 0.941,
        "center": [
          -33.142687,
          -64.346382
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
              -64.345368,
              -33.136664
            ],
            [
              -64.34537,
              -33.136666
            ],
            [
              -64.346595,
              -33.137762
            ],
            [
              -64.346513,
              -33.137776
            ],
            [
              -64.347766,
              -33.138881
            ],
            [
              -64.34771,
              -33.138895
            ],
            [
              -64.348964,
              -33.139991
            ],
            [
              -64.348878,
              -33.140008
            ],
            [
              -64.349638,
              -33.140624
            ],
            [
              -64.350268,
              -33.141075
            ],
            [
              -64.351686,
              -33.142133
            ],
            [
              -64.352093,
              -33.142527
            ],
            [
              -64.353012,
              -33.143217
            ],
            [
              -64.353937,
              -33.143906
            ],
            [
              -64.354222,
              -33.144113
            ],
            [
              -64.35443,
              -33.144263
            ],
            [
              -64.355905,
              -33.145334
            ],
            [
              -64.354675,
              -33.145577
            ],
            [
              -64.353113,
              -33.145911
            ],
            [
              -64.347641,
              -33.147135
            ],
            [
              -64.347037,
              -33.147267
            ],
            [
              -64.347041,
              -33.147291
            ],
            [
              -64.345491,
              -33.147652
            ],
            [
              -64.344185,
              -33.147949
            ],
            [
              -64.344184,
              -33.147949
            ],
            [
              -64.343979,
              -33.147995
            ],
            [
              -64.343069,
              -33.148199
            ],
            [
              -64.342487,
              -33.14833
            ],
            [
              -64.342158,
              -33.147233
            ],
            [
              -64.341671,
              -33.145753
            ],
            [
              -64.341632,
              -33.145738
            ],
            [
              -64.340507,
              -33.145996
            ],
            [
              -64.341103,
              -33.144366
            ],
            [
              -64.341595,
              -33.143018
            ],
            [
              -64.341721,
              -33.142672
            ],
            [
              -64.342125,
              -33.141568
            ],
            [
              -64.34215,
              -33.141478
            ],
            [
              -64.342675,
              -33.140064
            ],
            [
              -64.342686,
              -33.140017
            ],
            [
              -64.342694,
              -33.139981
            ],
            [
              -64.3432,
              -33.138562
            ],
            [
              -64.343215,
              -33.138494
            ],
            [
              -64.343707,
              -33.13717
            ],
            [
              -64.343717,
              -33.13704
            ],
            [
              -64.345368,
              -33.136664
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 8,
      "properties": {
        "fid": 45,
        "nombre": "Residencial Castelli I",
        "id_oficial": 8,
        "codvec": 52,
        "area_m2": 579190.183459,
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
              -64.378679,
              -33.138098
            ],
            [
              -64.380031,
              -33.137772
            ],
            [
              -64.381793,
              -33.137308
            ],
            [
              -64.383412,
              -33.136919
            ],
            [
              -64.383531,
              -33.136894
            ],
            [
              -64.383531,
              -33.138303
            ],
            [
              -64.383517,
              -33.139118
            ],
            [
              -64.383509,
              -33.13967
            ],
            [
              -64.38351,
              -33.140212
            ],
            [
              -64.38352,
              -33.140773
            ],
            [
              -64.38351,
              -33.141046
            ],
            [
              -64.383517,
              -33.143262
            ],
            [
              -64.383411,
              -33.143287
            ],
            [
              -64.381985,
              -33.143631
            ],
            [
              -64.381826,
              -33.14367
            ],
            [
              -64.381805,
              -33.143675
            ],
            [
              -64.381805,
              -33.143673
            ],
            [
              -64.381772,
              -33.143576
            ],
            [
              -64.381641,
              -33.143606
            ],
            [
              -64.379136,
              -33.144194
            ],
            [
              -64.377318,
              -33.144618
            ],
            [
              -64.375627,
              -33.145012
            ],
            [
              -64.375626,
              -33.145012
            ],
            [
              -64.375185,
              -33.143721
            ],
            [
              -64.374752,
              -33.142454
            ],
            [
              -64.37432,
              -33.141189
            ],
            [
              -64.373877,
              -33.139891
            ],
            [
              -64.373105,
              -33.140086
            ],
            [
              -64.372866,
              -33.139446
            ],
            [
              -64.373334,
              -33.139336
            ],
            [
              -64.374839,
              -33.138983
            ],
            [
              -64.3771,
              -33.138469
            ],
            [
              -64.378569,
              -33.138126
            ],
            [
              -64.378679,
              -33.138098
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 22,
      "properties": {
        "fid": 46,
        "nombre": "Indio Felipe Rosas",
        "id_oficial": 22,
        "codvec": 22,
        "area_m2": 192937.295832,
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
              -64.360712,
              -33.138723
            ],
            [
              -64.360724,
              -33.13872
            ],
            [
              -64.363008,
              -33.138202
            ],
            [
              -64.36446,
              -33.137873
            ],
            [
              -64.364993,
              -33.137752
            ],
            [
              -64.36554,
              -33.139056
            ],
            [
              -64.366058,
              -33.140321
            ],
            [
              -64.366059,
              -33.140324
            ],
            [
              -64.366533,
              -33.141597
            ],
            [
              -64.366535,
              -33.141604
            ],
            [
              -64.361913,
              -33.142602
            ],
            [
              -64.361519,
              -33.141323
            ],
            [
              -64.361122,
              -33.140058
            ],
            [
              -64.360712,
              -33.138723
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 8,
      "properties": {
        "fid": 47,
        "nombre": "San Eduardo",
        "id_oficial": 8,
        "codvec": 8,
        "area_m2": 238758.47051,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1648,
        "hogares": 525,
        "area_km2": 0.239,
        "center": [
          -33.142216,
          -64.372521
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
              -64.372866,
              -33.139446
            ],
            [
              -64.373105,
              -33.140086
            ],
            [
              -64.373877,
              -33.139891
            ],
            [
              -64.37432,
              -33.141189
            ],
            [
              -64.374752,
              -33.142454
            ],
            [
              -64.375185,
              -33.143721
            ],
            [
              -64.375626,
              -33.145012
            ],
            [
              -64.374068,
              -33.145371
            ],
            [
              -64.372684,
              -33.145689
            ],
            [
              -64.371833,
              -33.145882
            ],
            [
              -64.371386,
              -33.144634
            ],
            [
              -64.370525,
              -33.142112
            ],
            [
              -64.370515,
              -33.142082
            ],
            [
              -64.370512,
              -33.142075
            ],
            [
              -64.370058,
              -33.140811
            ],
            [
              -64.36984,
              -33.140185
            ],
            [
              -64.371354,
              -33.139804
            ],
            [
              -64.372866,
              -33.139446
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 4,
      "properties": {
        "fid": 48,
        "nombre": "Leandro N. Alem",
        "id_oficial": 4,
        "codvec": 4,
        "area_m2": 842056.066266,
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
              -64.339958,
              -33.140647
            ],
            [
              -64.339969,
              -33.140644
            ],
            [
              -64.341483,
              -33.140287
            ],
            [
              -64.342686,
              -33.140017
            ],
            [
              -64.342675,
              -33.140064
            ],
            [
              -64.34215,
              -33.141478
            ],
            [
              -64.342125,
              -33.141568
            ],
            [
              -64.341721,
              -33.142672
            ],
            [
              -64.341595,
              -33.143018
            ],
            [
              -64.341103,
              -33.144366
            ],
            [
              -64.340507,
              -33.145996
            ],
            [
              -64.340193,
              -33.146855
            ],
            [
              -64.339701,
              -33.148197
            ],
            [
              -64.331496,
              -33.150052
            ],
            [
              -64.330071,
              -33.145592
            ],
            [
              -64.32965,
              -33.144289
            ],
            [
              -64.329228,
              -33.142983
            ],
            [
              -64.332312,
              -33.142332
            ],
            [
              -64.333847,
              -33.142012
            ],
            [
              -64.336902,
              -33.141329
            ],
            [
              -64.338457,
              -33.140994
            ],
            [
              -64.339958,
              -33.140647
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 16,
      "properties": {
        "fid": 49,
        "nombre": "Ingeniero Manuel Pizarro",
        "id_oficial": 16,
        "codvec": 16,
        "area_m2": 971415.86295,
        "zona": "Oeste",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 0.971,
        "center": [
          -33.147151,
          -64.363857
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.366535,
              -33.141604
            ],
            [
              -64.366938,
              -33.142869
            ],
            [
              -64.366939,
              -33.142873
            ],
            [
              -64.367332,
              -33.144168
            ],
            [
              -64.367333,
              -33.144173
            ],
            [
              -64.367735,
              -33.145453
            ],
            [
              -64.367739,
              -33.145466
            ],
            [
              -64.368131,
              -33.146759
            ],
            [
              -64.368131,
              -33.14676
            ],
            [
              -64.368519,
              -33.148039
            ],
            [
              -64.368851,
              -33.149156
            ],
            [
              -64.36909,
              -33.149974
            ],
            [
              -64.369273,
              -33.150621
            ],
            [
              -64.369274,
              -33.150623
            ],
            [
              -64.369651,
              -33.151896
            ],
            [
              -64.370048,
              -33.15319
            ],
            [
              -64.370247,
              -33.153815
            ],
            [
              -64.370448,
              -33.154462
            ],
            [
              -64.368135,
              -33.154481
            ],
            [
              -64.363116,
              -33.150702
            ],
            [
              -64.361914,
              -33.149782
            ],
            [
              -64.361687,
              -33.149519
            ],
            [
              -64.360318,
              -33.148472
            ],
            [
              -64.359459,
              -33.147797
            ],
            [
              -64.358962,
              -33.147406
            ],
            [
              -64.357973,
              -33.146681
            ],
            [
              -64.357494,
              -33.146325
            ],
            [
              -64.357445,
              -33.146289
            ],
            [
              -64.356322,
              -33.145463
            ],
            [
              -64.356097,
              -33.145297
            ],
            [
              -64.355905,
              -33.145334
            ],
            [
              -64.35443,
              -33.144263
            ],
            [
              -64.355794,
              -33.143964
            ],
            [
              -64.355813,
              -33.143959
            ],
            [
              -64.361188,
              -33.142758
            ],
            [
              -64.361913,
              -33.142602
            ],
            [
              -64.366535,
              -33.141604
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 25,
      "properties": {
        "fid": 50,
        "nombre": "Casanovas",
        "id_oficial": 25,
        "codvec": 25,
        "area_m2": 1356858.86674,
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
              -64.370512,
              -33.142075
            ],
            [
              -64.370515,
              -33.142082
            ],
            [
              -64.370525,
              -33.142112
            ],
            [
              -64.371386,
              -33.144634
            ],
            [
              -64.371833,
              -33.145882
            ],
            [
              -64.372684,
              -33.145689
            ],
            [
              -64.374068,
              -33.145371
            ],
            [
              -64.375626,
              -33.145012
            ],
            [
              -64.375627,
              -33.145012
            ],
            [
              -64.377318,
              -33.144618
            ],
            [
              -64.379136,
              -33.144194
            ],
            [
              -64.381641,
              -33.143606
            ],
            [
              -64.381772,
              -33.143576
            ],
            [
              -64.381805,
              -33.143673
            ],
            [
              -64.381805,
              -33.143675
            ],
            [
              -64.381826,
              -33.14367
            ],
            [
              -64.381985,
              -33.143631
            ],
            [
              -64.383411,
              -33.143287
            ],
            [
              -64.383517,
              -33.143262
            ],
            [
              -64.383525,
              -33.14326
            ],
            [
              -64.383541,
              -33.146144
            ],
            [
              -64.383524,
              -33.148707
            ],
            [
              -64.383515,
              -33.153386
            ],
            [
              -64.382496,
              -33.154533
            ],
            [
              -64.374918,
              -33.154488
            ],
            [
              -64.374916,
              -33.154437
            ],
            [
              -64.375175,
              -33.154131
            ],
            [
              -64.375191,
              -33.154098
            ],
            [
              -64.37502,
              -33.153493
            ],
            [
              -64.374618,
              -33.152214
            ],
            [
              -64.374225,
              -33.150916
            ],
            [
              -64.373825,
              -33.149628
            ],
            [
              -64.372344,
              -33.149957
            ],
            [
              -64.370821,
              -33.150287
            ],
            [
              -64.369273,
              -33.150621
            ],
            [
              -64.36909,
              -33.149974
            ],
            [
              -64.368851,
              -33.149156
            ],
            [
              -64.368519,
              -33.148039
            ],
            [
              -64.368131,
              -33.14676
            ],
            [
              -64.368131,
              -33.146759
            ],
            [
              -64.367739,
              -33.145466
            ],
            [
              -64.367735,
              -33.145453
            ],
            [
              -64.367333,
              -33.144173
            ],
            [
              -64.367332,
              -33.144168
            ],
            [
              -64.366939,
              -33.142873
            ],
            [
              -64.368229,
              -33.142587
            ],
            [
              -64.369823,
              -33.142233
            ],
            [
              -64.370512,
              -33.142075
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 23,
      "properties": {
        "fid": 51,
        "nombre": "Industrial",
        "id_oficial": 23,
        "codvec": 23,
        "area_m2": 524344.928681,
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
              -64.356322,
              -33.145463
            ],
            [
              -64.357852,
              -33.150388
            ],
            [
              -64.357852,
              -33.15039
            ],
            [
              -64.356239,
              -33.150716
            ],
            [
              -64.354729,
              -33.151062
            ],
            [
              -64.35142,
              -33.151782
            ],
            [
              -64.348638,
              -33.152397
            ],
            [
              -64.34821,
              -33.151133
            ],
            [
              -64.348209,
              -33.15113
            ],
            [
              -64.347807,
              -33.149869
            ],
            [
              -64.347805,
              -33.149865
            ],
            [
              -64.347422,
              -33.1485
            ],
            [
              -64.347421,
              -33.148497
            ],
            [
              -64.347041,
              -33.147291
            ],
            [
              -64.347037,
              -33.147267
            ],
            [
              -64.347641,
              -33.147135
            ],
            [
              -64.353113,
              -33.145911
            ],
            [
              -64.354675,
              -33.145577
            ],
            [
              -64.355905,
              -33.145334
            ],
            [
              -64.356097,
              -33.145297
            ],
            [
              -64.356322,
              -33.145463
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 36,
      "properties": {
        "fid": 52,
        "nombre": "Once de Noviembre",
        "id_oficial": 36,
        "codvec": 36,
        "area_m2": 475595.382168,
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
              -64.340507,
              -33.145996
            ],
            [
              -64.341632,
              -33.145738
            ],
            [
              -64.341671,
              -33.145753
            ],
            [
              -64.342158,
              -33.147233
            ],
            [
              -64.342487,
              -33.14833
            ],
            [
              -64.343069,
              -33.148199
            ],
            [
              -64.343979,
              -33.147995
            ],
            [
              -64.346082,
              -33.154739
            ],
            [
              -64.344417,
              -33.154735
            ],
            [
              -64.342842,
              -33.154731
            ],
            [
              -64.341866,
              -33.154729
            ],
            [
              -64.340885,
              -33.154459
            ],
            [
              -64.337011,
              -33.153394
            ],
            [
              -64.337639,
              -33.152673
            ],
            [
              -64.337699,
              -33.15257
            ],
            [
              -64.337973,
              -33.152076
            ],
            [
              -64.33799,
              -33.152046
            ],
            [
              -64.338553,
              -33.150984
            ],
            [
              -64.338628,
              -33.150834
            ],
            [
              -64.338693,
              -33.150703
            ],
            [
              -64.339387,
              -33.149053
            ],
            [
              -64.339548,
              -33.148614
            ],
            [
              -64.339701,
              -33.148197
            ],
            [
              -64.340193,
              -33.146855
            ],
            [
              -64.340507,
              -33.145996
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 29,
      "properties": {
        "fid": 53,
        "nombre": "Carlos A. Mayer",
        "id_oficial": 29,
        "codvec": 29,
        "area_m2": 237185.074729,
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
              -64.347041,
              -33.147291
            ],
            [
              -64.347421,
              -33.148497
            ],
            [
              -64.347422,
              -33.1485
            ],
            [
              -64.347805,
              -33.149865
            ],
            [
              -64.347807,
              -33.149869
            ],
            [
              -64.348209,
              -33.15113
            ],
            [
              -64.34821,
              -33.151133
            ],
            [
              -64.348638,
              -33.152397
            ],
            [
              -64.34864,
              -33.152402
            ],
            [
              -64.349269,
              -33.15447
            ],
            [
              -64.348421,
              -33.154474
            ],
            [
              -64.348296,
              -33.154575
            ],
            [
              -64.348086,
              -33.154744
            ],
            [
              -64.346082,
              -33.154739
            ],
            [
              -64.343979,
              -33.147995
            ],
            [
              -64.344184,
              -33.147949
            ],
            [
              -64.344185,
              -33.147949
            ],
            [
              -64.345491,
              -33.147652
            ],
            [
              -64.347041,
              -33.147291
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 25,
      "properties": {
        "fid": 54,
        "nombre": "Ciudad Nueva",
        "id_oficial": 25,
        "codvec": 49,
        "area_m2": 218216.743128,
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
              -64.369273,
              -33.150621
            ],
            [
              -64.370821,
              -33.150287
            ],
            [
              -64.372344,
              -33.149957
            ],
            [
              -64.373825,
              -33.149628
            ],
            [
              -64.374225,
              -33.150916
            ],
            [
              -64.374618,
              -33.152214
            ],
            [
              -64.37502,
              -33.153493
            ],
            [
              -64.375191,
              -33.154098
            ],
            [
              -64.375175,
              -33.154131
            ],
            [
              -64.374916,
              -33.154437
            ],
            [
              -64.374918,
              -33.154488
            ],
            [
              -64.370448,
              -33.154462
            ],
            [
              -64.370247,
              -33.153815
            ],
            [
              -64.370048,
              -33.15319
            ],
            [
              -64.369651,
              -33.151896
            ],
            [
              -64.369274,
              -33.150623
            ],
            [
              -64.369273,
              -33.150621
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 30,
      "properties": {
        "fid": 55,
        "nombre": "Las Ferias",
        "id_oficial": 30,
        "codvec": 30,
        "area_m2": 596961.445974,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1292,
        "hogares": 433,
        "area_km2": 0.597,
        "center": [
          -33.153686,
          -64.354874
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
              -64.357852,
              -33.15039
            ],
            [
              -64.357877,
              -33.150386
            ],
            [
              -64.358244,
              -33.151676
            ],
            [
              -64.358334,
              -33.152011
            ],
            [
              -64.358603,
              -33.152996
            ],
            [
              -64.359087,
              -33.154516
            ],
            [
              -64.359117,
              -33.155623
            ],
            [
              -64.359044,
              -33.156
            ],
            [
              -64.358509,
              -33.156619
            ],
            [
              -64.357389,
              -33.157398
            ],
            [
              -64.355702,
              -33.15721
            ],
            [
              -64.355705,
              -33.157424
            ],
            [
              -64.34827,
              -33.156568
            ],
            [
              -64.348296,
              -33.154575
            ],
            [
              -64.348421,
              -33.154474
            ],
            [
              -64.349269,
              -33.15447
            ],
            [
              -64.34864,
              -33.152402
            ],
            [
              -64.348638,
              -33.152397
            ],
            [
              -64.35142,
              -33.151782
            ],
            [
              -64.354729,
              -33.151062
            ],
            [
              -64.356239,
              -33.150716
            ],
            [
              -64.357852,
              -33.15039
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 47,
      "properties": {
        "fid": 56,
        "nombre": "Aero Village",
        "id_oficial": 47,
        "codvec": 51,
        "area_m2": 1270391.14982,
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
              -64.337011,
              -33.153394
            ],
            [
              -64.340885,
              -33.154459
            ],
            [
              -64.340616,
              -33.15509
            ],
            [
              -64.340613,
              -33.155366
            ],
            [
              -64.340633,
              -33.156791
            ],
            [
              -64.340635,
              -33.157788
            ],
            [
              -64.340636,
              -33.15887
            ],
            [
              -64.340642,
              -33.160211
            ],
            [
              -64.340646,
              -33.162323
            ],
            [
              -64.340654,
              -33.164447
            ],
            [
              -64.340665,
              -33.166006
            ],
            [
              -64.327779,
              -33.166144
            ],
            [
              -64.327702,
              -33.160977
            ],
            [
              -64.334484,
              -33.156311
            ],
            [
              -64.335857,
              -33.154821
            ],
            [
              -64.336913,
              -33.153522
            ],
            [
              -64.337011,
              -33.153394
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 100,
      "properties": {
        "fid": 57,
        "nombre": "Autódromo",
        "id_oficial": 100,
        "codvec": 54,
        "area_m2": 1657350.80966,
        "zona": "Oeste",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 1.657,
        "center": [
          -33.16842,
          -64.362828
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.356105,
              -33.166556
            ],
            [
              -64.356109,
              -33.166554
            ],
            [
              -64.356125,
              -33.166546
            ],
            [
              -64.356141,
              -33.166539
            ],
            [
              -64.356157,
              -33.166531
            ],
            [
              -64.356174,
              -33.166524
            ],
            [
              -64.356191,
              -33.166517
            ],
            [
              -64.356207,
              -33.166511
            ],
            [
              -64.356224,
              -33.166504
            ],
            [
              -64.356241,
              -33.166498
            ],
            [
              -64.356259,
              -33.166492
            ],
            [
              -64.356276,
              -33.166486
            ],
            [
              -64.356293,
              -33.166481
            ],
            [
              -64.356311,
              -33.166476
            ],
            [
              -64.356329,
              -33.166471
            ],
            [
              -64.356355,
              -33.166464
            ],
            [
              -64.357776,
              -33.166455
            ],
            [
              -64.358176,
              -33.166402
            ],
            [
              -64.358312,
              -33.166378
            ],
            [
              -64.358936,
              -33.166415
            ],
            [
              -64.360996,
              -33.166435
            ],
            [
              -64.362526,
              -33.16646
            ],
            [
              -64.362867,
              -33.166475
            ],
            [
              -64.364789,
              -33.166515
            ],
            [
              -64.366644,
              -33.16653
            ],
            [
              -64.36859,
              -33.16656
            ],
            [
              -64.369781,
              -33.166564
            ],
            [
              -64.371532,
              -33.166575
            ],
            [
              -64.373056,
              -33.16659
            ],
            [
              -64.374509,
              -33.166605
            ],
            [
              -64.376827,
              -33.166624
            ],
            [
              -64.378395,
              -33.166642
            ],
            [
              -64.379981,
              -33.166656
            ],
            [
              -64.38164,
              -33.166665
            ],
            [
              -64.382087,
              -33.166664
            ],
            [
              -64.382098,
              -33.166756
            ],
            [
              -64.382243,
              -33.167991
            ],
            [
              -64.382319,
              -33.168539
            ],
            [
              -64.382388,
              -33.169046
            ],
            [
              -64.382461,
              -33.169609
            ],
            [
              -64.382829,
              -33.172517
            ],
            [
              -64.380167,
              -33.172483
            ],
            [
              -64.378352,
              -33.172471
            ],
            [
              -64.378097,
              -33.172486
            ],
            [
              -64.377994,
              -33.172533
            ],
            [
              -64.377864,
              -33.17255
            ],
            [
              -64.3777,
              -33.172542
            ],
            [
              -64.377479,
              -33.172531
            ],
            [
              -64.376021,
              -33.172516
            ],
            [
              -64.375177,
              -33.17251
            ],
            [
              -64.375101,
              -33.172541
            ],
            [
              -64.373956,
              -33.172525
            ],
            [
              -64.372867,
              -33.172509
            ],
            [
              -64.372532,
              -33.172515
            ],
            [
              -64.372531,
              -33.172618
            ],
            [
              -64.370669,
              -33.172602
            ],
            [
              -64.370554,
              -33.172583
            ],
            [
              -64.369689,
              -33.172577
            ],
            [
              -64.368816,
              -33.17257
            ],
            [
              -64.367972,
              -33.172567
            ],
            [
              -64.367208,
              -33.172555
            ],
            [
              -64.366776,
              -33.172551
            ],
            [
              -64.365918,
              -33.172537
            ],
            [
              -64.365155,
              -33.172532
            ],
            [
              -64.364496,
              -33.172535
            ],
            [
              -64.363527,
              -33.172513
            ],
            [
              -64.36269,
              -33.172512
            ],
            [
              -64.362304,
              -33.172513
            ],
            [
              -64.361103,
              -33.172502
            ],
            [
              -64.358854,
              -33.172488
            ],
            [
              -64.35799,
              -33.172482
            ],
            [
              -64.356614,
              -33.172487
            ],
            [
              -64.355654,
              -33.172484
            ],
            [
              -64.355634,
              -33.170863
            ],
            [
              -64.355634,
              -33.169762
            ],
            [
              -64.355635,
              -33.16859
            ],
            [
              -64.355625,
              -33.167089
            ],
            [
              -64.35563,
              -33.167074
            ],
            [
              -64.355636,
              -33.167059
            ],
            [
              -64.355641,
              -33.167044
            ],
            [
              -64.355647,
              -33.16703
            ],
            [
              -64.355654,
              -33.167015
            ],
            [
              -64.35566,
              -33.167
            ],
            [
              -64.355667,
              -33.166986
            ],
            [
              -64.355674,
              -33.166971
            ],
            [
              -64.355682,
              -33.166957
            ],
            [
              -64.355689,
              -33.166943
            ],
            [
              -64.355698,
              -33.166929
            ],
            [
              -64.355706,
              -33.166915
            ],
            [
              -64.355715,
              -33.166901
            ],
            [
              -64.355724,
              -33.166887
            ],
            [
              -64.355733,
              -33.166873
            ],
            [
              -64.355742,
              -33.16686
            ],
            [
              -64.355752,
              -33.166847
            ],
            [
              -64.355762,
              -33.166833
            ],
            [
              -64.355772,
              -33.16682
            ],
            [
              -64.355783,
              -33.166808
            ],
            [
              -64.355794,
              -33.166795
            ],
            [
              -64.355805,
              -33.166782
            ],
            [
              -64.355816,
              -33.16677
            ],
            [
              -64.355828,
              -33.166758
            ],
            [
              -64.35584,
              -33.166746
            ],
            [
              -64.355852,
              -33.166734
            ],
            [
              -64.355865,
              -33.166722
            ],
            [
              -64.355877,
              -33.166711
            ],
            [
              -64.35589,
              -33.166699
            ],
            [
              -64.355903,
              -33.166688
            ],
            [
              -64.355916,
              -33.166677
            ],
            [
              -64.35593,
              -33.166667
            ],
            [
              -64.355944,
              -33.166656
            ],
            [
              -64.355958,
              -33.166646
            ],
            [
              -64.355972,
              -33.166636
            ],
            [
              -64.355986,
              -33.166626
            ],
            [
              -64.356001,
              -33.166616
            ],
            [
              -64.356016,
              -33.166607
            ],
            [
              -64.356031,
              -33.166597
            ],
            [
              -64.356046,
              -33.166588
            ],
            [
              -64.356061,
              -33.166579
            ],
            [
              -64.356077,
              -33.166571
            ],
            [
              -64.356093,
              -33.166562
            ],
            [
              -64.356105,
              -33.166556
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 27,
      "properties": {
        "fid": 58,
        "nombre": "Quintitas Golf",
        "id_oficial": 27,
        "codvec": 27,
        "area_m2": 864707.977828,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1789,
        "hogares": 578,
        "area_km2": 0.865,
        "center": [
          -33.109045,
          -64.381298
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
              -64.38606,
              -33.105595
            ],
            [
              -64.386003,
              -33.105598
            ],
            [
              -64.38598,
              -33.107839
            ],
            [
              -64.385943,
              -33.108342
            ],
            [
              -64.385931,
              -33.1085
            ],
            [
              -64.38591,
              -33.108793
            ],
            [
              -64.385913,
              -33.110162
            ],
            [
              -64.385933,
              -33.114288
            ],
            [
              -64.38397,
              -33.114762
            ],
            [
              -64.381815,
              -33.115252
            ],
            [
              -64.381703,
              -33.115278
            ],
            [
              -64.381199,
              -33.115393
            ],
            [
              -64.38103,
              -33.114884
            ],
            [
              -64.380933,
              -33.114638
            ],
            [
              -64.380834,
              -33.114337
            ],
            [
              -64.380631,
              -33.113711
            ],
            [
              -64.380439,
              -33.11315
            ],
            [
              -64.380157,
              -33.112312
            ],
            [
              -64.379982,
              -33.111793
            ],
            [
              -64.379747,
              -33.111087
            ],
            [
              -64.379621,
              -33.110713
            ],
            [
              -64.37937,
              -33.109973
            ],
            [
              -64.379247,
              -33.109601
            ],
            [
              -64.378986,
              -33.108839
            ],
            [
              -64.378665,
              -33.107876
            ],
            [
              -64.378393,
              -33.107063
            ],
            [
              -64.378318,
              -33.106833
            ],
            [
              -64.378173,
              -33.106381
            ],
            [
              -64.37788,
              -33.105512
            ],
            [
              -64.377696,
              -33.104968
            ],
            [
              -64.377511,
              -33.10443
            ],
            [
              -64.377467,
              -33.104303
            ],
            [
              -64.377341,
              -33.103937
            ],
            [
              -64.377328,
              -33.103901
            ],
            [
              -64.377972,
              -33.103738
            ],
            [
              -64.383115,
              -33.102516
            ],
            [
              -64.386065,
              -33.101824
            ],
            [
              -64.38606,
              -33.105595
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 101,
      "properties": {
        "fid": 59,
        "nombre": "Las Quintas (El Bañado)",
        "id_oficial": 101,
        "codvec": 55,
        "area_m2": 1125626.0108,
        "zona": "Banda Norte",
        "color": "#3b82f6",
        "poblacion": null,
        "hogares": null,
        "area_km2": 1.126,
        "center": [
          -33.094506,
          -64.371813
        ],
        "stats": null
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.361169,
              -33.092538
            ],
            [
              -64.361174,
              -33.092538
            ],
            [
              -64.374059,
              -33.092531
            ],
            [
              -64.374071,
              -33.091453
            ],
            [
              -64.375747,
              -33.091435
            ],
            [
              -64.375766,
              -33.089996
            ],
            [
              -64.374998,
              -33.089985
            ],
            [
              -64.374995,
              -33.089281
            ],
            [
              -64.375786,
              -33.089282
            ],
            [
              -64.375787,
              -33.088657
            ],
            [
              -64.375795,
              -33.087465
            ],
            [
              -64.375833,
              -33.086573
            ],
            [
              -64.376375,
              -33.086561
            ],
            [
              -64.376357,
              -33.084512
            ],
            [
              -64.379904,
              -33.084547
            ],
            [
              -64.379925,
              -33.085031
            ],
            [
              -64.381088,
              -33.085051
            ],
            [
              -64.381096,
              -33.085513
            ],
            [
              -64.382184,
              -33.085516
            ],
            [
              -64.382194,
              -33.085597
            ],
            [
              -64.382664,
              -33.08561
            ],
            [
              -64.382645,
              -33.085056
            ],
            [
              -64.383598,
              -33.085041
            ],
            [
              -64.383567,
              -33.084553
            ],
            [
              -64.383832,
              -33.084444
            ],
            [
              -64.384845,
              -33.083441
            ],
            [
              -64.38486,
              -33.084063
            ],
            [
              -64.384691,
              -33.084223
            ],
            [
              -64.38473,
              -33.087599
            ],
            [
              -64.381383,
              -33.087685
            ],
            [
              -64.381326,
              -33.087587
            ],
            [
              -64.381136,
              -33.087461
            ],
            [
              -64.380813,
              -33.087739
            ],
            [
              -64.380369,
              -33.0881
            ],
            [
              -64.379918,
              -33.088487
            ],
            [
              -64.379622,
              -33.088719
            ],
            [
              -64.379053,
              -33.089124
            ],
            [
              -64.378592,
              -33.089473
            ],
            [
              -64.378183,
              -33.089862
            ],
            [
              -64.377736,
              -33.090365
            ],
            [
              -64.377358,
              -33.09084
            ],
            [
              -64.377208,
              -33.091014
            ],
            [
              -64.376676,
              -33.091762
            ],
            [
              -64.376505,
              -33.09207
            ],
            [
              -64.376185,
              -33.09253
            ],
            [
              -64.376049,
              -33.09272
            ],
            [
              -64.375721,
              -33.093074
            ],
            [
              -64.37548,
              -33.093397
            ],
            [
              -64.375037,
              -33.094005
            ],
            [
              -64.374284,
              -33.095006
            ],
            [
              -64.374176,
              -33.095104
            ],
            [
              -64.374625,
              -33.096372
            ],
            [
              -64.375077,
              -33.09765
            ],
            [
              -64.37565,
              -33.099268
            ],
            [
              -64.375476,
              -33.099316
            ],
            [
              -64.375752,
              -33.100159
            ],
            [
              -64.375914,
              -33.100654
            ],
            [
              -64.375498,
              -33.101013
            ],
            [
              -64.375314,
              -33.100843
            ],
            [
              -64.375082,
              -33.100647
            ],
            [
              -64.374848,
              -33.100457
            ],
            [
              -64.374752,
              -33.100385
            ],
            [
              -64.374552,
              -33.100238
            ],
            [
              -64.374261,
              -33.100041
            ],
            [
              -64.37391,
              -33.099824
            ],
            [
              -64.3736,
              -33.099657
            ],
            [
              -64.373428,
              -33.099572
            ],
            [
              -64.373237,
              -33.09948
            ],
            [
              -64.373037,
              -33.099382
            ],
            [
              -64.37277,
              -33.099267
            ],
            [
              -64.372483,
              -33.099144
            ],
            [
              -64.372162,
              -33.099016
            ],
            [
              -64.371865,
              -33.09889
            ],
            [
              -64.371558,
              -33.09877
            ],
            [
              -64.371251,
              -33.098641
            ],
            [
              -64.370969,
              -33.098527
            ],
            [
              -64.370654,
              -33.098401
            ],
            [
              -64.370298,
              -33.098253
            ],
            [
              -64.369965,
              -33.098126
            ],
            [
              -64.369656,
              -33.097995
            ],
            [
              -64.369307,
              -33.097853
            ],
            [
              -64.368984,
              -33.09772
            ],
            [
              -64.368655,
              -33.097587
            ],
            [
              -64.368369,
              -33.097469
            ],
            [
              -64.368042,
              -33.097338
            ],
            [
              -64.367799,
              -33.097237
            ],
            [
              -64.367585,
              -33.097146
            ],
            [
              -64.36734,
              -33.097026
            ],
            [
              -64.367095,
              -33.096893
            ],
            [
              -64.366876,
              -33.09679
            ],
            [
              -64.366872,
              -33.096788
            ],
            [
              -64.366867,
              -33.096787
            ],
            [
              -64.366863,
              -33.096785
            ],
            [
              -64.366858,
              -33.096783
            ],
            [
              -64.366854,
              -33.096782
            ],
            [
              -64.366849,
              -33.09678
            ],
            [
              -64.366845,
              -33.096779
            ],
            [
              -64.36684,
              -33.096778
            ],
            [
              -64.366836,
              -33.096776
            ],
            [
              -64.366831,
              -33.096775
            ],
            [
              -64.366827,
              -33.096774
            ],
            [
              -64.366822,
              -33.096773
            ],
            [
              -64.366817,
              -33.096772
            ],
            [
              -64.366813,
              -33.096771
            ],
            [
              -64.366808,
              -33.09677
            ],
            [
              -64.366803,
              -33.09677
            ],
            [
              -64.366799,
              -33.096769
            ],
            [
              -64.366794,
              -33.096768
            ],
            [
              -64.366789,
              -33.096768
            ],
            [
              -64.366784,
              -33.096767
            ],
            [
              -64.36678,
              -33.096767
            ],
            [
              -64.366775,
              -33.096766
            ],
            [
              -64.36677,
              -33.096766
            ],
            [
              -64.366765,
              -33.096766
            ],
            [
              -64.36676,
              -33.096766
            ],
            [
              -64.366756,
              -33.096766
            ],
            [
              -64.366751,
              -33.096766
            ],
            [
              -64.366746,
              -33.096766
            ],
            [
              -64.366741,
              -33.096766
            ],
            [
              -64.366736,
              -33.096766
            ],
            [
              -64.366732,
              -33.096766
            ],
            [
              -64.366727,
              -33.096767
            ],
            [
              -64.366722,
              -33.096767
            ],
            [
              -64.366717,
              -33.096768
            ],
            [
              -64.366712,
              -33.096768
            ],
            [
              -64.366708,
              -33.096769
            ],
            [
              -64.366703,
              -33.096769
            ],
            [
              -64.366698,
              -33.09677
            ],
            [
              -64.366694,
              -33.096771
            ],
            [
              -64.366689,
              -33.096772
            ],
            [
              -64.366684,
              -33.096773
            ],
            [
              -64.36668,
              -33.096774
            ],
            [
              -64.366675,
              -33.096775
            ],
            [
              -64.36667,
              -33.096776
            ],
            [
              -64.366666,
              -33.096777
            ],
            [
              -64.366661,
              -33.096779
            ],
            [
              -64.366657,
              -33.09678
            ],
            [
              -64.366652,
              -33.096782
            ],
            [
              -64.366648,
              -33.096783
            ],
            [
              -64.366643,
              -33.096785
            ],
            [
              -64.366639,
              -33.096786
            ],
            [
              -64.366635,
              -33.096788
            ],
            [
              -64.36663,
              -33.09679
            ],
            [
              -64.366626,
              -33.096792
            ],
            [
              -64.366622,
              -33.096794
            ],
            [
              -64.366615,
              -33.096797
            ],
            [
              -64.36653,
              -33.096855
            ],
            [
              -64.366429,
              -33.096898
            ],
            [
              -64.360599,
              -33.094508
            ],
            [
              -64.36107,
              -33.092889
            ],
            [
              -64.361169,
              -33.092538
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 60,
        "nombre": "S/D Nº 7 - Sector A Alberdi",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 3569818.09179,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 517,
        "hogares": 151,
        "area_km2": 3.57,
        "center": [
          -33.115761,
          -64.333897
        ],
        "stats": {
          "demografia": {
            "Total Población": 517,
            "Total Población Femenina": 263,
            "Total Población Masculina": 254,
            "Total Hogares": 151,
            "Total Viviendas": 164,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 137,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 340,
            "Población de Adultos Mayores (65 años y más)": 40,
            "Pob >= 65": 40,
            "Pob < 15": 137,
            "Poblacion Femenina en %": 0.5087040618955513,
            "Poblacion Masculina en %": 0.4912959381044487,
            "Indice de Feminidad": 103.54330708661416,
            "Indice de Envejecimiento": 29.1970802919708
          },
          "habitacional": {
            "Total Hogares": 151,
            "Total Viviendas": 164,
            "Casa": 158,
            "Rancho": 0,
            "Casilla": 0,
            "Departamento": 6,
            "Pieza en inquilinato, hotel familiar o pensión": 0,
            "Local no construido para habitación ocupado": 0,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 0,
            "Hogares por vivienda": 92.07317073170732
          },
          "educacion": {
            "Total Población": 517,
            "Total Población que Asiste": 164,
            "Total Población que Nunca Asistió": 42,
            "Total Población que No Asiste pero Asistió": 311,
            "Total Hombres que Asisten": 79,
            "Total Mujeres que Asisten": 85,
            "Total Hombres que Nunca Asisteron": 24,
            "Total Mujeres que Nunca Asisteron": 18,
            "Total Hombres que No Asisten pero Asistieron": 151,
            "Total Mujeres que No Asisten pero Asistieron": 160,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 6,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 15,
            "Poblacion Total que Asiste a Primario": 62,
            "Poblacion Total que Asiste a Secundario": 63,
            "Poblacion Total que Asiste a Terciario No Universitario": 3,
            "Poblacion Total que Asiste a Universitario de Grado": 13,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 2,
            "Población con Bajo Nivel Educativo": 61,
            "Mujeres con Bajo Nivel Educativo": 32,
            "Hombres con Bajo Nivel Educativo": 29,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 302,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 153,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 149,
            "Poblacion con Secundario Completo o mas": 88,
            "Mujeres con Secundario Completo o mas": 51,
            "Hombres con Secundario Completo o mas": 37,
            "Poblacion con Superior Completo": 15,
            "Mujeres con Superior Completo": 9,
            "Hombres con Superior Completo": 6
          },
          "trabajo": {
            "Población Total en Edad Laboral": 371,
            "Población En Edad Laboral Ocupada": 234,
            "Población En Edad Laboral Desocupada": 16,
            "Población En Edad Laboral Inactiva": 121,
            "Hombres en Edad Laboral": 179,
            "Hombres en Edad Laboral Ocupados": 137,
            "Hombres en Edad Laboral Desocupados": 6,
            "Hombres en Edad Laboral Inactivos": 36,
            "Mujeres en Edad Laboral": 193,
            "Mujeres en Edad Laboral Ocupadas": 97,
            "Mujeres en Edad Laboral Desocupadas": 11,
            "Mujeres en Edad Laboral Inactivas": 85,
            "Total Ocupados en Servicio Domestico": 25,
            "Total Ocupados en Empleada(o) u obrera(o)": 124,
            "Total Ocupados en Cuenta Propia": 64,
            "Total Ocupados en Patrón(a) o empleador(a)": 6,
            "Total Ocupados en Trabajador(a) familiar": 5,
            "Total Ocupados en Ignorado": 10,
            "Total Mujeres Ocupadas en Servicio Domestico": 25,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 41,
            "Total Mujeres Ocupadas en Cuenta Propia": 24,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 2,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 2,
            "Total Mujeres Ocupadas en Ignorado": 3,
            "Total Hombres Ocupados en Servicio Domestico": 0,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 83,
            "Total Hombres Ocupados en Cuenta Propia": 40,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 4,
            "Total Hombres Ocupados en Trabajador(a) familiar": 3,
            "Total Hombres Ocupados en Ignorado": 7,
            "Nini_Total": 6.329113924050633,
            "Nini_Femenino": 9.090909090909092,
            "Nini_Masculino": 2.857142857142857
          },
          "salud": {
            "Total Población": 517,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 238,
            "Total Poblacion con Programas o planes estatales de salud": 41,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 238,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 69,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 130,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 39,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 13,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 28,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 0,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 79,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 158,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 1
          },
          "vulnerabilidad": {
            "Total Hogares": 151,
            "NBI general": 7,
            "NBI Escolaridad": 1,
            "NBI Condiciones Sanitarias": 1,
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
              -64.359299,
              -33.092539
            ],
            [
              -64.359598,
              -33.092539
            ],
            [
              -64.361169,
              -33.092538
            ],
            [
              -64.36107,
              -33.092889
            ],
            [
              -64.360599,
              -33.094508
            ],
            [
              -64.360404,
              -33.09518
            ],
            [
              -64.359934,
              -33.095259
            ],
            [
              -64.357811,
              -33.10042
            ],
            [
              -64.357293,
              -33.100469
            ],
            [
              -64.356676,
              -33.101036
            ],
            [
              -64.355274,
              -33.102323
            ],
            [
              -64.354293,
              -33.103311
            ],
            [
              -64.353762,
              -33.103707
            ],
            [
              -64.352236,
              -33.104658
            ],
            [
              -64.351371,
              -33.105311
            ],
            [
              -64.350866,
              -33.105496
            ],
            [
              -64.348432,
              -33.107194
            ],
            [
              -64.348704,
              -33.107934
            ],
            [
              -64.34771,
              -33.108817
            ],
            [
              -64.347473,
              -33.109142
            ],
            [
              -64.3459,
              -33.11212
            ],
            [
              -64.345766,
              -33.112353
            ],
            [
              -64.345407,
              -33.112978
            ],
            [
              -64.345317,
              -33.113134
            ],
            [
              -64.344986,
              -33.113935
            ],
            [
              -64.344949,
              -33.114232
            ],
            [
              -64.344665,
              -33.114416
            ],
            [
              -64.344346,
              -33.114671
            ],
            [
              -64.344091,
              -33.115151
            ],
            [
              -64.343314,
              -33.116055
            ],
            [
              -64.342355,
              -33.116926
            ],
            [
              -64.342304,
              -33.116974
            ],
            [
              -64.341143,
              -33.115879
            ],
            [
              -64.33955,
              -33.116778
            ],
            [
              -64.336836,
              -33.118779
            ],
            [
              -64.336502,
              -33.120746
            ],
            [
              -64.336551,
              -33.120924
            ],
            [
              -64.33652,
              -33.120936
            ],
            [
              -64.332879,
              -33.123766
            ],
            [
              -64.332584,
              -33.123485
            ],
            [
              -64.331998,
              -33.124124
            ],
            [
              -64.331929,
              -33.124165
            ],
            [
              -64.331874,
              -33.124197
            ],
            [
              -64.331193,
              -33.124593
            ],
            [
              -64.330439,
              -33.125593
            ],
            [
              -64.330107,
              -33.125916
            ],
            [
              -64.327999,
              -33.127911
            ],
            [
              -64.326515,
              -33.128868
            ],
            [
              -64.32515,
              -33.129683
            ],
            [
              -64.323767,
              -33.130609
            ],
            [
              -64.322965,
              -33.131295
            ],
            [
              -64.321487,
              -33.131655
            ],
            [
              -64.320999,
              -33.130626
            ],
            [
              -64.318443,
              -33.12976
            ],
            [
              -64.317877,
              -33.129568
            ],
            [
              -64.317393,
              -33.129663
            ],
            [
              -64.316911,
              -33.129792
            ],
            [
              -64.316357,
              -33.129951
            ],
            [
              -64.315911,
              -33.129917
            ],
            [
              -64.315531,
              -33.129747
            ],
            [
              -64.315002,
              -33.129518
            ],
            [
              -64.314163,
              -33.129271
            ],
            [
              -64.313609,
              -33.128966
            ],
            [
              -64.313216,
              -33.128736
            ],
            [
              -64.312756,
              -33.128277
            ],
            [
              -64.312528,
              -33.12793
            ],
            [
              -64.312371,
              -33.12742
            ],
            [
              -64.312353,
              -33.12722
            ],
            [
              -64.312385,
              -33.126982
            ],
            [
              -64.312493,
              -33.126772
            ],
            [
              -64.312555,
              -33.126528
            ],
            [
              -64.312502,
              -33.126163
            ],
            [
              -64.312452,
              -33.125529
            ],
            [
              -64.312253,
              -33.124943
            ],
            [
              -64.311906,
              -33.124419
            ],
            [
              -64.31104,
              -33.123095
            ],
            [
              -64.311061,
              -33.121418
            ],
            [
              -64.31126,
              -33.105166
            ],
            [
              -64.311749,
              -33.105616
            ],
            [
              -64.312544,
              -33.10635
            ],
            [
              -64.313987,
              -33.10768
            ],
            [
              -64.314723,
              -33.108358
            ],
            [
              -64.316134,
              -33.109695
            ],
            [
              -64.31638,
              -33.109927
            ],
            [
              -64.318174,
              -33.111549
            ],
            [
              -64.319031,
              -33.112349
            ],
            [
              -64.318991,
              -33.116805
            ],
            [
              -64.320452,
              -33.118126
            ],
            [
              -64.320406,
              -33.118152
            ],
            [
              -64.320331,
              -33.124255
            ],
            [
              -64.320325,
              -33.125217
            ],
            [
              -64.320313,
              -33.126826
            ],
            [
              -64.320609,
              -33.126604
            ],
            [
              -64.320974,
              -33.126937
            ],
            [
              -64.321292,
              -33.127231
            ],
            [
              -64.321717,
              -33.127623
            ],
            [
              -64.322892,
              -33.12669
            ],
            [
              -64.324108,
              -33.125806
            ],
            [
              -64.325323,
              -33.124882
            ],
            [
              -64.326545,
              -33.123948
            ],
            [
              -64.32774,
              -33.123032
            ],
            [
              -64.328346,
              -33.123589
            ],
            [
              -64.329443,
              -33.122598
            ],
            [
              -64.329937,
              -33.122216
            ],
            [
              -64.329882,
              -33.122153
            ],
            [
              -64.329411,
              -33.121717
            ],
            [
              -64.330883,
              -33.12061
            ],
            [
              -64.332072,
              -33.119708
            ],
            [
              -64.332071,
              -33.119678
            ],
            [
              -64.333292,
              -33.118759
            ],
            [
              -64.333776,
              -33.118397
            ],
            [
              -64.33419,
              -33.117453
            ],
            [
              -64.335368,
              -33.116545
            ],
            [
              -64.336572,
              -33.11562
            ],
            [
              -64.336574,
              -33.115618
            ],
            [
              -64.337775,
              -33.114707
            ],
            [
              -64.337778,
              -33.114704
            ],
            [
              -64.33885,
              -33.113864
            ],
            [
              -64.33895,
              -33.113787
            ],
            [
              -64.340015,
              -33.112731
            ],
            [
              -64.341096,
              -33.111666
            ],
            [
              -64.342264,
              -33.110727
            ],
            [
              -64.342481,
              -33.110915
            ],
            [
              -64.343762,
              -33.110074
            ],
            [
              -64.344689,
              -33.108832
            ],
            [
              -64.344333,
              -33.108514
            ],
            [
              -64.346654,
              -33.106663
            ],
            [
              -64.346735,
              -33.106598
            ],
            [
              -64.347574,
              -33.105534
            ],
            [
              -64.346827,
              -33.10476
            ],
            [
              -64.347995,
              -33.103846
            ],
            [
              -64.349219,
              -33.102926
            ],
            [
              -64.352771,
              -33.100278
            ],
            [
              -64.353224,
              -33.100024
            ],
            [
              -64.353168,
              -33.101586
            ],
            [
              -64.355385,
              -33.099681
            ],
            [
              -64.356363,
              -33.098397
            ],
            [
              -64.35784,
              -33.095925
            ],
            [
              -64.358516,
              -33.094899
            ],
            [
              -64.358738,
              -33.094342
            ],
            [
              -64.359299,
              -33.092539
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 61,
        "nombre": "S/D Nº 8 - Sector C Centro",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 1148543.4691,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 3733,
        "hogares": 1159,
        "area_km2": 1.149,
        "center": [
          -33.099143,
          -64.37712
        ],
        "stats": {
          "demografia": {
            "Total Población": 3733,
            "Total Población Femenina": 1913,
            "Total Población Masculina": 1820,
            "Total Hogares": 1159,
            "Total Viviendas": 1226,
            "Población de Niños y Adolescentes (entre 0 y 14 años)": 966,
            "Población de Jovenes y Adultos (entre 15 y 64 años)": 2466,
            "Población de Adultos Mayores (65 años y más)": 301,
            "Pob >= 65": 301,
            "Pob < 15": 966,
            "Poblacion Femenina en %": 0.5124564693276186,
            "Poblacion Masculina en %": 0.4875435306723815,
            "Indice de Feminidad": 105.10989010989012,
            "Indice de Envejecimiento": 31.15942028985507
          },
          "habitacional": {
            "Total Hogares": 1159,
            "Total Viviendas": 1226,
            "Casa": 1172,
            "Rancho": 7,
            "Casilla": 3,
            "Departamento": 37,
            "Pieza en inquilinato, hotel familiar o pensión": 5,
            "Local no construido para habitación ocupado": 1,
            "Vivienda móvil ocupada (casa rodante, barco, carpa u\notra)": 1,
            "Hogares por vivienda": 94.53507340946167
          },
          "educacion": {
            "Total Población": 3733,
            "Total Población que Asiste": 1311,
            "Total Población que Nunca Asistió": 211,
            "Total Población que No Asiste pero Asistió": 2211,
            "Total Hombres que Asisten": 598,
            "Total Mujeres que Asisten": 713,
            "Total Hombres que Nunca Asisteron": 106,
            "Total Mujeres que Nunca Asisteron": 105,
            "Total Hombres que No Asisten pero Asistieron": 1116,
            "Total Mujeres que No Asisten pero Asistieron": 1095,
            "Poblacion Total que Asiste a Jardín maternal, guardería, centro de cuidado, salas de 0 a 3": 80,
            "Poblacion Total que Asiste a Sala de 4 o 5 (jardín de infantes o preescolar)": 111,
            "Poblacion Total que Asiste a Primario": 462,
            "Poblacion Total que Asiste a Secundario": 450,
            "Poblacion Total que Asiste a Terciario No Universitario": 36,
            "Poblacion Total que Asiste a Universitario de Grado": 157,
            "Poblacion Total que Asiste a Posgrado (especialización, maestría o doctorado)": 15,
            "Población con Bajo Nivel Educativo": 332,
            "Mujeres con Bajo Nivel Educativo": 154,
            "Hombres con Bajo Nivel Educativo": 178,
            "Poblacion Total Maximo Nivel Alcanzado (25 años o mas)": 2147,
            "Mujeres Maximo Nivel Alcanzado (25 años o mas)": 1107,
            "Hombres Maximo Nivel Alcanzado (25 años o mas)": 1040,
            "Poblacion con Secundario Completo o mas": 896,
            "Mujeres con Secundario Completo o mas": 518,
            "Hombres con Secundario Completo o mas": 378,
            "Poblacion con Superior Completo": 248,
            "Mujeres con Superior Completo": 165,
            "Hombres con Superior Completo": 83
          },
          "trabajo": {
            "Población Total en Edad Laboral": 2707,
            "Población En Edad Laboral Ocupada": 1730,
            "Población En Edad Laboral Desocupada": 133,
            "Población En Edad Laboral Inactiva": 844,
            "Hombres en Edad Laboral": 1323,
            "Hombres en Edad Laboral Ocupados": 1009,
            "Hombres en Edad Laboral Desocupados": 38,
            "Hombres en Edad Laboral Inactivos": 276,
            "Mujeres en Edad Laboral": 1384,
            "Mujeres en Edad Laboral Ocupadas": 721,
            "Mujeres en Edad Laboral Desocupadas": 95,
            "Mujeres en Edad Laboral Inactivas": 568,
            "Total Ocupados en Servicio Domestico": 163,
            "Total Ocupados en Empleada(o) u obrera(o)": 890,
            "Total Ocupados en Cuenta Propia": 518,
            "Total Ocupados en Patrón(a) o empleador(a)": 63,
            "Total Ocupados en Trabajador(a) familiar": 36,
            "Total Ocupados en Ignorado": 60,
            "Total Mujeres Ocupadas en Servicio Domestico": 159,
            "Total Mujeres Ocupadas en Empleada(o) u obrera(o)": 328,
            "Total Mujeres Ocupadas en Cuenta Propia": 176,
            "Total Mujeres Ocupadas en Patrón(a) o empleador(a)": 14,
            "Total Mujeres Ocupadas en Trabajador(a) familiar": 16,
            "Total Mujeres Ocupadas en Ignorado": 28,
            "Total Hombres Ocupados en Servicio Domestico": 4,
            "Total Hombres Ocupados en Empleada(o) u obrera(o)": 562,
            "Total Hombres Ocupados en Cuenta Propia": 342,
            "Total Hombres Ocupados en Patrón(a) o empleador(a)": 49,
            "Total Hombres Ocupados en Trabajador(a) familiar": 20,
            "Total Hombres Ocupados en Ignorado": 32,
            "Nini_Total": 10.98546042003231,
            "Nini_Femenino": 14.144736842105262,
            "Nini_Masculino": 7.936507936507936
          },
          "salud": {
            "Total Población": 3733,
            "Total Poblacion con Obra social o prepaga (incluye PAMI)": 2168,
            "Total Poblacion con Programas o planes estatales de salud": 137,
            "Total Poblacion que No tiene obra social, prepaga ni plan estatal": 1427,
            "Poblacion entre 0 y 17 años con Obra social o prepaga (incluye PAMI)": 603,
            "Poblacion entre 18 y 64 años con Obra social o prepaga (incluye PAMI)": 1285,
            "Poblacion con 65 años o mas con Obra social o prepaga (incluye PAMI)": 281,
            "Poblacion entre 0 y 17 años con Programas o planes estatales de salud": 49,
            "Poblacion entre 18 y 64 años con Programas o planes estatales de salud": 87,
            "Poblacion con 65 años o mas con Programas o planes estatales de salud": 1,
            "Poblacion entre 0 y 17 años que No tiene obra social, prepaga ni plan estatal": 511,
            "Poblacion entre 18 y 64 años que No tiene obra social, prepaga ni plan estatal": 897,
            "Poblacion con 65 años o mas que No tiene obra social, prepaga ni plan estatal": 19
          },
          "vulnerabilidad": {
            "Total Hogares": 1159,
            "NBI general": 57,
            "NBI Escolaridad": 5,
            "NBI Condiciones Sanitarias": 9,
            "NBI Hacinamiento": 28,
            "NBI Calidad de la vivienda": 7,
            "NBI Capacidad de subsistencia": 11
          }
        }
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -64.376185,
              -33.09253
            ],
            [
              -64.386075,
              -33.092523
            ],
            [
              -64.386065,
              -33.101815
            ],
            [
              -64.386065,
              -33.101824
            ],
            [
              -64.383115,
              -33.102516
            ],
            [
              -64.377972,
              -33.103738
            ],
            [
              -64.377328,
              -33.103901
            ],
            [
              -64.377167,
              -33.103459
            ],
            [
              -64.377029,
              -33.103134
            ],
            [
              -64.376911,
              -33.102892
            ],
            [
              -64.37677,
              -33.102635
            ],
            [
              -64.376588,
              -33.102338
            ],
            [
              -64.376392,
              -33.102045
            ],
            [
              -64.376224,
              -33.101815
            ],
            [
              -64.376006,
              -33.101557
            ],
            [
              -64.375762,
              -33.10128
            ],
            [
              -64.375723,
              -33.10124
            ],
            [
              -64.375543,
              -33.101054
            ],
            [
              -64.375498,
              -33.101013
            ],
            [
              -64.375914,
              -33.100654
            ],
            [
              -64.375752,
              -33.100159
            ],
            [
              -64.375476,
              -33.099316
            ],
            [
              -64.37565,
              -33.099268
            ],
            [
              -64.375077,
              -33.09765
            ],
            [
              -64.374625,
              -33.096372
            ],
            [
              -64.374176,
              -33.095104
            ],
            [
              -64.374284,
              -33.095006
            ],
            [
              -64.375037,
              -33.094005
            ],
            [
              -64.37548,
              -33.093397
            ],
            [
              -64.375721,
              -33.093074
            ],
            [
              -64.376049,
              -33.09272
            ],
            [
              -64.376185,
              -33.09253
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 9,
      "properties": {
        "fid": 62,
        "nombre": "Las Quintas",
        "id_oficial": 9,
        "codvec": 9,
        "area_m2": 1406375.08338,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1952,
        "hogares": 671,
        "area_km2": 1.406,
        "center": [
          -33.098613,
          -64.366964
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
              -64.360599,
              -33.094508
            ],
            [
              -64.366429,
              -33.096898
            ],
            [
              -64.36653,
              -33.096855
            ],
            [
              -64.366615,
              -33.096797
            ],
            [
              -64.366622,
              -33.096794
            ],
            [
              -64.366626,
              -33.096792
            ],
            [
              -64.36663,
              -33.09679
            ],
            [
              -64.366635,
              -33.096788
            ],
            [
              -64.366639,
              -33.096786
            ],
            [
              -64.366643,
              -33.096785
            ],
            [
              -64.366648,
              -33.096783
            ],
            [
              -64.366652,
              -33.096782
            ],
            [
              -64.366657,
              -33.09678
            ],
            [
              -64.366661,
              -33.096779
            ],
            [
              -64.366666,
              -33.096777
            ],
            [
              -64.36667,
              -33.096776
            ],
            [
              -64.366675,
              -33.096775
            ],
            [
              -64.36668,
              -33.096774
            ],
            [
              -64.366684,
              -33.096773
            ],
            [
              -64.366689,
              -33.096772
            ],
            [
              -64.366694,
              -33.096771
            ],
            [
              -64.366698,
              -33.09677
            ],
            [
              -64.366703,
              -33.096769
            ],
            [
              -64.366708,
              -33.096769
            ],
            [
              -64.366712,
              -33.096768
            ],
            [
              -64.366717,
              -33.096768
            ],
            [
              -64.366722,
              -33.096767
            ],
            [
              -64.366727,
              -33.096767
            ],
            [
              -64.366732,
              -33.096766
            ],
            [
              -64.366736,
              -33.096766
            ],
            [
              -64.366741,
              -33.096766
            ],
            [
              -64.366746,
              -33.096766
            ],
            [
              -64.366751,
              -33.096766
            ],
            [
              -64.366756,
              -33.096766
            ],
            [
              -64.36676,
              -33.096766
            ],
            [
              -64.366765,
              -33.096766
            ],
            [
              -64.36677,
              -33.096766
            ],
            [
              -64.366775,
              -33.096766
            ],
            [
              -64.36678,
              -33.096767
            ],
            [
              -64.366784,
              -33.096767
            ],
            [
              -64.366789,
              -33.096768
            ],
            [
              -64.366794,
              -33.096768
            ],
            [
              -64.366799,
              -33.096769
            ],
            [
              -64.366803,
              -33.09677
            ],
            [
              -64.366808,
              -33.09677
            ],
            [
              -64.366813,
              -33.096771
            ],
            [
              -64.366817,
              -33.096772
            ],
            [
              -64.366822,
              -33.096773
            ],
            [
              -64.366827,
              -33.096774
            ],
            [
              -64.366831,
              -33.096775
            ],
            [
              -64.366836,
              -33.096776
            ],
            [
              -64.36684,
              -33.096778
            ],
            [
              -64.366845,
              -33.096779
            ],
            [
              -64.366849,
              -33.09678
            ],
            [
              -64.366854,
              -33.096782
            ],
            [
              -64.366858,
              -33.096783
            ],
            [
              -64.366863,
              -33.096785
            ],
            [
              -64.366867,
              -33.096787
            ],
            [
              -64.366872,
              -33.096788
            ],
            [
              -64.366876,
              -33.09679
            ],
            [
              -64.367095,
              -33.096893
            ],
            [
              -64.36734,
              -33.097026
            ],
            [
              -64.367585,
              -33.097146
            ],
            [
              -64.367799,
              -33.097237
            ],
            [
              -64.368042,
              -33.097338
            ],
            [
              -64.368369,
              -33.097469
            ],
            [
              -64.368655,
              -33.097587
            ],
            [
              -64.368984,
              -33.09772
            ],
            [
              -64.369307,
              -33.097853
            ],
            [
              -64.369656,
              -33.097995
            ],
            [
              -64.369965,
              -33.098126
            ],
            [
              -64.370298,
              -33.098253
            ],
            [
              -64.370654,
              -33.098401
            ],
            [
              -64.370969,
              -33.098527
            ],
            [
              -64.371251,
              -33.098641
            ],
            [
              -64.371558,
              -33.09877
            ],
            [
              -64.371865,
              -33.09889
            ],
            [
              -64.372162,
              -33.099016
            ],
            [
              -64.372483,
              -33.099144
            ],
            [
              -64.37277,
              -33.099267
            ],
            [
              -64.373037,
              -33.099382
            ],
            [
              -64.373237,
              -33.09948
            ],
            [
              -64.373428,
              -33.099572
            ],
            [
              -64.3736,
              -33.099657
            ],
            [
              -64.37391,
              -33.099824
            ],
            [
              -64.374261,
              -33.100041
            ],
            [
              -64.374552,
              -33.100238
            ],
            [
              -64.374752,
              -33.100385
            ],
            [
              -64.374217,
              -33.100534
            ],
            [
              -64.372721,
              -33.100873
            ],
            [
              -64.370608,
              -33.101378
            ],
            [
              -64.369702,
              -33.101593
            ],
            [
              -64.368182,
              -33.101972
            ],
            [
              -64.368613,
              -33.103255
            ],
            [
              -64.368827,
              -33.103894
            ],
            [
              -64.369036,
              -33.104532
            ],
            [
              -64.369437,
              -33.105764
            ],
            [
              -64.369458,
              -33.105778
            ],
            [
              -64.367922,
              -33.106144
            ],
            [
              -64.366428,
              -33.106527
            ],
            [
              -64.364905,
              -33.106912
            ],
            [
              -64.362714,
              -33.107438
            ],
            [
              -64.358841,
              -33.108361
            ],
            [
              -64.358403,
              -33.107094
            ],
            [
              -64.357314,
              -33.103925
            ],
            [
              -64.355962,
              -33.104067
            ],
            [
              -64.355985,
              -33.103974
            ],
            [
              -64.35633,
              -33.103087
            ],
            [
              -64.356908,
              -33.10221
            ],
            [
              -64.356676,
              -33.101036
            ],
            [
              -64.357293,
              -33.100469
            ],
            [
              -64.357811,
              -33.10042
            ],
            [
              -64.359934,
              -33.095259
            ],
            [
              -64.360404,
              -33.09518
            ],
            [
              -64.360599,
              -33.094508
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 17,
      "properties": {
        "fid": 63,
        "nombre": "Villa Dalcar",
        "id_oficial": 17,
        "codvec": 17,
        "area_m2": 566769.614698,
        "zona": "Centro",
        "color": "#3b82f6",
        "poblacion": 1324,
        "hogares": 467,
        "area_km2": 0.567,
        "center": [
          -33.104355,
          -64.374171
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
              -64.375498,
              -33.101013
            ],
            [
              -64.375543,
              -33.101054
            ],
            [
              -64.375723,
              -33.10124
            ],
            [
              -64.375762,
              -33.10128
            ],
            [
              -64.376006,
              -33.101557
            ],
            [
              -64.376224,
              -33.101815
            ],
            [
              -64.376392,
              -33.102045
            ],
            [
              -64.376588,
              -33.102338
            ],
            [
              -64.37677,
              -33.102635
            ],
            [
              -64.376911,
              -33.102892
            ],
            [
              -64.377029,
              -33.103134
            ],
            [
              -64.377167,
              -33.103459
            ],
            [
              -64.377328,
              -33.103901
            ],
            [
              -64.377341,
              -33.103937
            ],
            [
              -64.377467,
              -33.104303
            ],
            [
              -64.377199,
              -33.104368
            ],
            [
              -64.37717,
              -33.104375
            ],
            [
              -64.377043,
              -33.104455
            ],
            [
              -64.376706,
              -33.10489
            ],
            [
              -64.376534,
              -33.105121
            ],
            [
              -64.376347,
              -33.105357
            ],
            [
              -64.376106,
              -33.105636
            ],
            [
              -64.375997,
              -33.105729
            ],
            [
              -64.375383,
              -33.106493
            ],
            [
              -64.374851,
              -33.107157
            ],
            [
              -64.374464,
              -33.107652
            ],
            [
              -64.37399,
              -33.108256
            ],
            [
              -64.373752,
              -33.108596
            ],
            [
              -64.37341,
              -33.109104
            ],
            [
              -64.373107,
              -33.109608
            ],
            [
              -64.372693,
              -33.110011
            ],
            [
              -64.371465,
              -33.110582
            ],
            [
              -64.37115,
              -33.110183
            ],
            [
              -64.370926,
              -33.109614
            ],
            [
              -64.370443,
              -33.10832
            ],
            [
              -64.369926,
              -33.10706
            ],
            [
              -64.369458,
              -33.105778
            ],
            [
              -64.369437,
              -33.105764
            ],
            [
              -64.369036,
              -33.104532
            ],
            [
              -64.368827,
              -33.103894
            ],
            [
              -64.368613,
              -33.103255
            ],
            [
              -64.368182,
              -33.101972
            ],
            [
              -64.369702,
              -33.101593
            ],
            [
              -64.370608,
              -33.101378
            ],
            [
              -64.372721,
              -33.100873
            ],
            [
              -64.374217,
              -33.100534
            ],
            [
              -64.374752,
              -33.100385
            ],
            [
              -64.374848,
              -33.100457
            ],
            [
              -64.375082,
              -33.100647
            ],
            [
              -64.375314,
              -33.100843
            ],
            [
              -64.375498,
              -33.101013
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 11,
      "properties": {
        "fid": 64,
        "nombre": "Golf",
        "id_oficial": 11,
        "codvec": 11,
        "area_m2": 1447797.82591,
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
              -64.377467,
              -33.104303
            ],
            [
              -64.377511,
              -33.10443
            ],
            [
              -64.377696,
              -33.104968
            ],
            [
              -64.37788,
              -33.105512
            ],
            [
              -64.378173,
              -33.106381
            ],
            [
              -64.378318,
              -33.106833
            ],
            [
              -64.378393,
              -33.107063
            ],
            [
              -64.378665,
              -33.107876
            ],
            [
              -64.378986,
              -33.108839
            ],
            [
              -64.379247,
              -33.109601
            ],
            [
              -64.37937,
              -33.109973
            ],
            [
              -64.379621,
              -33.110713
            ],
            [
              -64.379747,
              -33.111087
            ],
            [
              -64.379982,
              -33.111793
            ],
            [
              -64.380157,
              -33.112312
            ],
            [
              -64.380439,
              -33.11315
            ],
            [
              -64.380631,
              -33.113711
            ],
            [
              -64.380834,
              -33.114337
            ],
            [
              -64.380933,
              -33.114638
            ],
            [
              -64.38103,
              -33.114884
            ],
            [
              -64.381199,
              -33.115393
            ],
            [
              -64.380942,
              -33.115451
            ],
            [
              -64.3808,
              -33.115484
            ],
            [
              -64.379412,
              -33.115812
            ],
            [
              -64.38163,
              -33.122336
            ],
            [
              -64.381622,
              -33.122338
            ],
            [
              -64.38011,
              -33.122653
            ],
            [
              -64.379313,
              -33.122813
            ],
            [
              -64.378554,
              -33.122966
            ],
            [
              -64.377001,
              -33.12328
            ],
            [
              -64.375481,
              -33.123592
            ],
            [
              -64.373564,
              -33.123976
            ],
            [
              -64.373128,
              -33.122718
            ],
            [
              -64.372748,
              -33.121617
            ],
            [
              -64.372319,
              -33.120336
            ],
            [
              -64.372689,
              -33.120262
            ],
            [
              -64.372271,
              -33.118949
            ],
            [
              -64.371847,
              -33.117627
            ],
            [
              -64.371827,
              -33.117632
            ],
            [
              -64.370563,
              -33.113918
            ],
            [
              -64.370469,
              -33.113941
            ],
            [
              -64.370275,
              -33.113988
            ],
            [
              -64.370177,
              -33.114012
            ],
            [
              -64.370079,
              -33.114035
            ],
            [
              -64.369884,
              -33.114082
            ],
            [
              -64.36976,
              -33.114113
            ],
            [
              -64.369746,
              -33.114116
            ],
            [
              -64.369694,
              -33.11397
            ],
            [
              -64.369693,
              -33.113965
            ],
            [
              -64.369626,
              -33.113775
            ],
            [
              -64.369564,
              -33.113598
            ],
            [
              -64.369549,
              -33.113554
            ],
            [
              -64.369503,
              -33.113424
            ],
            [
              -64.369452,
              -33.113279
            ],
            [
              -64.369437,
              -33.113236
            ],
            [
              -64.369384,
              -33.113084
            ],
            [
              -64.369404,
              -33.113079
            ],
            [
              -64.369321,
              -33.112828
            ],
            [
              -64.369277,
              -33.112693
            ],
            [
              -64.36921,
              -33.11249
            ],
            [
              -64.369124,
              -33.112232
            ],
            [
              -64.369096,
              -33.112238
            ],
            [
              -64.36893,
              -33.111757
            ],
            [
              -64.369668,
              -33.111416
            ],
            [
              -64.370146,
              -33.111195
            ],
            [
              -64.371032,
              -33.110784
            ],
            [
              -64.371396,
              -33.110614
            ],
            [
              -64.371465,
              -33.110582
            ],
            [
              -64.372693,
              -33.110011
            ],
            [
              -64.373107,
              -33.109608
            ],
            [
              -64.37341,
              -33.109104
            ],
            [
              -64.373752,
              -33.108596
            ],
            [
              -64.37399,
              -33.108256
            ],
            [
              -64.374464,
              -33.107652
            ],
            [
              -64.374851,
              -33.107157
            ],
            [
              -64.375383,
              -33.106493
            ],
            [
              -64.375997,
              -33.105729
            ],
            [
              -64.376106,
              -33.105636
            ],
            [
              -64.376347,
              -33.105357
            ],
            [
              -64.376534,
              -33.105121
            ],
            [
              -64.376706,
              -33.10489
            ],
            [
              -64.377043,
              -33.104455
            ],
            [
              -64.37717,
              -33.104375
            ],
            [
              -64.377199,
              -33.104368
            ],
            [
              -64.377467,
              -33.104303
            ]
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "id": 99,
      "properties": {
        "fid": 65,
        "nombre": "S/D Nº 9 - Sector B Banda Norte",
        "id_oficial": 99,
        "codvec": 99,
        "area_m2": 663966.452633,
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
              -64.358841,
              -33.108361
            ],
            [
              -64.362714,
              -33.107438
            ],
            [
              -64.364905,
              -33.106912
            ],
            [
              -64.366428,
              -33.106527
            ],
            [
              -64.367922,
              -33.106144
            ],
            [
              -64.369458,
              -33.105778
            ],
            [
              -64.369926,
              -33.10706
            ],
            [
              -64.370443,
              -33.10832
            ],
            [
              -64.370926,
              -33.109614
            ],
            [
              -64.37115,
              -33.110183
            ],
            [
              -64.371465,
              -33.110582
            ],
            [
              -64.371396,
              -33.110614
            ],
            [
              -64.371032,
              -33.110784
            ],
            [
              -64.370146,
              -33.111195
            ],
            [
              -64.369668,
              -33.111416
            ],
            [
              -64.36893,
              -33.111757
            ],
            [
              -64.36831,
              -33.112044
            ],
            [
              -64.366871,
              -33.112701
            ],
            [
              -64.365442,
              -33.113355
            ],
            [
              -64.364022,
              -33.114001
            ],
            [
              -64.363436,
              -33.11422
            ],
            [
              -64.362688,
              -33.114935
            ],
            [
              -64.362682,
              -33.114941
            ],
            [
              -64.362507,
              -33.114452
            ],
            [
              -64.362163,
              -33.113469
            ],
            [
              -64.361805,
              -33.112435
            ],
            [
              -64.361435,
              -33.111391
            ],
            [
              -64.361395,
              -33.111424
            ],
            [
              -64.361243,
              -33.111547
            ],
            [
              -64.36073,
              -33.111966
            ],
            [
              -64.360477,
              -33.112171
            ],
            [
              -64.360187,
              -33.112403
            ],
            [
              -64.360112,
              -33.112187
            ],
            [
              -64.359676,
              -33.110919
            ],
            [
              -64.359492,
              -33.110361
            ],
            [
              -64.359253,
              -33.109645
            ],
            [
              -64.35905,
              -33.109011
            ],
            [
              -64.358844,
              -33.108368
            ],
            [
              -64.358841,
              -33.108361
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
