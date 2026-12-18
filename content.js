/*
  SITE CONTENT: the one file to edit.

  - To change text, edit it here. Every page reads from this file.
  - To add a project: copy one object inside `projects`, give it a new `slug`,
    then copy any project .html file at the site root and change its
    data-project attribute to the new slug (see README.md).
  - Figures: type them exactly as they appear in the source file, and keep
    the `source` note under each table or chart.
  - `preview: true` shows placeholders for missing items (private preview).
    Set it to `false` before publishing: unfinished items are then hidden.
*/
window.SITE = {
  preview: false,
  showThumbs: false,   // project illustrations on the list pages; switch on once approved
  heroPhoto: { src: "https://images.unsplash.com/photo-1764131648259-eda1d4bcfe0a", position: "center 55%" },   // Boston skyline behind the name on the home page
  photoCredits: "Boston skyline photo by Yilei (Jerry) Bao on Unsplash.",

  person: {
    name: "Eva Perrone",
    title: "Investment Research & Financial Analysis",
    email: "evaperroneg@icloud.com",
    linkedin: "https://www.linkedin.com/in/eva-angelina-perrone-guzman-611ba4255/",
    cv: { en: "Eva_Perrone_CV.pdf", es: "Eva_Perrone_CV_Espanol.pdf", ready: true }
  },

  intro: [
    "I am finishing a BBA in Finance and Marketing at Hult International Business School (December 2026). In summer 2026 I interned in Treasury at the Central Bank of the Dominican Republic, where I analyzed Johnson & Johnson’s credit and its bond spreads over U.S. Treasuries.",
    "My work looks at what a company earns, what it owes, and what its debt and equity are worth."
  ],

  about: {
    paragraphs: [
      "I am completing a Bachelor of Business Administration at Hult International Business School in Boston, with majors in Finance and Marketing, in December 2026. My coursework covers financial markets and institutions, asset valuation, corporate finance, financial reporting and mergers and acquisitions, together with statistics, regression and data analysis in Python and SQL.",
      "From June to August 2026 I was a Treasury intern at the Central Bank of the Dominican Republic, rotating through International Reserves, Risk, and Monetary & FX Operations. I developed and presented a counterparty credit analysis of Johnson & Johnson, benchmarked against Merck and Pfizer, and analyzed its bond spreads over U.S. Treasuries on the Bloomberg Terminal.",
      "That work shaped my interests: research that connects a company’s fundamentals with how markets price its debt and equity. I am focused on fixed income, credit research and equity research."
    ],
    facts: [
      ["Education", "BBA, Majors in Finance and Marketing, Hult International Business School, December 2026"],
      ["Experience", "Treasury Intern, Banco Central de la República Dominicana, June–August 2026"],
      ["Tools", "Excel, Bloomberg Terminal, Python, SQL, PowerPoint"],
      ["Certification", "Bloomberg Market Concepts (BMC)"],
      ["Languages", "English (fluent), Spanish (native), Italian and French (intermediate)"]
    ]
  },

  analytics: {
    kicker: "Statistics and data analysis",
    title: "Business Analytics",
    teaser: "statistics and data-analysis projects from my analytics coursework.",
    intro: [
      "Statistics and data-analysis projects from my analytics coursework at Hult, revised so that every result can be traced to the data.",
      "They show the quantitative side of my finance work: testing a hypothesis, choosing methods that suit skewed data, and saying how much a result does and does not explain."
    ],
    projects: [
      /* ------------------------------------------------------------------ */
      {
        slug: "airbnb-barcelona",
        logos: ["airbnb"],
        thumb: "listing",
        company: "Inside Airbnb, Barcelona",
        title: "Predicting Airbnb Prices in Barcelona",
        logo: "",
        status: "Completed",
        kind: "Academic team project · Python · updated December 2026",
        question: "Which listing characteristics explain the price of an Airbnb in Barcelona, and can they predict it?",
        summary: "Data cleaning, exploratory analysis and linear regression in Python on 11,016 Barcelona listings, comparing four models.",
        meta: [
          ["Analysis date", "2024; updated December 2026"],
          ["Course", "To confirm"],
          ["Tools", "Python: pandas, scikit-learn, statsmodels, seaborn, matplotlib"],
          ["Data", "Inside Airbnb, Barcelona listings (18,321 listings, 22 variables)"]
        ],
        conclusion: "Listing features explain little of the price. Beds and bedrooms have the strongest correlation with price (0.24), and the minimum number of nights is the most significant variable in the regression, but the models explain only about 7% of the variation in price (R² ≈ 0.07).",
        implication: "Price depends mostly on factors that are not in the data, such as quality, amenities and exact location, and a few very expensive listings (up to 9,999 per night) dominate the errors. Adding neighbourhood and room type to the model, and modelling the logarithm of price, are the natural next steps.",
        context: "Inside Airbnb’s Barcelona file has 18,321 listings and 22 variables. After removing listings without a rating and the outliers, 11,016 listings remain, 97% of the rated listings.",
        chart: {
          type: "bars",
          title: "Average price by room type",
          unit: "average price per night",
          period: "11,016 listings",
          labels: ["Entire home/apt", "Hotel room", "Private room", "Shared room"],
          labelHead: "Room type",
          values: [141.2, 127.8, 80.0, 84.9],
          format: "num1",
          source: "Source: project notebook."
        },
        findings: [
          { head: "Bigger listings cost more, but the link is weak.", text: "Beds and bedrooms have the highest correlation with price, 0.24 each; rating has almost none (0.03)." },
          { head: "Entire homes are the most expensive.", text: "Entire homes average 141.2 per night and hotel rooms 127.8, against 80.0 for private rooms and 84.9 for shared rooms." },
          { head: "Minimum nights is the most significant variable.", text: "It has the lowest p-value in the regression. Holding the other variables constant, each extra required night goes with a price about 1.64 lower." },
          { head: "The models explain about 7% of price.", text: "R² is 0.070 for the full model and 0.069 after removing the four variables that were not significant, so the simpler model performs just as well." }
        ],
        methods: [
          "Cleaning: dropped identifiers, removed the 38% of listings without a rating, filled the remaining gaps with the mean and removed outliers while keeping 97% of the rows.",
          "Exploration: histograms, boxplots, a correlation matrix and scatterplots of each variable against price.",
          "Modelling: linear regression trained on 80% of the listings and tested on the other 20%, with variables selected by p-value, and the same models on min-max scaled data.",
          "Evaluation: MSE, RMSE, R² and residual analysis."
        ],
        tables: [
          {
            caption: "Model comparison on the test set",
            unit: "",
            head: ["Model", "Variables", "R²", "RMSE"],
            rows: [
              ["1. All numeric variables", "12", "0.070", "225.24"],
              ["2. Scaled data", "10", "0.069", "0.023 (scaled)"],
              ["3. Without non-significant variables", "8", "0.069", "225.32"],
              ["4. Scaled, without non-significant variables", "6", "0.068", "0.023 (scaled)"]
            ],
            source: "Source: project notebook."
          }
        ],
        risks: [
          "The data are a single snapshot of listings, so the models describe prices at that date rather than forecast future prices.",
          "Neighbourhood and room type, which matter for price, were left out of the regression because they are text variables.",
          "Prices are highly skewed (from 9 to 9,999) and the price outliers were kept, which inflates the errors.",
          "Missing values were filled with the mean, and listings without a rating were removed."
        ],
        downloadsTitle: "Notebook",
        downloads: [
          { label: "Python notebook (.ipynb)", file: "Airbnb_Barcelona_Price_Model.ipynb", ready: true }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        slug: "olympic-medals",
        logos: ["olympic"],
        thumb: "medal",
        company: "Olympic Games, 1896–2022",
        title: "Olympic Silver Medals and National Income",
        logo: "",
        status: "Completed",
        kind: "Academic statistics project · revised December 2026",
        question: "Do countries with a higher GDP per capita win more Olympic silver medals?",
        summary: "A hypothesis test in Excel on 119 countries: correlation, a two-sample t-test and a log-log regression, with a second test on education spending.",
        meta: [
          ["Analysis date", "2024; revised December 2026"],
          ["Course", "BAN 1 (Business Analytics), Hult International Business School"],
          ["My role", "Individual project: data preparation, tests and report"],
          ["Tools", "Excel: Power Query and worksheet formulas"],
          ["Data", "Olympic medal table, 1896–2022; GDP per capita (PPP); education spending, World Bank (2020)"]
        ],
        conclusion: "Supported, with a moderate effect. Countries with a higher GDP per capita have won more Olympic silver medals (Spearman ρ = 0.46, p < 0.001), but GDP per capita explains only 23% of the variation. Education spending shows a weak link (ρ = 0.28; R² = 0.10).",
        implication: "National income helps explain Olympic success but leaves most of it unexplained; population, team size and sports funding are likely to matter more. The revision also shows why each country must enter the data once: the 2024 version summed GDP per capita across Games and inflated the correlation from 0.39 to 0.75.",
        context: "Medal counts cover the Summer and Winter Games from 1896 to 2022. Each country enters once, with its total silver medals and a single GDP per capita (PPP) figure: 119 countries in the GDP test and 100 in the education test.",
        chart: {
          type: "pairs",
          title: "Median silver medals by quartile",
          unit: "silver medals",
          period: "countries ranked into quarters by GDP per capita (119) and by education spending (100)",
          labels: ["Lowest 25%", "Second 25%", "Third 25%", "Highest 25%"],
          labelHead: "Quartile",
          series: [
            { name: "GDP per capita quartiles", values: [1.0, 3.5, 8.0, 66.0] },
            { name: "Education spending quartiles", values: [2.0, 5.0, 24.0, 7.0] }
          ],
          format: "num1",
          source: "Source: project Excel workbook."
        },
        findings: [
          { head: "Richer countries win more, on average.", text: "Countries above the median GDP per capita have won 75.0 silver medals each on average, against 7.6 for the rest (Welch t-test, p < 0.001)." },
          { head: "The effect is moderate.", text: "In a log-log regression, a 10% higher GDP per capita goes with about 7.5% more silver medals, and the model explains 23% of the variation." },
          { head: "Education spending adds little.", text: "Pearson r = 0.18 is not significant (p = 0.072). Rank and log tests are significant but explain about 10% of the variation, and the pattern across quartiles is not consistent." },
          { head: "Correcting the data changed the answer.", text: "The 2024 pivot tables added GDP per capita once per Games, so Norway entered at 3,822,624 instead of 79,638. With one value per country, the correlation falls from 0.75 to 0.39." }
        ],
        methods: [
          "One row per country: total silver medals across all Games and a single GDP per capita or education figure.",
          "Pearson and Spearman correlations, a Welch two-sample t-test on a median split, and a regression of ln(silver medals + 1) on ln(GDP per capita); all tests two-tailed at the 5% level.",
          "Rank and log methods because both variables are strongly right-skewed: countries average 41.0 silver medals, but the median is 5.",
          "Every statistic is a worksheet formula laid out like Excel’s Analysis ToolPak output, so each result can be traced to the data."
        ],
        tables: [
          {
            caption: "Results by hypothesis",
            unit: "",
            head: ["Test", "H1: GDP per capita", "H2: Education spending"],
            rows: [
              ["Countries", "119", "100"],
              ["Pearson r (p-value)", "0.39 (<0.001)", "0.18 (0.072)"],
              ["Spearman ρ (p-value)", "0.46 (<0.001)", "0.28 (0.004)"],
              ["Log-log slope (p-value)", "0.76 (<0.001)", "1.56 (0.001)"],
              ["R² (log-log)", "0.23", "0.10"],
              ["Mean silver medals, above / at or below median", "75.0 / 7.6", "75.4 / 23.6"],
              ["Welch t-test p-value", "<0.001", "0.026"],
              ["Result", "Supported", "Weak"]
            ],
            highlightRow: 7,
            source: "Source: project Excel workbook."
          },
          {
            caption: "2024 version and revised version",
            unit: "",
            head: ["Measure", "2024", "Revised"],
            rows: [
              ["Countries, GDP test", "116", "119"],
              ["Largest GDP per capita value", "3,822,624", "112,045"],
              ["Correlation r, GDP per capita", "0.75", "0.39"],
              ["Countries, education test", "98", "100"],
              ["Correlation r, education", "0.66", "0.18"]
            ],
            source: "Source: 2024 course file and project Excel workbook."
          }
        ],
        risks: [
          "35 Olympic teams have no GDP figure, including China, Great Britain, Russia and South Korea, whose names differ between the datasets; together they hold 27% of all silver medals.",
          "The sample includes only countries that have won at least one medal, so it is not random.",
          "Medal totals span more than a century, while GDP per capita is a single recent figure whose source year was not recorded in the course file.",
          "Population, team size and sports funding are not in the data; the results are associations, not causes."
        ],
        downloadsTitle: "Report and workbook",
        downloads: [
          { label: "Report (PDF)", file: "Olympic_Medals_Hypothesis_Report.pdf", ready: true },
          { label: "Excel workbook", file: "Olympic_Medals_Hypothesis_Testing.xlsx", ready: true }
        ]
      }
    ]
  },

  projects: [
    /* ------------------------------------------------------------------ */
    {
      slug: "johnson-johnson",
      logos: ["jnj"],
      thumb: "health",
      company: "Johnson & Johnson",
      title: "Johnson & Johnson: Equity and Credit",
      logo: "",
      status: "Completed",
      kind: "Academic equity research and credit analysis",
      question: "What is Johnson & Johnson’s equity worth, and what do its leverage, cash flow and bond spreads say about its credit?",
      summary: "An equity research report and valuation model with a credit review: a top-down five-year forecast, a DCF checked against peers, cash flow to equity, dividends, scenarios and a Monte Carlo simulation, plus leverage, maturities and J&J bond spreads over Treasuries.",
      meta: [
        ["Status", "Final, December 2026"],
        ["Market data", "Close of 20 November 2026; balance sheet at 27 September 2026"],
        ["Course", "Corporate Finance, Hult International Business School"],
        ["My role", "Individual project: model, analysis and report"],
        ["Units", "US$ millions unless stated"]
      ],
      conclusion: "Sell. At the 20 November 2026 close of $270.47, the DCF gives an intrinsic value of $183.38 per share and a 12-month target price of $191.77. Including dividends, the expected total return is −27.0%. Every other method also values the shares below the price.",
      implication: "The credit is strong. In 2026, debt is 1.3 times operating EBITDA, operating profit covers interest 25.5 times and free cash flow equals 46.9% of debt, and J&J’s USD notes trade 22.9 to 45.5 basis points over Treasuries. The pressure points are $9,900 million of known talc and opioid payments and $5,600 million of commercial paper to refinance.",
      context: "2026 sales are the midpoint of management’s full-year guidance, $101.2 billion, of which nine months are reported. From 2027, each segment is forecast top-down: company volume, Medicare price negotiation and patent losses, and the effect of GDP and inflation. The forecast keeps DePuy Synthes, the orthopaedics business that J&J plans to separate.",
      chart: {
        type: "bars",
        title: "Value per share by method against the market price",
        unit: "US$ per share",
        period: "20 November 2026",
        labels: ["Market price", "DCF", "FCFE", "Forward P/E", "Sum of the parts", "EV/EBITDA", "Dividend model"],
        labelHead: "Method",
        values: [270.47, 183.38, 187.2, 174.85, 174.28, 167.44, 162.43],
        format: "num1",
        source: "Source: project Excel workbook, Summary tab. Peer multiples are medians of seven large drug companies."
      },
      findings: [
        {
          head: "The price needs more growth than J&J’s plan shows.",
          text: "With a 7.53% WACC and 2.0% growth after 2030, the DCF gives $183.38 per share, 32% below the price. The price implies 3.9% cash flow growth forever, and J&J trades at 19.7 times EBITDA against a median of 12.7 times for seven large drug companies."
        },
        {
          head: "Every method lands below the price.",
          text: "Free cash flow to equity gives $187.20, the dividend model $162.43, the median peer EV/EBITDA $167.44 and a sum of the parts $174.28. All three scenarios give Sell, and so do 89% of 1,000 Monte Carlo runs."
        },
        {
          head: "Growth slows as Medicare sets prices.",
          text: "After 7.4% in 2026, sales grow 5.5% to 5.9% a year to 2030: new medicines more than replace STELARA, while Medicare price negotiation takes about 2 points off medicine growth in 2027."
        },
        {
          head: "Debt is low for the cash J&J generates.",
          text: "Free cash flow equals 46.9% of debt in 2026, and with the scheduled repayments J&J holds more cash than debt by 2029. The long-term financial plan shows that growth needs no outside funds."
        },
        {
          head: "Long bonds carry the rate risk.",
          text: "A 100 basis-point rise in yields would lower the price of the 2054 note by 12.6%, against 3.5% for the 2030 note (modified duration 13.52 against 3.59)."
        }
      ],
      credit: {
        title: "Credit view",
        text: [
          "At 27 September 2026, J&J had $44,651 million of interest-bearing debt and $17,228 million of cash and marketable securities, so net debt was $27,423 million. Liquidity also includes a $12,500 million committed credit facility that expires in June 2027.",
          "The near-term pressure points are $5,600 million of commercial paper and $3,252 million of other debt due within 12 months, together 0.51 times cash and securities, and $9,900 million of known talc and opioid payments. Interest cover, leverage and cash flow are all within the AAA range of the model’s score card, consistent with J&J’s AAA rating."
        ],
        table: {
          caption: "Leverage, coverage and cash flow",
          unit: "times, percent and US$ millions; 2026–2027 are forecasts",
          head: ["Metric", "2023", "2024", "2025", "2026F", "2027F"],
          rows: [
            ["Gross debt / operating EBITDA", "1.0x", "1.3x", "1.5x", "1.3x", "1.2x"],
            ["Net debt / operating EBITDA", "0.2x", "0.4x", "0.8x", "0.8x", "0.6x"],
            ["Operating profit / interest", "27.5x", "27.6x", "26.0x", "25.5x", "25.6x"],
            ["Free cash flow / debt", "62.2%", "54.2%", "41.1%", "46.9%", "53.5%"],
            ["Free cash flow (US$ m)", "18,248", "19,842", "19,698", "20,936", "22,833"]
          ],
          source: "Source: project Excel workbook, Credit Analysis tab. Operating EBITDA is operating profit before other items plus depreciation and amortization: an analytical measure, not an agency-adjusted figure."
        }
      },
      methods: [
        "Five-year forecast, 2026–2030, of the income statement, balance sheet and cash flow, built from FY2021–2025 reported results and a top-down revenue build: economy, industry and company.",
        "Free cash flow to the firm discounted at a WACC of 7.53%: a cost of equity of 7.73% from CAPM (10-year Treasury 4.92%, adjusted beta 0.47, 6% market risk premium) and a pre-tax cost of debt of 5.29%, the yield on J&J’s 2035 note, with 2.0% growth after 2030.",
        "The $9.0 billion of talc and $0.9 billion of opioid payments disclosed in Q3 2026 are treated like debt; their timing is an analyst assumption.",
        "Cross-checks: free cash flow to equity, a dividend discount model, median multiples of seven drug peers, a sum of the parts, Bear, Base and Bull scenarios, a sensitivity grid and a 1,000-run Monte Carlo simulation.",
        "Financial planning: additional funds needed, sustainable and internal growth, and the choice between debt and equity financing.",
        "Credit: leverage, coverage and free cash flow by year, liquidity and maturities from the Q3 2026 10-Q, and yield, spread, duration and convexity for four USD notes."
      ],
      tables: [
        {
          caption: "Value per share by method",
          unit: "US$ per share; closing price $270.47 on 20 November 2026",
          head: ["Method", "Value per share"],
          rows: [
            ["DCF, base case", "183.38"],
            ["12-month target price", "191.77"],
            ["DCF scenarios, Bear / Bull", "154.85 / 207.47"],
            ["Free cash flow to equity", "187.20"],
            ["Forward P/E, median of drug peers", "174.85"],
            ["Sum of the parts (EV/sales)", "174.28"],
            ["EV/EBITDA, median of drug peers", "167.44"],
            ["Dividend discount model", "162.43"],
            ["Monte Carlo, median of 1,000 runs", "183.22"]
          ],
          highlightRow: 0,
          source: "Source: project Excel workbook, Summary, Valuation, Scenarios and Monte Carlo tabs."
        },
        {
          caption: "J&J USD notes: yield, spread and duration",
          unit: "prices per $100 face; quotes of 19–20 November 2026",
          head: ["Note", "Clean price", "Yield", "Treasury", "Spread (bp)", "Mod. duration"],
          rows: [
            ["1.30% due 2030", "87.73", "4.90%", "4.67%", "22.9", "3.59"],
            ["4.85% due 2032", "98.78", "5.11%", "4.87%", "24.4", "4.55"],
            ["5.00% due 2035", "98.07", "5.29%", "4.98%", "30.7", "6.62"],
            ["5.25% due 2054", "91.68", "5.86%", "5.41%", "45.5", "13.52"]
          ],
          source: "Source: project Excel workbook, Bond Spreads tab. Prices: Börse Stuttgart (2030) and BondTerminal (2032, 2035, 2054) indications; Treasury: Daily Treasury Par Yield Curve Rates."
        }
      ],
      risks: [
        "The terminal value is 81% of enterprise value, so the value depends on the WACC and long-term growth: across a WACC of 6.53% to 8.53% and growth of 1% to 3%, the DCF ranges from $135.12 to $286.14, and 1 of 25 combinations reaches the price.",
        "The beta is an adjusted (Blume) estimate because J&J’s regression beta of 0.20 is imprecise (95% range −0.09 to 0.50). With the regression beta, the value would be $256.26 and the rating Hold.",
        "Bond prices are dated public indications, not transaction-confirmed TRACE trades, and the notes are callable.",
        "The timing of the remaining talc and opioid payments is an assumption, and the forecast keeps DePuy Synthes inside J&J."
      ],
      downloadsTitle: "Report and model",
      downloads: [
        {
          label: "Report (PDF)",
          file: "JNJ_Equity_Research_Report.pdf",
          ready: true
        },
        {
          label: "Excel model",
          file: "JNJ_Valuation_Model.xlsx",
          ready: true
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "elf-waldencast",
      logos: ["elf", "waldencast"],
      thumb: "merger",
      company: "e.l.f. Beauty / Waldencast",
      title: "e.l.f. Beauty / Waldencast Acquisition",
      logo: "",               // e.g. "elf-waldencast.svg" once supplied
      status: "Completed",
      kind: "Academic M&A analysis · hypothetical transaction",
      question: "Should e.l.f. Beauty acquire Waldencast at $1.485 per economic share?",
      summary: "A buy-side acquisition case: three-statement models for both companies and the combined group, financing, synergies and an incremental-cash-flow valuation of the deal.",
      meta: [
        ["Analysis date", "April 2026 (updated November 2026)"],
        ["Basis", "Hypothetical FY2025 reference case"],
        ["Course", "Mergers & Acquisitions, Hult International Business School"],
        ["My role", "Individual project: model, analysis and report"],
        ["Units", "US$ millions unless stated"]
      ],
      conclusion: "Do not proceed at $1.485 per economic share. At the 11.8% hurdle rate the acquisition has a net present value of ($40.3) million and an internal rate of return of 9.1%. With operating and financing assumptions unchanged, the price at which the deal breaks even is about $1.176 per share.",
      implication: "Waldencast’s brands, Milk Makeup and Obagi Medical, fit e.l.f.’s distribution, but the purchase price, debt refinancing and integration costs absorb the value they add. A board should reopen talks only with a lower price, a confirmed lender payoff and a funded operating plan.",
      context: "This is a hypothetical reference case built on FY2025 filings. It excludes e.l.f.’s later acquisition of rhode and keeps Obagi, which Waldencast sold in July 2026, so it is not an executable transaction today.",
      methods: [
        "Three-statement forecasts for e.l.f., Waldencast and the combined company, 2026–2030.",
        "Deal value measured as combined unlevered free cash flow minus e.l.f.’s standalone free cash flow, discounted at 11.8% with 2.0% terminal growth.",
        "Financing: $292.5 million of new senior debt at 7.6% (4.0% five-year Treasury assumption plus a 60 bp swap adjustment and a 300 bp spread) and $75.0 million of e.l.f. cash.",
        "Synergies are analyst estimates: revenue synergies rising from $10 million in 2026 to $50 million a year from 2028, SG&A savings from $3 million to $9 million, and procurement savings from $2.5 million to $7.5 million.",
        "Integration budget of $20.4 million (7.5% of target revenue) and advisory fees of 1.5% of equity consideration, both expensed."
      ],
      findings: [
        { head: "The price is the problem, not the strategy.", text: "The incremental cash flows support about $1.176 per share, roughly 21% below the $1.485 offer." },
        { head: "Accretion arrives late and does not repair value.", text: "Earnings per share fall 31.4% in 2026 and 10.9% in 2027 before turning accretive in 2028. Later accretion does not offset the negative NPV." },
        { head: "Debt service is manageable but tighter than the industry.", text: "EBITDA covers interest 5.6 times in 2026, against a 10.4 times industry average used as a benchmark." }
      ],
      credit: {
        title: "Credit view",
        text: [
          "The deal adds $292.5 million of new senior debt at 7.6%. In 2026, pro forma debt is 2.6 times EBITDA, above the 2.2 times average for household products companies, and EBITDA covers interest 5.6 times, against 10.4 times for the industry. Measured at book value, debt is 39.4% of capital, below the 51.1% industry average.",
          "Scheduled repayments bring leverage below the industry average from 2027 and coverage above it by 2030, when the model repays all debt. For a lender, the pressure point is 2026–2027, when coverage is 5.6 to 7.1 times."
        ],
        table: {
          caption: "Pro forma leverage and coverage, e.l.f. Beauty + Waldencast",
          unit: "times and percent; 2026–2030 are forecasts",
          head: ["Metric", "2026P", "2027P", "2028P", "2029P", "2030P", "Industry"],
          rows: [
            ["Total debt / EBITDA", "2.6x", "2.0x", "1.6x", "1.4x", "0.0x", "2.2x"],
            ["EBITDA / interest expense", "5.6x", "7.1x", "9.0x", "10.2x", "11.6x", "10.4x"],
            ["Total debt / total capital (book value)", "39.4%", "35.0%", "30.4%", "26.3%", "0.0%", "51.1%"]
          ],
          source: "Source: Excel model, N BS rows 37 and 50 and N IS rows 25 and 48 (coverage and debt to capital also on Summary rows 57–61). Industry: Damodaran, Debt Fundamentals by Sector (US), Household Products, January 2026."
        }
      },
      risks: [
        "Waldencast’s recovery is an assumption: cash SG&A falls from 73% to 67% of sales, a result the company has not yet shown.",
        "Synergies and integration costs are estimates that need operational validation.",
        "The $30.3 million prepayment premium on Waldencast’s debt and the lender payoff are unconfirmed.",
        "Interest rates and required returns are stated assumptions, not live market quotes; the 25% blended tax rate is an approximation.",
        "The purchase price allocation is provisional: $150 million of acquired intangibles and $179.5 million of goodwill."
      ],
      tables: [
        {
          caption: "Sources and uses of funds at closing",
          unit: "US$ millions",
          head: ["", "US$ m"],
          rows: [
            ["Sources", ""],
            ["New senior debt", "292.5"],
            ["e.l.f. cash", "75.0"],
            ["Waldencast unrestricted cash", "30.4"],
            ["Total sources", "397.9"],
            ["Uses", ""],
            ["Equity consideration ($1.485 × 128.26 million shares)", "190.5"],
            ["Refinancing of Waldencast debt, settlement costs and advisory fees", "207.4"],
            ["Total uses", "397.9"]
          ],
          groupRows: [0, 5], totalRows: [4, 8],
          source: "Source: author’s model, Summary tab. Analyst assumptions for a hypothetical transaction."
        },
        {
          caption: "Acquisition valuation",
          unit: "",
          head: ["Measure", "Value"],
          rows: [
            ["Enterprise investment, net of target cash", "$367.5 m"],
            ["Hurdle rate", "11.8%"],
            ["Net present value", "($40.3 m)"],
            ["Internal rate of return", "9.1%"],
            ["Break-even offer price (model-derived)", "≈ $1.176"],
            ["EBITDA / interest, 2026 (industry average 10.4x)", "5.6x"]
          ],
          source: "Source: author’s model, Summary and Valuation tabs. Forecasts and rates are analyst assumptions."
        }
      ],
      chart: {
        type: "bars",
        title: "EPS accretion / (dilution) to e.l.f. shareholders",
        unit: "%",
        period: "Forecast, 2026–2030",
        labels: ["2026", "2027", "2028", "2029", "2030"],
        values: [-31.4, -10.9, 10.5, 13.0, 15.3],
        format: "pct1",
        source: "Source: author’s model, Summary tab. Forecast under analyst assumptions."
      },
      downloads: [
        { label: "Report (PDF)", file: "ELF_Waldencast_MA_Report.pdf", ready: false },
        { label: "Excel model", file: "ELF_Waldencast_MA_Model.xlsx", ready: true }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      slug: "gaming-corp",
      logos: ["midnight"],
      thumb: "venture",
      company: "Midnight Gaming Corporation",
      title: "Gaming Corp. Valuation Model",
      logo: "",
      status: "Completed",
      kind: "Academic venture valuation · real company, public filings",
      question: "Can Midnight Gaming Corporation raise venture funding on terms that meet investors’ required returns?",
      summary: "A venture valuation of an early-stage gaming, events and digital-advertising company that filed to go public: forecasts, DCF, venture-capital method and funding feasibility.",
      meta: [
        ["Analysis date", "December 20, 2025"],
        ["Basis", "2025 reference case; forecast 2025–2030; exit at end-2030"],
        ["Course", "Venture Capital, Hult International Business School"],
        ["My role", "Individual project: model, analysis and report"],
        ["Units", "US$ unless stated"]
      ],
      conclusion: "Defer investment. The proposed financing is not feasible: for five funding rounds to earn their 20%–40% required returns, investors would need a combined 2,911% of the company at exit, far above 100%. Even if new investors received all of the exit equity, their pooled return would be −32.6% a year.",
      implication: "No price should be agreed until management shows a plan that reaches positive cash flow sooner, evidence of profitable unit economics, and confirmed related-party balances.",
      context: "Midnight Gaming is a Delaware holding company developing gaming, live events and digital advertising, and it filed a Form S-1 registration statement in 2025. Reported 2024 revenue was $10,705 and the net loss was $406,593. Proposed acquisitions, including Oshkosh Arena and TGS Esports, are excluded until funded.",
      methods: [
        "Three-statement forecast for 2025–2030 with downside, base and upside cases.",
        "Free cash flow to the firm and to equity, both discounted at 18.3%: a 4.5% risk-free rate plus a 5.5% equity premium times a 0.6863 unlevered peer beta, plus a 10% private-company premium (tested from 6% to 14%).",
        "Exit at 0.2008x EV/revenue at end-2030, because terminal-year cash flow is still negative and a perpetuity would not be meaningful.",
        "Venture-capital method with round-by-round required returns of 20%–40%, cross-checked against seven listed peers.",
        "Legacy debt of $393,500 and accrued interest of $174,944 assumed settled at the start; all later funding is equity."
      ],
      findings: [
        { head: "Growth arrives, profit barely does.", text: "Revenue rises from $91,679 in 2025 to $1,017,124 in 2030, but operating profit turns positive only in the final year, at $13,037." },
        { head: "Money in far exceeds value out.", text: "The plan needs $1,495,576 of new equity, while equity value at the end-2030 exit is $254,258, nearly six times less." },
        { head: "The result holds in every case.", text: "DCF equity value is negative even in the upside case, at ($534,116), and the pooled investor return stays negative at −4.9%. In the base case, equity value turns positive only at an exit of about 2.8x revenue, more than twice the highest peer." }
      ],
      risks: [
        "Revenue forecasts are aggressive and not yet supported by signed customer contracts.",
        "A related-party note makes up most reported assets; the valuation assumes no recovery.",
        "Peer prices and betas were not refreshed; the 10% private-company premium is a judgment.",
        "The S-1 shows inconsistencies in the note principal that need confirmation.",
        "A separate leveraged-buyout illustration starting in 2030 is not the return on the current venture investment."
      ],
      tables: [
        {
          caption: "Results by case",
          unit: "US$",
          head: ["Case", "DCF equity value", "New equity needed", "Exit equity, end-2030", "Pooled VC IRR"],
          rows: [
            ["Downside", "(1,223,556)", "2,108,971", "156,798", "−54.3%"],
            ["Base", "(975,191)", "1,495,576", "254,258", "−32.6%"],
            ["Upside", "(534,116)", "1,160,341", "893,974", "−4.9%"]
          ],
          highlightRow: 1,
          source: "Source: author’s model; downside and upside obtained with the model’s case selector (Review tab). Forecasts under analyst assumptions."
        },
        {
          caption: "Base-case DCF bridge",
          unit: "US$",
          head: ["", "US$"],
          rows: [
            ["Present value of forecast free cash flow", "(827,341)"],
            ["Present value of exit value", "74,615"],
            ["Less: debt and interest, net of opening cash", "(222,465)"],
            ["DCF equity value", "(975,191)"]
          ],
          totalRows: [3],
          source: "Source: author’s model, DCF Model tab. A negative value means the plan does not support a positive price at the required return; it is not an amount shareholders would pay."
        }
      ],
      chart: {
        type: "pairs",
        title: "Revenue and operating profit (EBIT)",
        unit: "US$ thousands",
        period: "2023–2024 reported; 2025–2030 forecast (base case)",
        labels: ["2023", "2024", "2025", "2026", "2027", "2028", "2029", "2030"],
        forecastFrom: 2,
        series: [
          { name: "Revenue", values: [0, 10.7, 91.7, 162.4, 287.7, 509.7, 903.0, 1017.1] },
          { name: "EBIT", values: [-267.9, -373.4, -315.3, -315.2, -292.1, -201.8, -32.2, 13.0] }
        ],
        format: "num1",
        source: "Sources: Midnight Gaming Form S-1 (2023–2024); author’s model, Financial Statements Forecasts tab (2025–2030)."
      },
      downloads: [
        { label: "Report (PDF)", file: "Midnight_Gaming_Venture_Report.pdf", ready: false },
        { label: "Excel model", file: "Midnight_Gaming_Venture_Model.xlsx", ready: true }
      ]
    }
  ]
};
