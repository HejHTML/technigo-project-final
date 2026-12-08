export const questions = [
  {
    question: "Vad är programspråket Python uppkallat efter?",
    options: [
      "Ormen pyton",
      "Den brittiska komediserien Monty Python's Flying Circus",
      "En grekisk gudinna",
      "Ett företag som hette Python Systems",
    ],
    answer: "Den brittiska komediserien Monty Python's Flying Circus",
  },

  {
    question: "Vad gör raden antal = 5?",
    options: [
      "Jämför om antal är 5",
      "Skriver ut 5",
      "Lägger värdet 5 i variabeln antal",
      "Skapar en lista med 5 element",
    ],
    answer: "Lägger värdet 5 i variabeln antal",
  },

  {
    question: "Vilken datatyp har värdet 3.5?",
    options: ["int", "float", "str", "bool"],
    answer: "float",
  },

  {
    question: "Vilken datatyp har \"42\" (med citattecken)?",
    options: ["int", "float", "bool", "str"],
    answer: "str",
  },

  {
    question: "Vad skrivs ut av print(10 / 4)?",
    options: ["2", "3", "2.5", "2.0"],
    answer: "2.5",
  },


  {
    question: "Vilket av dessa är en jämförelse och inte en tilldelning?",
    options: ["x = 5", "x == 5", "x += 5", "print(x)"],
    answer: "x == 5",
  },

  {
    question: "Vad betyder != i Python?",
    options: ["Lika med", "Större än", "Inte lika med", "Tilldelning"],
    answer: "Inte lika med",
  },

  {
    question:
      "summa = 500 · if summa < 500: frakt = 0 · else: frakt = 49. Vad blir frakt?",
    options: ["0", "49", "500", "Ett felmeddelande"],
    answer: "49",
  },

  {
    question:
      "Regeln är \"24 timmar eller mer\". Vilket villkor är sant när timmar är exakt 24?",
    options: ["timmar > 24", "timmar < 24", "timmar != 24", "timmar >= 24"],
    answer: "timmar >= 24",
  },

  {
    question:
      "Vad blir alder >= 18 and inkomst > 25000 om alder är 17 och inkomst är 32000?",
    options: ["True", "False", "17", "Ett felmeddelande"],
    answer: "False",
  },

  {
    question:
      "Vad blir alder >= 18 or inkomst > 25000 om alder är 17 och inkomst är 32000?",
    options: ["True", "False", "32000", "Ett felmeddelande"],
    answer: "True",
  },

  {
    question: "Hur många varv kör for dag in [\"mån\", \"tis\", \"ons\"]:?",
    options: ["2", "4", "3", "1"],
    answer: "3",
  },

  {
    question: "Vad gör antal = antal + 1 inne i en loop?",
    options: [
      "Sätter antal till 1",
      "Ökar antal med 1 för varje varv",
      "Skriver ut antal",
      "Nollställer antal",
    ],
    answer: "Ökar antal med 1 för varje varv",
  },

  {
    question: "Var ska antal = 0 stå för att en räknare ska fungera?",
    options: [
      "Inne i loopen",
      "Efter print",
      "Före loopen",
      "Det spelar ingen roll",
    ],
    answer: "Före loopen",
  },

  {
    question: "Vad är bokningar[0] om bokningar = [\"mån\", \"tis\", \"ons\"]?",
    options: ["tis", "mån", "ons", "0"],
    answer: "mån",
  },

  {
    question: "Vad ger len([\"a\", \"b\", \"c\", \"d\"])?",
    options: ["3", "5", "d", "4"],
    answer: "4",
  },

  {
    question:
      "person = {\"namn\": \"Amira\", \"lon\": 41000}. Vad ger person[\"lon\"]?",
    options: ["\"lon\"", "\"Amira\"", "41000", "Ett felmeddelande"],
    answer: "41000",
  },

  {
    question: "Vad är [{\"namn\": \"Amira\"}, {\"namn\": \"Sara\"}]?",
    options: [
      "En dict med listor",
      "En lista med dictar",
      "En sträng",
      "Ett heltal",
    ],
    answer: "En lista med dictar",
  },

  {
    question: "Vad gör return i en funktion?",
    options: [
      "Skriver ut värdet på skärmen",
      "Startar en loop",
      "Skickar tillbaka ett värde och avslutar funktionen",
      "Skapar en ny variabel",
    ],
    answer: "Skickar tillbaka ett värde och avslutar funktionen",
  },

  {
    question:
      "def dubbla(x): return x * 2. Vad skrivs ut av print(dubbla(4))?",
    options: ["4", "2", "x * 2", "8"],
    answer: "8",
  },

  {
    question: "Vad skrivs ut? namn = \"Anna\"; namn.lower(); print(namn)",
    options: ["anna", "ANNA", "Anna", "Ett felmeddelande"],
    answer: "Anna",
  },
];
