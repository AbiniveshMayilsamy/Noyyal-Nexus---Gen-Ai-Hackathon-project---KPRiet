export const coimbatoreHealthData = {
  lastUpdated: new Date().toISOString(),
  nextPredictedOutbreak: {
    daysUntil: 7,
    location: "RS Puram Ward",
    disease: "Typhoid",
    confidence: 84,
    riskLevel: "high"
  },
  wards: [
    {
      id: 1,
      name: "RS Puram",
      zone: "Central",
      lat: 11.0168,
      lng: 76.9558,
      population: 45200,
      riskLevel: "high",
      riskScore: 7.8,
      healthData: {
        admissions: 18,
        symptoms: ["fever", "diarrhea", "vomiting"],
        trend: "increasing",
        hospitals: 3
      },
      waterQuality: {
        ph: 6.8,
        turbidity: 6.2,
        chlorine: 0.4,
        status: "moderate",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 72,
        temperature: 31,
        humidity: 76
      }
    },
    {
      id: 2,
      name: "Gandhipuram",
      zone: "Central",
      lat: 11.0168,
      lng: 76.9674,
      population: 52800,
      riskLevel: "medium",
      riskScore: 5.2,
      healthData: {
        admissions: 11,
        symptoms: ["fever", "headache"],
        trend: "stable",
        hospitals: 4
      },
      waterQuality: {
        ph: 7.1,
        turbidity: 4.1,
        chlorine: 0.6,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 45,
        temperature: 30,
        humidity: 71
      }
    },
    {
      id: 3,
      name: "Singanallur",
      zone: "South",
      lat: 11.0077,
      lng: 77.0377,
      population: 38400,
      riskLevel: "low",
      riskScore: 2.4,
      healthData: {
        admissions: 4,
        symptoms: ["fever"],
        trend: "decreasing",
        hospitals: 2
      },
      waterQuality: {
        ph: 7.3,
        turbidity: 2.3,
        chlorine: 0.7,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 22,
        temperature: 29,
        humidity: 64
      }
    },
    {
      id: 4,
      name: "Saibaba Colony",
      zone: "West",
      lat: 11.0255,
      lng: 76.9488,
      population: 41600,
      riskLevel: "medium",
      riskScore: 5.9,
      healthData: {
        admissions: 13,
        symptoms: ["fever", "diarrhea"],
        trend: "increasing",
        hospitals: 3
      },
      waterQuality: {
        ph: 6.9,
        turbidity: 5.4,
        chlorine: 0.5,
        status: "moderate",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 58,
        temperature: 30,
        humidity: 73
      }
    },
    {
      id: 5,
      name: "Peelamedu",
      zone: "North",
      lat: 11.0302,
      lng: 77.0089,
      population: 47300,
      riskLevel: "high",
      riskScore: 7.2,
      healthData: {
        admissions: 16,
        symptoms: ["fever", "vomiting", "abdominal pain"],
        trend: "increasing",
        hospitals: 2
      },
      waterQuality: {
        ph: 6.7,
        turbidity: 6.8,
        chlorine: 0.4,
        status: "moderate",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 68,
        temperature: 31,
        humidity: 78
      }
    },
    {
      id: 6,
      name: "Vadavalli",
      zone: "West",
      lat: 11.0234,
      lng: 76.9045,
      population: 35600,
      riskLevel: "low",
      riskScore: 3.1,
      healthData: {
        admissions: 5,
        symptoms: ["fever"],
        trend: "stable",
        hospitals: 2
      },
      waterQuality: {
        ph: 7.2,
        turbidity: 3.2,
        chlorine: 0.7,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 28,
        temperature: 28,
        humidity: 67
      }
    },
    {
      id: 7,
      name: "Ukkadam",
      zone: "Central",
      lat: 11.0045,
      lng: 76.9678,
      population: 43500,
      riskLevel: "high",
      riskScore: 8.1,
      healthData: {
        admissions: 19,
        symptoms: ["fever", "diarrhea", "nausea"],
        trend: "increasing",
        hospitals: 3
      },
      waterQuality: {
        ph: 6.5,
        turbidity: 7.9,
        chlorine: 0.3,
        status: "poor",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 85,
        temperature: 32,
        humidity: 81
      }
    },
    {
      id: 8,
      name: "Kuniyamuthur",
      zone: "South",
      lat: 10.9615,
      lng: 76.9553,
      population: 39200,
      riskLevel: "medium",
      riskScore: 5.6,
      healthData: {
        admissions: 12,
        symptoms: ["fever", "headache", "fatigue"],
        trend: "stable",
        hospitals: 2
      },
      waterQuality: {
        ph: 7.0,
        turbidity: 4.8,
        chlorine: 0.5,
        status: "moderate",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 52,
        temperature: 30,
        humidity: 72
      }
    },
    {
      id: 9,
      name: "Ganapathy",
      zone: "North",
      lat: 11.0458,
      lng: 76.9719,
      population: 48700,
      riskLevel: "medium",
      riskScore: 4.7,
      healthData: {
        admissions: 9,
        symptoms: ["fever", "cough"],
        trend: "decreasing",
        hospitals: 3
      },
      waterQuality: {
        ph: 7.1,
        turbidity: 4.3,
        chlorine: 0.6,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 38,
        temperature: 29,
        humidity: 69
      }
    },
    {
      id: 10,
      name: "Podanur",
      zone: "South",
      lat: 10.9897,
      lng: 76.9789,
      population: 32400,
      riskLevel: "low",
      riskScore: 2.9,
      healthData: {
        admissions: 4,
        symptoms: ["fever"],
        trend: "stable",
        hospitals: 1
      },
      waterQuality: {
        ph: 7.3,
        turbidity: 2.9,
        chlorine: 0.7,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 24,
        temperature: 28,
        humidity: 65
      }
    },
    {
      id: 11,
      name: "Thudiyalur",
      zone: "North",
      lat: 11.0712,
      lng: 76.9534,
      population: 28600,
      riskLevel: "low",
      riskScore: 2.1,
      healthData: {
        admissions: 3,
        symptoms: ["fever"],
        trend: "stable",
        hospitals: 1
      },
      waterQuality: {
        ph: 7.4,
        turbidity: 2.1,
        chlorine: 0.8,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 19,
        temperature: 27,
        humidity: 62
      }
    },
    {
      id: 12,
      name: "Sulur",
      zone: "East",
      lat: 11.0289,
      lng: 77.1234,
      population: 36800,
      riskLevel: "medium",
      riskScore: 6.3,
      healthData: {
        admissions: 14,
        symptoms: ["fever", "diarrhea", "weakness"],
        trend: "increasing",
        hospitals: 2
      },
      waterQuality: {
        ph: 6.8,
        turbidity: 6.1,
        chlorine: 0.4,
        status: "moderate",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 64,
        temperature: 31,
        humidity: 75
      }
    },
    {
      id: 13,
      name: "Kavundampalayam",
      zone: "Central",
      lat: 11.0312,
      lng: 76.9812,
      population: 44200,
      riskLevel: "high",
      riskScore: 7.4,
      healthData: {
        admissions: 17,
        symptoms: ["fever", "vomiting", "diarrhea"],
        trend: "increasing",
        hospitals: 3
      },
      waterQuality: {
        ph: 6.6,
        turbidity: 7.3,
        chlorine: 0.3,
        status: "poor",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 79,
        temperature: 32,
        humidity: 80
      }
    },
    {
      id: 14,
      name: "Ramanathapuram",
      zone: "South",
      lat: 10.9823,
      lng: 76.9912,
      population: 40300,
      riskLevel: "medium",
      riskScore: 4.9,
      healthData: {
        admissions: 10,
        symptoms: ["fever", "headache"],
        trend: "stable",
        hospitals: 2
      },
      waterQuality: {
        ph: 7.0,
        turbidity: 4.5,
        chlorine: 0.6,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 46,
        temperature: 30,
        humidity: 72
      }
    },
    {
      id: 15,
      name: "Coimbatore North",
      zone: "North",
      lat: 11.0456,
      lng: 76.9889,
      population: 50200,
      riskLevel: "low",
      riskScore: 3.4,
      healthData: {
        admissions: 6,
        symptoms: ["fever"],
        trend: "decreasing",
        hospitals: 4
      },
      waterQuality: {
        ph: 7.2,
        turbidity: 3.3,
        chlorine: 0.7,
        status: "good",
        lastTested: new Date().toISOString()
      },
      environmental: {
        rainfall: 33,
        temperature: 29,
        humidity: 68
      }
    }
  ],
  predictedCases: [
    { day: 1, cases: 11, date: new Date(Date.now() + 1*24*60*60*1000).toISOString().split('T')[0] },
    { day: 2, cases: 13, date: new Date(Date.now() + 2*24*60*60*1000).toISOString().split('T')[0] },
    { day: 3, cases: 16, date: new Date(Date.now() + 3*24*60*60*1000).toISOString().split('T')[0] },
    { day: 4, cases: 20, date: new Date(Date.now() + 4*24*60*60*1000).toISOString().split('T')[0] },
    { day: 5, cases: 25, date: new Date(Date.now() + 5*24*60*60*1000).toISOString().split('T')[0] },
    { day: 6, cases: 31, date: new Date(Date.now() + 6*24*60*60*1000).toISOString().split('T')[0] },
    { day: 7, cases: 38, date: new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0] },
    { day: 8, cases: 44, date: new Date(Date.now() + 8*24*60*60*1000).toISOString().split('T')[0] },
    { day: 9, cases: 49, date: new Date(Date.now() + 9*24*60*60*1000).toISOString().split('T')[0] },
    { day: 10, cases: 46, date: new Date(Date.now() + 10*24*60*60*1000).toISOString().split('T')[0] },
    { day: 11, cases: 41, date: new Date(Date.now() + 11*24*60*60*1000).toISOString().split('T')[0] },
    { day: 12, cases: 35, date: new Date(Date.now() + 12*24*60*60*1000).toISOString().split('T')[0] },
    { day: 13, cases: 29, date: new Date(Date.now() + 13*24*60*60*1000).toISOString().split('T')[0] },
    { day: 14, cases: 24, date: new Date(Date.now() + 14*24*60*60*1000).toISOString().split('T')[0] }
  ],
  alerts: [
    {
      id: 1,
      ward: "Ukkadam",
      message: "Critical: High rainfall detected with poor water quality indicators",
      severity: "critical",
      timestamp: new Date(Date.now() - 15*60*1000).toISOString()
    },
    {
      id: 2,
      ward: "RS Puram",
      message: "Warning: Increasing admission rates for waterborne symptoms",
      severity: "warning",
      timestamp: new Date(Date.now() - 45*60*1000).toISOString()
    },
    {
      id: 3,
      ward: "Kavundampalayam",
      message: "Critical: Water pH levels below safe threshold, chlorine insufficient",
      severity: "critical",
      timestamp: new Date(Date.now() - 90*60*1000).toISOString()
    },
    {
      id: 4,
      ward: "Peelamedu",
      message: "Warning: Elevated turbidity levels after recent rainfall",
      severity: "warning",
      timestamp: new Date(Date.now() - 120*60*1000).toISOString()
    },
    {
      id: 5,
      ward: "Sulur",
      message: "Alert: Admission trend increasing in last 48 hours",
      severity: "warning",
      timestamp: new Date(Date.now() - 180*60*1000).toISOString()
    }
  ]
};

export const users = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "System Administrator",
    email: "admin@coimbatore-health.gov.in",
    department: "District Health Office"
  },
  {
    id: 2,
    username: "user",
    password: "user123",
    role: "user",
    name: "Field Inspector",
    email: "inspector@coimbatore-health.gov.in",
    department: "Field Operations"
  },
  {
    id: 3,
    username: "doctor",
    password: "doctor123",
    role: "doctor",
    name: "Medical Officer",
    email: "doctor@coimbatore-health.gov.in",
    department: "Epidemiology"
  }
];
