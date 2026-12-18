/*
  CONTENIDO EN ESPAÑOL (generado a partir de content.js; las cifras se copian, no se reescriben).
  Los archivos descargables (Excel, PDF, notebook) están en inglés.
*/
window.SITE = {
  "preview": false,
  "showThumbs": false,
  "heroPhoto": {
    "src": "https://images.unsplash.com/photo-1764131648259-eda1d4bcfe0a",
    "position": "center 55%"
  },
  "photoCredits": "Foto del skyline de Boston: Yilei (Jerry) Bao en Unsplash.",
  "person": {
    "name": "Eva Perrone",
    "title": "Análisis financiero y de inversiones",
    "email": "evaperroneg@icloud.com",
    "linkedin": "https://www.linkedin.com/in/eva-angelina-perrone-guzman-611ba4255/",
    "cv": {
      "en": "Eva_Perrone_CV.pdf",
      "es": "Eva_Perrone_CV_Espanol.pdf",
      "ready": true
    }
  },
  "intro": [
    "Estoy terminando un BBA en Finanzas y Marketing en Hult International Business School (diciembre de 2026). En el verano de 2026 hice una pasantía en Tesorería en el Banco Central de la República Dominicana, donde analicé el crédito de Johnson & Johnson y los spreads de sus bonos sobre los bonos del Tesoro de EE. UU.",
    "Mi trabajo analiza lo que una empresa gana, lo que debe y lo que valen su deuda y sus acciones."
  ],
  "about": {
    "paragraphs": [
      "Estoy completando un Bachelor of Business Administration en Hult International Business School, en Boston, con especializaciones en Finanzas y Marketing, en diciembre de 2026. Mis cursos abarcan mercados e instituciones financieras, valoración de activos, finanzas corporativas, información financiera y fusiones y adquisiciones, además de estadística, regresión y análisis de datos en Python y SQL.",
      "De junio a agosto de 2026 fui pasante de Tesorería en el Banco Central de la República Dominicana, con rotaciones por Reservas Internacionales, Riesgo y Operaciones Monetarias y Cambiarias. Desarrollé y presenté un análisis de crédito de contraparte de Johnson & Johnson, comparado con Merck y Pfizer, y analicé los spreads de sus bonos sobre los bonos del Tesoro de EE. UU. en la Terminal Bloomberg.",
      "Esa experiencia definió mis intereses: el análisis que conecta los fundamentos de una empresa con la forma en que el mercado valora su deuda y sus acciones. Me enfoco en renta fija, análisis de crédito y análisis de renta variable."
    ],
    "facts": [
      [
        "Formación",
        "BBA, especializaciones en Finanzas y Marketing, Hult International Business School, diciembre de 2026"
      ],
      [
        "Experiencia",
        "Pasante de Tesorería, Banco Central de la República Dominicana, junio–agosto de 2026"
      ],
      [
        "Herramientas",
        "Excel, Terminal Bloomberg, Python, SQL, PowerPoint"
      ],
      [
        "Certificación",
        "Bloomberg Market Concepts (BMC)"
      ],
      [
        "Idiomas",
        "Inglés (fluido), español (nativo), italiano y francés (intermedio)"
      ]
    ]
  },
  "analytics": {
    "kicker": "Estadística y análisis de datos",
    "title": "Business Analytics",
    "teaser": "proyectos de estadística y análisis de datos de mis cursos de analítica.",
    "intro": [
      "Proyectos de estadística y análisis de datos de mis cursos de analítica en Hult, revisados para que cada resultado se pueda rastrear hasta los datos.",
      "Muestran el lado cuantitativo de mi trabajo en finanzas: probar una hipótesis, elegir métodos adecuados para datos asimétricos y decir cuánto explica un resultado y cuánto no."
    ],
    "projects": [
      {
        "slug": "airbnb-barcelona",
        "logos": [
          "airbnb"
        ],
        "thumb": "listing",
        "company": "Inside Airbnb, Barcelona",
        "title": "Predicción de precios de Airbnb en Barcelona",
        "logo": "",
        "status": "Completed",
        "kind": "Proyecto académico en equipo · Python · actualizado en diciembre de 2026",
        "question": "¿Qué características de un anuncio explican el precio de un Airbnb en Barcelona, y sirven para predecirlo?",
        "summary": "Limpieza de datos, análisis exploratorio y regresión lineal en Python sobre 11,016 anuncios de Barcelona, comparando cuatro modelos.",
        "meta": [
          [
            "Fecha del análisis",
            "2024; actualizado en diciembre de 2026"
          ],
          [
            "Curso",
            "To confirm"
          ],
          [
            "Herramientas",
            "Python: pandas, scikit-learn, statsmodels, seaborn, matplotlib"
          ],
          [
            "Datos",
            "Inside Airbnb, anuncios de Barcelona (18,321 anuncios, 22 variables)"
          ]
        ],
        "conclusion": "Las características del anuncio explican poco del precio. Las camas y los dormitorios tienen la correlación más alta con el precio (0.24), y el número mínimo de noches es la variable más significativa de la regresión, pero los modelos explican solo alrededor del 7% de la variación del precio (R² ≈ 0.07).",
        "implication": "El precio depende sobre todo de factores que no están en los datos, como la calidad, los servicios y la ubicación exacta, y unos pocos anuncios muy caros (hasta 9,999 por noche) dominan los errores. Añadir el barrio y el tipo de alojamiento al modelo, y modelar el logaritmo del precio, son los siguientes pasos naturales.",
        "context": "El archivo de Barcelona de Inside Airbnb tiene 18,321 anuncios y 22 variables. Tras eliminar los anuncios sin valoración y los valores atípicos, quedan 11,016 anuncios, el 97% de los anuncios con valoración.",
        "chart": {
          "type": "bars",
          "title": "Precio medio por tipo de alojamiento",
          "unit": "precio medio por noche",
          "period": "11,016 anuncios",
          "labels": [
            "Vivienda entera",
            "Habitación de hotel",
            "Habitación privada",
            "Habitación compartida"
          ],
          "labelHead": "Tipo de alojamiento",
          "values": [
            141.2,
            127.8,
            80,
            84.9
          ],
          "format": "num1",
          "source": "Fuente: notebook del proyecto."
        },
        "findings": [
          {
            "head": "Los anuncios más grandes cuestan más, pero la relación es débil.",
            "text": "Las camas y los dormitorios tienen la correlación más alta con el precio, 0.24 cada uno; la valoración casi no influye (0.03)."
          },
          {
            "head": "Las viviendas enteras son las más caras.",
            "text": "Las viviendas enteras cuestan en promedio 141.2 por noche y las habitaciones de hotel 127.8, frente a 80.0 de las habitaciones privadas y 84.9 de las compartidas."
          },
          {
            "head": "El mínimo de noches es la variable más significativa.",
            "text": "Tiene el p-valor más bajo de la regresión. Con las demás variables constantes, cada noche mínima adicional se asocia a un precio unos 1.64 más bajo."
          },
          {
            "head": "Los modelos explican alrededor del 7% del precio.",
            "text": "El R² es 0.070 en el modelo completo y 0.069 tras quitar las cuatro variables no significativas, así que el modelo más simple funciona igual de bien."
          }
        ],
        "methods": [
          "Limpieza: se eliminaron los identificadores y el 38% de anuncios sin valoración, se rellenaron los demás vacíos con la media y se quitaron los valores atípicos conservando el 97% de las filas.",
          "Exploración: histogramas, diagramas de caja, una matriz de correlación y gráficos de dispersión de cada variable frente al precio.",
          "Modelado: regresión lineal entrenada con el 80% de los anuncios y evaluada con el 20% restante, con variables seleccionadas por p-valor, y los mismos modelos con datos escalados min-max.",
          "Evaluación: MSE, RMSE, R² y análisis de residuos."
        ],
        "tables": [
          {
            "caption": "Comparación de modelos en el conjunto de prueba",
            "unit": "",
            "head": [
              "Modelo",
              "Variables",
              "R²",
              "RMSE"
            ],
            "rows": [
              [
                "1. Todas las variables numéricas",
                "12",
                "0.070",
                "225.24"
              ],
              [
                "2. Datos escalados",
                "10",
                "0.069",
                "0.023 (escalado)"
              ],
              [
                "3. Sin variables no significativas",
                "8",
                "0.069",
                "225.32"
              ],
              [
                "4. Escalado, sin variables no significativas",
                "6",
                "0.068",
                "0.023 (escalado)"
              ]
            ],
            "source": "Fuente: notebook del proyecto."
          }
        ],
        "risks": [
          "Los datos son una sola instantánea de los anuncios, así que los modelos describen los precios en esa fecha y no pronostican precios futuros.",
          "El barrio y el tipo de alojamiento, que influyen en el precio, quedaron fuera de la regresión por ser variables de texto.",
          "Los precios son muy asimétricos (de 9 a 9,999) y se mantuvieron los precios atípicos, lo que aumenta los errores.",
          "Los valores faltantes se rellenaron con la media, y se eliminaron los anuncios sin valoración."
        ],
        "downloadsTitle": "Notebook",
        "downloads": [
          {
            "label": "Notebook de Python (.ipynb)",
            "file": "Airbnb_Barcelona_Price_Model.ipynb",
            "ready": true
          }
        ]
      },
      {
        "slug": "olympic-medals",
        "logos": [
          "olympic"
        ],
        "thumb": "medal",
        "company": "Juegos Olímpicos, 1896–2022",
        "title": "Medallas olímpicas de plata e ingreso nacional",
        "logo": "",
        "status": "Completed",
        "kind": "Proyecto académico de estadística · revisado en diciembre de 2026",
        "question": "¿Ganan más medallas olímpicas de plata los países con mayor PIB per cápita?",
        "summary": "Una prueba de hipótesis en Excel con 119 países: correlación, una prueba t de dos muestras y una regresión log-log, con una segunda prueba sobre el gasto en educación.",
        "meta": [
          [
            "Fecha del análisis",
            "2024; revisado en diciembre de 2026"
          ],
          [
            "Curso",
            "BAN 1 (Business Analytics), Hult International Business School"
          ],
          [
            "Mi rol",
            "Proyecto individual: preparación de datos, pruebas e informe"
          ],
          [
            "Herramientas",
            "Excel: Power Query y fórmulas de hoja de cálculo"
          ],
          [
            "Datos",
            "Medallero olímpico, 1896–2022; PIB per cápita (PPA); gasto en educación, Banco Mundial (2020)"
          ]
        ],
        "conclusion": "Respaldada, con un efecto moderado. Los países con mayor PIB per cápita han ganado más medallas olímpicas de plata (ρ de Spearman = 0.46, p < 0.001), pero el PIB per cápita explica solo el 23% de la variación. El gasto en educación muestra una relación débil (ρ = 0.28; R² = 0.10).",
        "implication": "El ingreso nacional ayuda a explicar el éxito olímpico, pero deja la mayor parte sin explicar; la población, el tamaño del equipo y la financiación del deporte probablemente pesan más. La revisión también muestra por qué cada país debe aparecer una sola vez en los datos: la versión de 2024 sumaba el PIB per cápita de cada edición de los Juegos e inflaba la correlación de 0.39 a 0.75.",
        "context": "El recuento de medallas abarca los Juegos de Verano y de Invierno de 1896 a 2022. Cada país aparece una vez, con su total de medallas de plata y una sola cifra de PIB per cápita (PPA): 119 países en la prueba del PIB y 100 en la de educación.",
        "chart": {
          "type": "pairs",
          "title": "Mediana de medallas de plata por cuartil",
          "unit": "medallas de plata",
          "period": "países ordenados en cuartos según el PIB per cápita (119) y según el gasto en educación (100)",
          "labels": [
            "25% más bajo",
            "Segundo 25%",
            "Tercer 25%",
            "25% más alto"
          ],
          "labelHead": "Cuartil",
          "series": [
            {
              "name": "Cuartiles de PIB per cápita",
              "values": [
                1,
                3.5,
                8,
                66
              ]
            },
            {
              "name": "Cuartiles de gasto en educación",
              "values": [
                2,
                5,
                24,
                7
              ]
            }
          ],
          "format": "num1",
          "source": "Fuente: libro de Excel del proyecto."
        },
        "findings": [
          {
            "head": "Los países más ricos ganan más, en promedio.",
            "text": "Los países por encima de la mediana de PIB per cápita han ganado en promedio 75.0 medallas de plata cada uno, frente a 7.6 del resto (prueba t de Welch, p < 0.001)."
          },
          {
            "head": "El efecto es moderado.",
            "text": "En una regresión log-log, un PIB per cápita un 10% mayor se asocia a cerca de un 7.5% más de medallas de plata, y el modelo explica el 23% de la variación."
          },
          {
            "head": "El gasto en educación aporta poco.",
            "text": "La r de Pearson = 0.18 no es significativa (p = 0.072). Las pruebas de rangos y logarítmicas son significativas, pero explican alrededor del 10% de la variación, y el patrón entre cuartiles no es consistente."
          },
          {
            "head": "Corregir los datos cambió la respuesta.",
            "text": "Las tablas dinámicas de 2024 sumaban el PIB per cápita una vez por cada edición de los Juegos, así que Noruega aparecía con 3,822,624 en lugar de 79,638. Con un solo valor por país, la correlación baja de 0.75 a 0.39."
          }
        ],
        "methods": [
          "Una fila por país: total de medallas de plata de todos los Juegos y una sola cifra de PIB per cápita o de educación.",
          "Correlaciones de Pearson y Spearman, una prueba t de Welch de dos muestras sobre una división por la mediana y una regresión de ln(medallas de plata + 1) sobre ln(PIB per cápita); todas las pruebas son bilaterales al 5%.",
          "Métodos de rangos y logarítmicos porque ambas variables tienen una fuerte asimetría a la derecha: los países promedian 41.0 medallas de plata, pero la mediana es 5.",
          "Cada estadístico es una fórmula de la hoja, presentada como la salida de Analysis ToolPak de Excel, para que cada resultado se pueda rastrear hasta los datos."
        ],
        "tables": [
          {
            "caption": "Resultados por hipótesis",
            "unit": "",
            "head": [
              "Prueba",
              "H1: PIB per cápita",
              "H2: Gasto en educación"
            ],
            "rows": [
              [
                "Países",
                "119",
                "100"
              ],
              [
                "r de Pearson (p-valor)",
                "0.39 (<0.001)",
                "0.18 (0.072)"
              ],
              [
                "ρ de Spearman (p-valor)",
                "0.46 (<0.001)",
                "0.28 (0.004)"
              ],
              [
                "Pendiente log-log (p-valor)",
                "0.76 (<0.001)",
                "1.56 (0.001)"
              ],
              [
                "R² (log-log)",
                "0.23",
                "0.10"
              ],
              [
                "Media de medallas de plata, por encima / en o por debajo de la mediana",
                "75.0 / 7.6",
                "75.4 / 23.6"
              ],
              [
                "p-valor de la prueba t de Welch",
                "<0.001",
                "0.026"
              ],
              [
                "Resultado",
                "Respaldada",
                "Débil"
              ]
            ],
            "highlightRow": 7,
            "source": "Fuente: libro de Excel del proyecto."
          },
          {
            "caption": "Versión de 2024 y versión revisada",
            "unit": "",
            "head": [
              "Medida",
              "2024",
              "Revisada"
            ],
            "rows": [
              [
                "Países, prueba del PIB",
                "116",
                "119"
              ],
              [
                "Mayor valor de PIB per cápita",
                "3,822,624",
                "112,045"
              ],
              [
                "Correlación r, PIB per cápita",
                "0.75",
                "0.39"
              ],
              [
                "Países, prueba de educación",
                "98",
                "100"
              ],
              [
                "Correlación r, educación",
                "0.66",
                "0.18"
              ]
            ],
            "source": "Fuente: archivo del curso de 2024 y libro de Excel del proyecto."
          }
        ],
        "risks": [
          "35 equipos olímpicos no tienen cifra de PIB, entre ellos China, Gran Bretaña, Rusia y Corea del Sur, cuyos nombres difieren entre las bases de datos; juntos suman el 27% de todas las medallas de plata.",
          "La muestra incluye solo países que han ganado al menos una medalla, así que no es aleatoria.",
          "Los totales de medallas abarcan más de un siglo, mientras que el PIB per cápita es una sola cifra reciente cuyo año de origen no quedó registrado en el archivo del curso.",
          "La población, el tamaño del equipo y la financiación del deporte no están en los datos; los resultados son asociaciones, no causas."
        ],
        "downloadsTitle": "Informe y libro de Excel",
        "downloads": [
          {
            "label": "Informe (PDF)",
            "file": "Olympic_Medals_Hypothesis_Report.pdf",
            "ready": true
          },
          {
            "label": "Libro de Excel",
            "file": "Olympic_Medals_Hypothesis_Testing.xlsx",
            "ready": true
          }
        ]
      }
    ]
  },
  "projects": [
    {
      "slug": "johnson-johnson",
      "logos": [
        "jnj"
      ],
      "thumb": "health",
      "company": "Johnson & Johnson",
      "title": "Johnson & Johnson: acciones y crédito",
      "logo": "",
      "status": "Completed",
      "kind": "Análisis académico de acciones y crédito",
      "question": "¿Cuánto valen las acciones de Johnson & Johnson y qué dicen su apalancamiento, su flujo de caja y los spreads de sus bonos sobre su crédito?",
      "summary": "Un informe de análisis de acciones y un modelo de valoración con análisis de crédito: proyecciones a cinco años de arriba hacia abajo, un DCF contrastado con comparables, flujo de caja para el accionista, dividendos, escenarios y una simulación de Monte Carlo, además de apalancamiento, vencimientos y spreads de los bonos de J&J sobre los bonos del Tesoro.",
      "meta": [
        [
          "Estado",
          "Final, diciembre de 2026"
        ],
        [
          "Datos de mercado",
          "Cierre del 20 de noviembre de 2026; balance al 27 de septiembre de 2026"
        ],
        [
          "Curso",
          "Corporate Finance, Hult International Business School"
        ],
        [
          "Mi rol",
          "Proyecto individual: modelo, análisis e informe"
        ],
        [
          "Unidades",
          "Millones de US$ salvo indicación"
        ]
      ],
      "conclusion": "Vender. Con el cierre de $270.47 del 20 de noviembre de 2026, el DCF da un valor intrínseco de $183.38 por acción y un precio objetivo a 12 meses de $191.77. Con los dividendos, el rendimiento total esperado es de −27.0%. Todos los demás métodos también valoran las acciones por debajo del precio.",
      "implication": "El crédito es sólido. En 2026, la deuda es 1.3 veces el EBITDA operativo, el beneficio operativo cubre los intereses 25.5 veces y el flujo de caja libre equivale al 46.9% de la deuda, y los bonos en USD de J&J cotizan entre 22.9 y 45.5 puntos básicos sobre los bonos del Tesoro. Los puntos de presión son $9,900 millones de pagos conocidos por talco y opioides y $5,600 millones de papel comercial por refinanciar.",
      "context": "Las ventas de 2026 son el punto medio de la guía anual de la dirección, $101.2 mil millones, de los que nueve meses ya están reportados. Desde 2027, cada segmento se proyecta de arriba hacia abajo: volumen de la empresa, negociación de precios de Medicare y pérdida de patentes, y el efecto del PIB y la inflación. La proyección mantiene DePuy Synthes, el negocio de ortopedia que J&J planea separar.",
      "chart": {
        "type": "bars",
        "title": "Valor por acción según el método frente al precio de mercado",
        "unit": "US$ por acción",
        "period": "20 de noviembre de 2026",
        "labels": [
          "Precio de mercado",
          "DCF",
          "FCFE",
          "P/E proyectado",
          "Suma de las partes",
          "EV/EBITDA",
          "Modelo de dividendos"
        ],
        "labelHead": "Método",
        "values": [
          270.47,
          183.38,
          187.2,
          174.85,
          174.28,
          167.44,
          162.43
        ],
        "format": "num1",
        "source": "Fuente: libro de Excel del proyecto, pestaña Summary. Los múltiplos son medianas de siete grandes farmacéuticas."
      },
      "findings": [
        {
          "head": "El precio exige más crecimiento del que muestra el plan de J&J.",
          "text": "Con un WACC del 7.53% y un crecimiento del 2.0% después de 2030, el DCF da $183.38 por acción, un 32% por debajo del precio. El precio implica un crecimiento del flujo de caja del 3.9% para siempre, y J&J cotiza a 19.7 veces el EBITDA frente a una mediana de 12.7 veces de siete grandes farmacéuticas."
        },
        {
          "head": "Todos los métodos quedan por debajo del precio.",
          "text": "El flujo de caja para el accionista da $187.20, el modelo de dividendos $162.43, la mediana del EV/EBITDA de los comparables $167.44 y la suma de las partes $174.28. Los tres escenarios dan Vender, igual que el 89% de 1,000 simulaciones de Monte Carlo."
        },
        {
          "head": "El crecimiento se modera mientras Medicare fija precios.",
          "text": "Tras un 7.4% en 2026, las ventas crecen entre un 5.5% y un 5.9% al año hasta 2030: los nuevos medicamentos más que reemplazan a STELARA, mientras que la negociación de precios de Medicare resta unos 2 puntos al crecimiento de los medicamentos en 2027."
        },
        {
          "head": "La deuda es baja para el efectivo que genera J&J.",
          "text": "El flujo de caja libre equivale al 46.9% de la deuda en 2026 y, con las amortizaciones previstas, J&J tiene más caja que deuda en 2029. El plan financiero a largo plazo muestra que el crecimiento no necesita fondos externos."
        },
        {
          "head": "Los bonos largos concentran el riesgo de tasas.",
          "text": "Una subida de 100 puntos básicos en los rendimientos bajaría el precio del bono 2054 un 12.6%, frente a un 3.5% del bono 2030 (duración modificada de 13.52 frente a 3.59)."
        }
      ],
      "credit": {
        "title": "Visión de crédito",
        "text": [
          "Al 27 de septiembre de 2026, J&J tenía $44,651 millones de deuda con intereses y $17,228 millones de caja y valores negociables, así que su deuda neta era de $27,423 millones. La liquidez incluye además una línea de crédito comprometida de $12,500 millones que vence en junio de 2027.",
          "Los puntos de presión a corto plazo son $5,600 millones de papel comercial y $3,252 millones de otra deuda con vencimiento a 12 meses, en conjunto 0.51 veces la caja y los valores, y $9,900 millones de pagos conocidos por talco y opioides. La cobertura de intereses, el apalancamiento y el flujo de caja están dentro del rango AAA de la tabla de puntuación del modelo, en línea con la calificación AAA de J&J."
        ],
        "table": {
          "caption": "Apalancamiento, cobertura y flujo de caja",
          "unit": "veces, porcentaje y millones de US$; 2026–2027 son proyecciones",
          "head": [
            "Métrica",
            "2023",
            "2024",
            "2025",
            "2026F",
            "2027F"
          ],
          "rows": [
            [
              "Deuda bruta / EBITDA operativo",
              "1.0x",
              "1.3x",
              "1.5x",
              "1.3x",
              "1.2x"
            ],
            [
              "Deuda neta / EBITDA operativo",
              "0.2x",
              "0.4x",
              "0.8x",
              "0.8x",
              "0.6x"
            ],
            [
              "Beneficio operativo / intereses",
              "27.5x",
              "27.6x",
              "26.0x",
              "25.5x",
              "25.6x"
            ],
            [
              "Flujo de caja libre / deuda",
              "62.2%",
              "54.2%",
              "41.1%",
              "46.9%",
              "53.5%"
            ],
            [
              "Flujo de caja libre (millones de US$)",
              "18,248",
              "19,842",
              "19,698",
              "20,936",
              "22,833"
            ]
          ],
          "source": "Fuente: libro de Excel del proyecto, pestaña Credit Analysis. El EBITDA operativo es el beneficio operativo antes de otras partidas más depreciación y amortización: una medida analítica, no una cifra ajustada por agencias."
        }
      },
      "methods": [
        "Proyección a cinco años, 2026–2030, del estado de resultados, el balance y el flujo de caja, construida a partir de los resultados reportados de los ejercicios 2021–2025 y de una proyección de ventas de arriba hacia abajo: economía, industria y empresa.",
        "Flujo de caja libre para la empresa descontado con un WACC del 7.53%: un costo del capital propio del 7.73% según el CAPM (bono del Tesoro a 10 años del 4.92%, beta ajustada de 0.47 y prima de riesgo de mercado del 6%) y un costo de la deuda antes de impuestos del 5.29%, el rendimiento del bono 2035 de J&J, con un crecimiento del 2.0% después de 2030.",
        "Los $9.0 mil millones de pagos por talco y los $0.9 mil millones por opioides informados en el tercer trimestre de 2026 se tratan como deuda; su calendario es un supuesto de la analista.",
        "Contrastes: flujo de caja para el accionista, un modelo de descuento de dividendos, medianas de múltiplos de siete farmacéuticas comparables, una suma de las partes, escenarios pesimista, base y optimista, una tabla de sensibilidad y una simulación de Monte Carlo de 1,000 escenarios.",
        "Planificación financiera: fondos adicionales necesarios (AFN), crecimiento sostenible e interno, y la elección entre financiación con deuda o con acciones.",
        "Crédito: apalancamiento, cobertura y flujo de caja libre por año, liquidez y vencimientos según el 10-Q del tercer trimestre de 2026, y rendimiento, spread, duración y convexidad de cuatro bonos en USD."
      ],
      "tables": [
        {
          "caption": "Valor por acción según el método",
          "unit": "US$ por acción; precio de cierre de $270.47 el 20 de noviembre de 2026",
          "head": [
            "Método",
            "Valor por acción"
          ],
          "rows": [
            [
              "DCF, escenario base",
              "183.38"
            ],
            [
              "Precio objetivo a 12 meses",
              "191.77"
            ],
            [
              "Escenarios del DCF, pesimista / optimista",
              "154.85 / 207.47"
            ],
            [
              "Flujo de caja para el accionista",
              "187.20"
            ],
            [
              "P/E proyectado, mediana de las farmacéuticas comparables",
              "174.85"
            ],
            [
              "Suma de las partes (EV/ventas)",
              "174.28"
            ],
            [
              "EV/EBITDA, mediana de las farmacéuticas comparables",
              "167.44"
            ],
            [
              "Modelo de descuento de dividendos",
              "162.43"
            ],
            [
              "Monte Carlo, mediana de 1,000 escenarios",
              "183.22"
            ]
          ],
          "highlightRow": 0,
          "source": "Fuente: libro de Excel del proyecto, pestañas Summary, Valuation, Scenarios y Monte Carlo."
        },
        {
          "caption": "Bonos en USD de J&J: rendimiento, spread y duración",
          "unit": "precios por cada $100 de nominal; cotizaciones del 19–20 de noviembre de 2026",
          "head": [
            "Bono",
            "Precio limpio",
            "Rendimiento",
            "Tesoro",
            "Spread (pb)",
            "Duración mod."
          ],
          "rows": [
            [
              "1.30% con vencimiento en 2030",
              "87.73",
              "4.90%",
              "4.67%",
              "22.9",
              "3.59"
            ],
            [
              "4.85% con vencimiento en 2032",
              "98.78",
              "5.11%",
              "4.87%",
              "24.4",
              "4.55"
            ],
            [
              "5.00% con vencimiento en 2035",
              "98.07",
              "5.29%",
              "4.98%",
              "30.7",
              "6.62"
            ],
            [
              "5.25% con vencimiento en 2054",
              "91.68",
              "5.86%",
              "5.41%",
              "45.5",
              "13.52"
            ]
          ],
          "source": "Fuente: libro de Excel del proyecto, pestaña Bond Spreads. Precios: indicaciones de Börse Stuttgart (2030) y BondTerminal (2032, 2035, 2054); Tesoro: Daily Treasury Par Yield Curve Rates."
        }
      ],
      "risks": [
        "El valor terminal es el 81% del valor de la empresa, así que el valor depende del WACC y del crecimiento a largo plazo: con un WACC de entre el 6.53% y el 8.53% y un crecimiento de entre el 1% y el 3%, el DCF va de $135.12 a $286.14, y solo 1 de 25 combinaciones alcanza el precio.",
        "La beta es una estimación ajustada (Blume), porque la beta de regresión de J&J, de 0.20, es imprecisa (rango del 95% de −0.09 a 0.50). Con la beta de regresión, el valor sería de $256.26 y la recomendación, Mantener.",
        "Los precios de los bonos son indicaciones públicas fechadas, no operaciones confirmadas en TRACE, y los bonos son rescatables anticipadamente.",
        "El calendario de los pagos pendientes por talco y opioides es un supuesto, y la proyección mantiene DePuy Synthes dentro de J&J."
      ],
      "downloadsTitle": "Informe y modelo",
      "downloads": [
        {
          "label": "Informe (PDF)",
          "file": "JNJ_Equity_Research_Report.pdf",
          "ready": true
        },
        {
          "label": "Modelo de Excel",
          "file": "JNJ_Valuation_Model.xlsx",
          "ready": true
        }
      ]
    },
    {
      "slug": "elf-waldencast",
      "logos": [
        "elf",
        "waldencast"
      ],
      "thumb": "merger",
      "company": "e.l.f. Beauty / Waldencast",
      "title": "Adquisición e.l.f. Beauty / Waldencast",
      "logo": "",
      "status": "Completed",
      "kind": "Análisis académico de M&A · transacción hipotética",
      "question": "¿Debería e.l.f. Beauty adquirir Waldencast a $1.485 por acción económica?",
      "summary": "Un caso de adquisición desde el lado comprador: modelos de tres estados financieros para ambas empresas y el grupo combinado, financiación, sinergias y una valoración de la operación por flujos de caja incrementales.",
      "meta": [
        [
          "Fecha del análisis",
          "Abril de 2026 (actualizado en noviembre de 2026)"
        ],
        [
          "Base",
          "Caso de referencia hipotético, ejercicio 2025"
        ],
        [
          "Curso",
          "Mergers & Acquisitions, Hult International Business School"
        ],
        [
          "Mi rol",
          "Proyecto individual: modelo, análisis e informe"
        ],
        [
          "Unidades",
          "Millones de US$ salvo indicación"
        ]
      ],
      "conclusion": "No seguir adelante a $1.485 por acción económica. Con una tasa mínima de rentabilidad del 11.8%, la adquisición tiene un valor actual neto de ($40.3) millones y una tasa interna de retorno del 9.1%. Sin cambiar los supuestos operativos y de financiación, el precio de equilibrio de la operación es de unos $1.176 por acción.",
      "implication": "Las marcas de Waldencast, Milk Makeup y Obagi Medical, encajan con la distribución de e.l.f., pero el precio de compra, la refinanciación de la deuda y los costos de integración absorben el valor que aportan. Un consejo solo debería reabrir la negociación con un precio menor, un pago a los acreedores confirmado y un plan operativo financiado.",
      "context": "Es un caso de referencia hipotético basado en los informes del ejercicio 2025. Excluye la posterior adquisición de rhode por e.l.f. y mantiene Obagi, que Waldencast vendió en julio de 2026, así que hoy no es una transacción ejecutable.",
      "methods": [
        "Proyecciones de tres estados financieros para e.l.f., Waldencast y la empresa combinada, 2026–2030.",
        "El valor de la operación se mide como el flujo de caja libre no apalancado combinado menos el flujo de caja libre de e.l.f. por separado, descontado al 11.8% con un crecimiento terminal del 2.0%.",
        "Financiación: $292.5 millones de nueva deuda sénior al 7.6% (supuesto de 4.0% para el bono del Tesoro a cinco años, más un ajuste de swap de 60 pb y un spread de 300 pb) y $75.0 millones de caja de e.l.f.",
        "Las sinergias son estimaciones de la analista: sinergias de ingresos que suben de $10 millones en 2026 a $50 millones al año desde 2028, ahorros de SG&A de $3 millones a $9 millones y ahorros en compras de $2.5 millones a $7.5 millones.",
        "Presupuesto de integración de $20.4 millones (7.5% de los ingresos de la empresa objetivo) y honorarios de asesoría del 1.5% de la contraprestación en acciones, ambos registrados como gasto."
      ],
      "findings": [
        {
          "head": "El problema es el precio, no la estrategia.",
          "text": "Los flujos de caja incrementales respaldan unos $1.176 por acción, aproximadamente un 21% por debajo de la oferta de $1.485."
        },
        {
          "head": "La acreción llega tarde y no recupera el valor.",
          "text": "El beneficio por acción cae un 31.4% en 2026 y un 10.9% en 2027 antes de volverse acretivo en 2028. La acreción posterior no compensa el VAN negativo."
        },
        {
          "head": "El servicio de la deuda es manejable, pero más ajustado que en la industria.",
          "text": "El EBITDA cubre los intereses 5.6 veces en 2026, frente a una media de 10.4 veces en la industria usada como referencia."
        }
      ],
      "credit": {
        "title": "Visión de crédito",
        "text": [
          "La operación añade $292.5 millones de nueva deuda sénior al 7.6%. En 2026, la deuda pro forma es 2.6 veces el EBITDA, por encima de la media de 2.2 veces de las empresas de productos para el hogar, y el EBITDA cubre los intereses 5.6 veces, frente a 10.4 veces en la industria. A valor contable, la deuda es el 39.4% del capital, por debajo de la media de la industria del 51.1%.",
          "Las amortizaciones programadas llevan el apalancamiento por debajo de la media de la industria desde 2027 y la cobertura por encima de ella en 2030, cuando el modelo repaga toda la deuda. Para un prestamista, el punto de presión es 2026–2027, cuando la cobertura es de 5.6 a 7.1 veces."
        ],
        "table": {
          "caption": "Apalancamiento y cobertura pro forma, e.l.f. Beauty + Waldencast",
          "unit": "veces y porcentaje; 2026–2030 son proyecciones",
          "head": [
            "Métrica",
            "2026P",
            "2027P",
            "2028P",
            "2029P",
            "2030P",
            "Industria"
          ],
          "rows": [
            [
              "Deuda total / EBITDA",
              "2.6x",
              "2.0x",
              "1.6x",
              "1.4x",
              "0.0x",
              "2.2x"
            ],
            [
              "EBITDA / gasto por intereses",
              "5.6x",
              "7.1x",
              "9.0x",
              "10.2x",
              "11.6x",
              "10.4x"
            ],
            [
              "Deuda total / capital total (valor contable)",
              "39.4%",
              "35.0%",
              "30.4%",
              "26.3%",
              "0.0%",
              "51.1%"
            ]
          ],
          "source": "Fuente: modelo de Excel, N BS filas 37 y 50 y N IS filas 25 y 48 (cobertura y deuda sobre capital también en Summary, filas 57–61). Industria: Damodaran, Debt Fundamentals by Sector (US), Household Products, enero de 2026."
        }
      },
      "risks": [
        "La recuperación de Waldencast es un supuesto: el SG&A en efectivo baja del 73% al 67% de las ventas, un resultado que la empresa aún no ha demostrado.",
        "Las sinergias y los costos de integración son estimaciones que requieren validación operativa.",
        "La prima por prepago de $30.3 millones sobre la deuda de Waldencast y el pago a los acreedores no están confirmados.",
        "Las tasas de interés y los retornos exigidos son supuestos declarados, no cotizaciones de mercado en vivo; la tasa impositiva combinada del 25% es una aproximación.",
        "La asignación del precio de compra es provisional: $150 millones de intangibles adquiridos y $179.5 millones de plusvalía."
      ],
      "tables": [
        {
          "caption": "Fuentes y usos de fondos al cierre",
          "unit": "Millones de US$",
          "head": [
            "",
            "US$ m"
          ],
          "rows": [
            [
              "Fuentes",
              ""
            ],
            [
              "Nueva deuda sénior",
              "292.5"
            ],
            [
              "Caja de e.l.f.",
              "75.0"
            ],
            [
              "Caja no restringida de Waldencast",
              "30.4"
            ],
            [
              "Total de fuentes",
              "397.9"
            ],
            [
              "Usos",
              ""
            ],
            [
              "Contraprestación en acciones ($1.485 × 128.26 millones de acciones)",
              "190.5"
            ],
            [
              "Refinanciación de la deuda de Waldencast, costos de liquidación y honorarios de asesoría",
              "207.4"
            ],
            [
              "Total de usos",
              "397.9"
            ]
          ],
          "groupRows": [
            0,
            5
          ],
          "totalRows": [
            4,
            8
          ],
          "source": "Fuente: modelo de la autora, pestaña Summary. Supuestos de la analista para una transacción hipotética."
        },
        {
          "caption": "Valoración de la adquisición",
          "unit": "",
          "head": [
            "Medida",
            "Valor"
          ],
          "rows": [
            [
              "Inversión empresarial, neta de la caja de la empresa objetivo",
              "$367.5 m"
            ],
            [
              "Tasa mínima de rentabilidad",
              "11.8%"
            ],
            [
              "Valor actual neto",
              "($40.3 m)"
            ],
            [
              "Tasa interna de retorno",
              "9.1%"
            ],
            [
              "Precio de oferta de equilibrio (derivado del modelo)",
              "≈ $1.176"
            ],
            [
              "EBITDA / intereses, 2026 (media de la industria 10.4x)",
              "5.6x"
            ]
          ],
          "source": "Fuente: modelo de la autora, pestañas Summary y Valuation. Las proyecciones y las tasas son supuestos de la analista."
        }
      ],
      "chart": {
        "type": "bars",
        "title": "Acreción / (dilución) del BPA para los accionistas de e.l.f.",
        "unit": "%",
        "period": "Proyección, 2026–2030",
        "labels": [
          "2026",
          "2027",
          "2028",
          "2029",
          "2030"
        ],
        "values": [
          -31.4,
          -10.9,
          10.5,
          13,
          15.3
        ],
        "format": "pct1",
        "source": "Fuente: modelo de la autora, pestaña Summary. Proyección con supuestos de la analista."
      },
      "downloads": [
        {
          "label": "Informe (PDF)",
          "file": "ELF_Waldencast_MA_Report.pdf",
          "ready": false
        },
        {
          "label": "Modelo de Excel",
          "file": "ELF_Waldencast_MA_Model.xlsx",
          "ready": true
        }
      ]
    },
    {
      "slug": "gaming-corp",
      "logos": [
        "midnight"
      ],
      "thumb": "venture",
      "company": "Midnight Gaming Corporation",
      "title": "Modelo de valoración de Gaming Corp.",
      "logo": "",
      "status": "Completed",
      "kind": "Valoración académica de venture capital · empresa real, informes públicos",
      "question": "¿Puede Midnight Gaming Corporation levantar financiación de venture capital en condiciones que cumplan los retornos que exigen los inversores?",
      "summary": "Una valoración de venture capital de una empresa en etapa temprana de videojuegos, eventos y publicidad digital que solicitó salir a bolsa: proyecciones, DCF, método de venture capital y viabilidad de la financiación.",
      "meta": [
        [
          "Fecha del análisis",
          "20 de diciembre de 2025"
        ],
        [
          "Base",
          "Caso de referencia 2025; proyección 2025–2030; salida a finales de 2030"
        ],
        [
          "Curso",
          "Venture Capital, Hult International Business School"
        ],
        [
          "Mi rol",
          "Proyecto individual: modelo, análisis e informe"
        ],
        [
          "Unidades",
          "US$ salvo indicación"
        ]
      ],
      "conclusion": "Posponer la inversión. La financiación propuesta no es viable: para que cinco rondas de financiación obtengan sus retornos exigidos del 20%–40%, los inversores necesitarían en conjunto el 2,911% de la empresa en la salida, muy por encima del 100%. Aun si los nuevos inversores recibieran todo el capital en la salida, su retorno conjunto sería de −32.6% al año.",
      "implication": "No debería acordarse ningún precio hasta que la dirección presente un plan que alcance antes un flujo de caja positivo, pruebas de una economía unitaria rentable y saldos con partes relacionadas confirmados.",
      "context": "Midnight Gaming es un holding de Delaware que desarrolla videojuegos, eventos en vivo y publicidad digital, y presentó un registro Form S-1 en 2025. Sus ingresos reportados en 2024 fueron $10,705 y su pérdida neta, $406,593. Las adquisiciones propuestas, entre ellas Oshkosh Arena y TGS Esports, se excluyen hasta que estén financiadas.",
      "methods": [
        "Proyección de tres estados financieros para 2025–2030 con escenarios pesimista, base y optimista.",
        "Flujo de caja libre para la empresa y para el accionista, ambos descontados al 18.3%: una tasa libre de riesgo del 4.5% más una prima de mercado del 5.5% multiplicada por una beta desapalancada de comparables de 0.6863, más una prima de empresa privada del 10% (probada entre el 6% y el 14%).",
        "Salida a 0.2008x EV/ingresos a finales de 2030, porque el flujo de caja del año terminal sigue siendo negativo y una perpetuidad no tendría sentido.",
        "Método de venture capital con retornos exigidos de 20%–40% por ronda, contrastado con siete comparables cotizados.",
        "Deuda heredada de $393,500 e intereses devengados de $174,944, que se suponen liquidados al inicio; toda la financiación posterior es capital."
      ],
      "findings": [
        {
          "head": "El crecimiento llega; la rentabilidad, apenas.",
          "text": "Los ingresos suben de $91,679 en 2025 a $1,017,124 en 2030, pero el beneficio operativo solo es positivo el último año, con $13,037."
        },
        {
          "head": "El dinero que entra supera con creces el valor que sale.",
          "text": "El plan necesita $1,495,576 de nuevo capital, mientras que el valor del capital en la salida a finales de 2030 es de $254,258, casi seis veces menos."
        },
        {
          "head": "El resultado se mantiene en todos los escenarios.",
          "text": "El valor del capital por DCF es negativo incluso en el escenario optimista, con ($534,116), y el retorno conjunto de los inversores sigue siendo negativo, −4.9%. En el escenario base, el valor del capital solo es positivo con una salida de unas 2.8x los ingresos, más del doble del comparable más alto."
        }
      ],
      "risks": [
        "Las proyecciones de ingresos son agresivas y aún no están respaldadas por contratos firmados con clientes.",
        "Un pagaré con partes relacionadas constituye la mayor parte de los activos reportados; la valoración supone que no se recupera.",
        "No se actualizaron los precios ni las betas de los comparables; la prima de empresa privada del 10% es una estimación propia.",
        "El S-1 muestra inconsistencias en el principal del pagaré que deben confirmarse.",
        "Una ilustración aparte de compra apalancada (LBO) a partir de 2030 no es el retorno de la inversión de venture capital actual."
      ],
      "tables": [
        {
          "caption": "Resultados por escenario",
          "unit": "US$",
          "head": [
            "Escenario",
            "Valor del capital por DCF",
            "Nuevo capital necesario",
            "Capital en la salida, finales de 2030",
            "TIR conjunta de VC"
          ],
          "rows": [
            [
              "Pesimista",
              "(1,223,556)",
              "2,108,971",
              "156,798",
              "−54.3%"
            ],
            [
              "Base",
              "(975,191)",
              "1,495,576",
              "254,258",
              "−32.6%"
            ],
            [
              "Optimista",
              "(534,116)",
              "1,160,341",
              "893,974",
              "−4.9%"
            ]
          ],
          "highlightRow": 1,
          "source": "Fuente: modelo de la autora; escenarios pesimista y optimista obtenidos con el selector de escenarios del modelo (pestaña Review). Proyecciones con supuestos de la analista."
        },
        {
          "caption": "Puente del DCF, escenario base",
          "unit": "US$",
          "head": [
            "",
            "US$"
          ],
          "rows": [
            [
              "Valor actual del flujo de caja libre proyectado",
              "(827,341)"
            ],
            [
              "Valor actual del valor de salida",
              "74,615"
            ],
            [
              "Menos: deuda e intereses, netos de la caja inicial",
              "(222,465)"
            ],
            [
              "Valor del capital por DCF",
              "(975,191)"
            ]
          ],
          "totalRows": [
            3
          ],
          "source": "Fuente: modelo de la autora, pestaña DCF Model. Un valor negativo significa que el plan no sostiene un precio positivo al retorno exigido; no es un importe que pagarían los accionistas."
        }
      ],
      "chart": {
        "type": "pairs",
        "title": "Ingresos y beneficio operativo (EBIT)",
        "unit": "Miles de US$",
        "period": "2023–2024 reportado; 2025–2030 proyección (escenario base)",
        "labels": [
          "2023",
          "2024",
          "2025",
          "2026",
          "2027",
          "2028",
          "2029",
          "2030"
        ],
        "forecastFrom": 2,
        "series": [
          {
            "name": "Ingresos",
            "values": [
              0,
              10.7,
              91.7,
              162.4,
              287.7,
              509.7,
              903,
              1017.1
            ]
          },
          {
            "name": "EBIT",
            "values": [
              -267.9,
              -373.4,
              -315.3,
              -315.2,
              -292.1,
              -201.8,
              -32.2,
              13
            ]
          }
        ],
        "format": "num1",
        "source": "Fuentes: Form S-1 de Midnight Gaming (2023–2024); modelo de la autora, pestaña Financial Statements Forecasts (2025–2030)."
      },
      "downloads": [
        {
          "label": "Informe (PDF)",
          "file": "Midnight_Gaming_Venture_Report.pdf",
          "ready": false
        },
        {
          "label": "Modelo de Excel",
          "file": "Midnight_Gaming_Venture_Model.xlsx",
          "ready": true
        }
      ]
    }
  ]
};
