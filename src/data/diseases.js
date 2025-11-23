export const diseases = [
  {
    id: "fever",
    name: "Fever",
    aliases: ["high temperature", "pyrexia"],
    category: "Infection",

    symptoms: ["High temperature", "Chills", "Body aches", "Weakness"],
    causes: ["Viral infection", "Bacterial infection", "Heat stress"],
    riskFactors: ["Weak immunity", "Season change"],
    prevention: ["Wash hands", "Avoid close contact"],
    medicines: ["Paracetamol", "ORS"],
    lifestyle: ["Rest", "Light food"],
    emergency: ["Continuous high fever >103°F"],

    bestTreatment: "Allopathy",
    specialist: "General Physician",

    treatmentTypes: {
      allopathy: {
        effectiveness: "High",
        recommended: ["Paracetamol 500mg", "ORS"],
        caution: "Avoid overdose",
      },
      ayurveda: {
        effectiveness: "Moderate",
        recommended: ["Giloy juice", "Tulsi kadha"],
      },
      homeopathy: {
        effectiveness: "Moderate",
        recommended: ["Belladonna 30", "Ferrum Phos 30"],
      },
      lifestyle: {
        effectiveness: "Supportive",
        recommended: ["Rest", "Hydration"],
      },
    },

    whenToSeeDoctor: ["Fever > 3 days", "Temperature > 103°F"],
  },

  {
    id: "cold",
    name: "Common Cold",
    aliases: ["running nose", "sore throat", "blocked nose"],
    category: "Viral Infection",

    symptoms: ["Sneezing", "Runny nose", "Mild fever", "Cough"],
    causes: ["Rhinovirus", "Weather change"],
    riskFactors: ["Low immunity"],
    prevention: ["Wear mask", "Stay warm"],
    medicines: ["Cetirizine", "Steam inhalation"],
    lifestyle: ["Warm fluids", "Rest"],
    emergency: [],

    bestTreatment: "Allopathy",
    specialist: "General Physician",

    treatmentTypes: {
      allopathy: {
        effectiveness: "High",
        recommended: ["Cetirizine", "Steam inhalation"],
      },
      ayurveda: {
        effectiveness: "Moderate",
        recommended: ["Tulsi tea", "Honey-ginger"],
      },
      homeopathy: {
        effectiveness: "Moderate",
        recommended: ["Aconite 30", "Allium Cepa 30"],
      },
      lifestyle: {
        effectiveness: "Supportive",
        recommended: ["Warm liquids", "Rest"],
      },
    },

    whenToSeeDoctor: ["Cold lasts > 7 days"],
  },

  {
    id: "covid",
    name: "COVID-19",
    aliases: ["corona", "covid19"],
    category: "Viral Infection",

    symptoms: ["Fever", "Cough", "Loss of taste/smell", "Fatigue"],
    causes: ["SARS-CoV-2 virus"],
    riskFactors: ["Smoking", "Elderly"],
    prevention: ["Sanitizer", "Mask"],
    medicines: ["Antivirals", "Vitamin C"],
    lifestyle: ["Isolation", "Rest"],
    emergency: ["SpO2 < 94%"],

    bestTreatment: "Allopathy",
    specialist: "Pulmonologist",

    treatmentTypes: {
      allopathy: {
        effectiveness: "High",
        recommended: ["Antivirals", "Vitamin C", "ORS"],
      },
      ayurveda: {
        effectiveness: "Supportive",
        recommended: ["Ayush Kadha", "Turmeric milk"],
      },
      homeopathy: {
        effectiveness: "Low–Moderate",
        recommended: ["Arsenic Alb 30"],
      },
      lifestyle: {
        effectiveness: "Supportive",
        recommended: ["Steam inhalation"],
      },
    },

    whenToSeeDoctor: ["SpO2 < 94%", "Breathing difficulty"],
  },

  {
    id: "dengue",
    name: "Dengue",
    aliases: ["bone breaking fever"],

    symptoms: ["High fever", "Body pain", "Rashes", "Low platelets"],
    causes: ["Aedes mosquito bite"],
    riskFactors: ["Low immunity"],
    prevention: ["Avoid mosquito bites"],
    medicines: ["Paracetamol", "IV Fluids"],
    lifestyle: ["Hydration", "Rest"],
    emergency: ["Bleeding gums", "Low platelets"],

    bestTreatment: "Allopathy",
    specialist: "Physician",

    treatmentTypes: {
      allopathy: {
        effectiveness: "High",
        recommended: ["Paracetamol", "Platelet monitoring"],
      },
      ayurveda: {
        effectiveness: "Supportive",
        recommended: ["Papaya leaf extract", "Giloy juice"],
      },
      homeopathy: {
        effectiveness: "Moderate",
        recommended: ["Eupatorium Perfoliatum 30"],
      },
      lifestyle: {
        effectiveness: "Supportive",
        recommended: ["Hydration", "Rest"],
      },
    },

    whenToSeeDoctor: ["Bleeding", "Very low platelets"],
  },

  // SAFETY FALLBACK TEMPLATE for remaining diseases
  {
    id: "malaria",
    name: "Malaria",
    symptoms: ["High fever", "Chills"],
    causes: ["Mosquito bite"],
    bestTreatment: "Allopathy",
    specialist: "Physician",
    treatmentTypes: {},
    medicines: [],
    lifestyle: [],
    riskFactors: [],
    prevention: [],
    emergency: [],
    whenToSeeDoctor: [],
  },

  {
    id: "typhoid",
    name: "Typhoid",
    symptoms: ["High fever", "Weakness"],
    causes: ["Salmonella bacteria"],
    bestTreatment: "Allopathy",
    specialist: "Physician",
    treatmentTypes: {},
    medicines: [],
    lifestyle: [],
    riskFactors: [],
    prevention: [],
    emergency: [],
    whenToSeeDoctor: [],
  },

  {
    id: "asthma",
    name: "Asthma",
    symptoms: ["Breathlessness", "Wheezing"],
    causes: ["Pollution"],
    bestTreatment: "Allopathy",
    specialist: "Pulmonologist",
    treatmentTypes: {},
    medicines: [],
    lifestyle: [],
    riskFactors: [],
    prevention: [],
    emergency: [],
    whenToSeeDoctor: [],
  },
];
