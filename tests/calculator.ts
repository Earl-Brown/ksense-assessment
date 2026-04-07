import type { Patient } from "../calculator.ts";
import { Calculator, SummarizeRisksForPatients } from "../calculator.ts";

const debug = true;

interface TestPatient extends Patient {
  bprisk: number;
  temprisk: number;
  agerisk: number;
}

const patientData: TestPatient[] = [
  {
    "patient_id": "DEMO001",
    "name": "TestPatient, John",
    "age": 45,
    "gender": "M",
    "blood_pressure": "120/80",
    "temperature": 98.6,
    "visit_date": "2024-01-15",
    "diagnosis": "Sample_Hypertension",
    "medications": "DemoMed_A 10mg, TestDrug_B 500mg",
    "bprisk": 2,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO002",
    "name": "AssessmentUser, Jane",
    "age": 67,
    "gender": "F",
    "blood_pressure": "140/90",
    "temperature": 99.2,
    "visit_date": "2024-01-16",
    "diagnosis": "Eval_Diabetes",
    "medications": "FakeMed 1000mg",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 2
  }, {
    "patient_id": "DEMO003",
    "name": "SkillsTest, Bob",
    "age": 34,
    "gender": "M",
    "blood_pressure": "110/70",
    "temperature": 98.4,
    "visit_date": "2024-01-17",
    "diagnosis": "Routine_Checkup",
    "medications": "n/a",
    "bprisk": 0,
    "temprisk": 0,
    "agerisk": 0
  }, {
    "patient_id": "DEMO004",
    "name": "CodeChallenge, Alice",
    "age": 52,
    "gender": "F",
    "blood_pressure": "INVALID_BP_FORMAT",
    "temperature": 99.1,
    "visit_date": "2024-01-18",
    "diagnosis": "Test_Hypertension",
    "medications": "AssessmentDrug 20mg",
    "bprisk": 0,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO005",
    "name": "DataTest, Charlie",
    "age": 28,
    "gender": "M",
    "blood_pressure": "N/A",
    "temperature": 101.8,
    "visit_date": "2024-01-19",
    "diagnosis": "Fever_Assessment",
    "medications": "TestFlu 75mg",
    "bprisk": 0,
    "temprisk": 2,
    "agerisk": 0
  }, {
    "patient_id": "DEMO006",
    "name": "EdgeCase, Diana",
    "age": 73,
    "gender": "F",
    "blood_pressure": "130/85",
    "temperature": 96.2,
    "visit_date": "2024-01-20",
    "diagnosis": "Elderly_Checkup",
    "medications": "DemoAspirin 81mg daily",
    "bprisk": 2,
    "temprisk": 0,
    "agerisk": 2
  }, {
    "patient_id": "DEMO007",
    "name": "ErrorTest, Frank",
    "age": 41,
    "gender": "M",
    "blood_pressure": "150/95",
    "temperature": "TEMP_ERROR",
    "visit_date": "2024-01-21",
    "diagnosis": "High_Fever",
    "medications": "TestAntibiotic 500mg TID",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO008",
    "name": "BoundaryCase, Grace",
    "age": 59,
    "gender": "F",
    "blood_pressure": "125/82",
    "temperature": 102.3,
    "visit_date": "2024-01-22",
    "diagnosis": "Severe_Fever",
    "medications": "AssessmentMed 850mg BID",
    "bprisk": 2,
    "temprisk": 2,
    "agerisk": 1
  }, {
    "patient_id": "DEMO009",
    "name": "StressTest, Henry",
    "age": 36,
    "gender": "M",
    "blood_pressure": "135/88",
    "temperature": 100.1,
    "visit_date": "2024-01-23",
    "diagnosis": "Mild_Fever",
    "medications": "DemoMed 50mg",
    "bprisk": 2,
    "temprisk": 1,
    "agerisk": 0
  }, {
    "patient_id": "DEMO010",
    "name": "FinalTest, Ivy",
    "age": 48,
    "gender": "F",
    "blood_pressure": "145/92",
    "temperature": 98.1,
    "visit_date": "2024-01-24",
    "diagnosis": "Assessment_Complete",
    "medications": "n/a",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO012",
    "name": "ExtremeCase, Mary",
    "age": 89,
    "gender": "F",
    "blood_pressure": "180/110",
    "temperature": 103.2,
    "visit_date": "2024-01-25",
    "diagnosis": "Critical_Assessment",
    "medications": "MaxDose 100mg QID",
    "bprisk": 3,
    "temprisk": 2,
    "agerisk": 2
  }, {
    "patient_id": "DEMO013",
    "name": "Normal, Sarah",
    "age": 32,
    "gender": "F",
    "blood_pressure": "118/78",
    "temperature": 98.7,
    "visit_date": "2024-01-26",
    "diagnosis": "Annual_Physical",
    "medications": "Multivitamin daily",
    "bprisk": 0,
    "temprisk": 0,
    "agerisk": 0
  }, {
    "patient_id": "DEMO014",
    "name": "Healthy, Mike",
    "age": 29,
    "gender": "M",
    "blood_pressure": "115/75",
    "temperature": 98.3,
    "visit_date": "2024-01-27",
    "diagnosis": "Sports_Physical",
    "medications": "n/a",
    "bprisk": 0,
    "temprisk": 0,
    "agerisk": 0
  }, {
    "patient_id": "DEMO015",
    "name": "Athlete, Lisa",
    "age": 26,
    "gender": "F",
    "blood_pressure": "108/68",
    "temperature": 97.9,
    "visit_date": "2024-01-28",
    "diagnosis": "Pre_Competition",
    "medications": "Protein supplements",
    "bprisk": 0,
    "temprisk": 0,
    "agerisk": 0
  }, {
    "patient_id": "DEMO016",
    "name": "Hypertensive, Robert",
    "age": 55,
    "gender": "M",
    "blood_pressure": "160/100",
    "temperature": 98.5,
    "visit_date": "2024-01-29",
    "diagnosis": "Stage2_Hypertension",
    "medications": "Lisinopril 20mg, Hydrochlorothiazide 25mg",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO017",
    "name": "Borderline, Karen",
    "age": 49,
    "gender": "F",
    "blood_pressure": "139/89",
    "temperature": 98.8,
    "visit_date": "2024-01-30",
    "diagnosis": "Stage1_Hypertension",
    "medications": "Amlodipine 5mg",
    "bprisk": 2,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO018",
    "name": "Elevated, Tom",
    "age": 42,
    "gender": "M",
    "blood_pressure": "128/75",
    "temperature": 99,
    "visit_date": "2024-01-31",
    "diagnosis": "Elevated_BP",
    "medications": "Lifestyle modifications",
    "bprisk": 1,
    "temprisk": 0,
    "agerisk": 1
  }, {
    "patient_id": "DEMO019",
    "name": "Senior, Betty",
    "age": 78,
    "gender": "F",
    "blood_pressure": "155/95",
    "temperature": 97.8,
    "visit_date": "2024-02-01",
    "diagnosis": "Geriatric_Care",
    "medications": "Multiple daily meds",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 2
  }, {
    "patient_id": "DEMO020",
    "name": "Elderly, Walter",
    "age": 82,
    "gender": "M",
    "blood_pressure": "165/88",
    "temperature": 98.1,
    "visit_date": "2024-02-02",
    "diagnosis": "Hypertension_Elderly",
    "medications": "Losartan 100mg, Metoprolol 50mg",
    "bprisk": 3,
    "temprisk": 0,
    "agerisk": 2
  }, {
    "patient_id": "DEMO021",
    "name": "Fever, Amanda",
    "age": 35,
    "gender": "F",
    "blood_pressure": "125/80",
    "temperature": 101.5,
    "visit_date": "2024-02-03",
    "diagnosis": "Viral_Infection",
    "medications": "Acetaminophen 650mg",
    "bprisk": 2,
    "temprisk": 2,
    "agerisk": 0
  }, {
    "patient_id": "DEMO023",
    "name": "Problematic, Carol",
    "age": 54,
    "gender": "F",
    "blood_pressure": "150/",
    "temperature": 99.7,
    "visit_date": "2024-02-05",
    "diagnosis": "Incomplete_Data",
    "medications": "Unknown dosage",
    "bprisk": 0,
    "temprisk": 1,
    "agerisk": 1
  },
]


const testBP = () => {
  const errors = [];

  for (let i = 0; i < patientData.length; i++) {
    const patient = patientData[i];
    const expectedRisk = patient.bprisk;
    const calculator = new Calculator(patient);
    const bpRisk = calculator.BPRisk();
    if (debug) console.log(`Patient ${patient.patient_id} BP Risk Stage: ${bpRisk} (Expected: ${expectedRisk})`);
    if (bpRisk !== expectedRisk) {
      errors.push(`BP risk: Patient ${patient.patient_id}: expected ${expectedRisk}, got ${bpRisk}`);
    }
  }

  return errors;
}

const testTemperature = () => {
  const errors = [];

  for (let i = 0; i < patientData.length; i++) {
    const patient = patientData[i];
    const calculator = new Calculator(patient);
    const tempRisk = calculator.TemperatureRisk();

    if (debug) console.log(`Patient ${patient.patient_id} Temperature ${patient.temperature} Risk: ${tempRisk} (Expected: ${patient.temprisk})`);
    if (tempRisk !== patient.temprisk) {
      errors.push(`Temperature risk: Patient ${patient.patient_id}: expected ${patient.temprisk}, got ${tempRisk}`);
    }
  }
  return errors;
}

const testAge = () => {
  const errors = [];

  for (let i = 0; i < patientData.length; i++) {
    const patient = patientData[i];
    const calculator = new Calculator(patient);
    const ageRisk = calculator.AgeRisk();
    if (debug) console.log(`Patient ${patient.patient_id} Age Risk: ${ageRisk} (Expected: ${patient.agerisk})`);
    if (ageRisk !== patient.agerisk) {
      errors.push(`Age risk: Patient ${patient.patient_id}: expected ${patient.agerisk}, got ${ageRisk}`);
    }
  }
  return errors;
}

const testSummary = () => {
  const invalidPatients = []
  const highRiskPatients = []
  const feverPatients = []

  for (let i = 0; i < patientData.length; i++) {
    const patient = patientData[i];
    const calculator = new Calculator(patient);
    const risks = calculator.SummarizeRisks();

    if (
      !/^\d+\/\d+$/.test(patient.blood_pressure)
      || isNaN(parseFloat(patient.temperature.toString()))
      || isNaN(parseInt(patient.age.toString()))
    ) {
      invalidPatients.push(patient.patient_id);
    }

    if (risks.totalRisk >= 4) highRiskPatients.push(patient.patient_id);
    if (risks.tempRisk >= 1) feverPatients.push(patient.patient_id);
  }

  console.log(`High Risk Patients: ${highRiskPatients.join(', ')}`, `Fever Patients: ${feverPatients.join(', ')}`, `Data Quality Issues: ${invalidPatients.join(', ')}`);

  const expectedSummary = {
    high_risk_patients: highRiskPatients,
    fever_patients: feverPatients,
    data_quality_issues: invalidPatients
  };

  const actualSummary = SummarizeRisksForPatients(patientData);

  const errors = [];
  if (JSON.stringify(actualSummary.data_quality_issues) !== JSON.stringify(expectedSummary.data_quality_issues)) errors.push(`Data quality issues mismatch: expected ${JSON.stringify(expectedSummary.data_quality_issues)}, got ${JSON.stringify(actualSummary.data_quality_issues)}`);
  if (JSON.stringify(actualSummary.high_risk_patients) !== JSON.stringify(expectedSummary.high_risk_patients)) errors.push(`High risk patients mismatch: expected ${JSON.stringify(expectedSummary.high_risk_patients)}, got ${JSON.stringify(actualSummary.high_risk_patients)}`);
  if (JSON.stringify(actualSummary.fever_patients) !== JSON.stringify(expectedSummary.fever_patients)) errors.push(`Fever patients mismatch: expected ${JSON.stringify(expectedSummary.fever_patients)}, got ${JSON.stringify(actualSummary.fever_patients)}`);

  if (debug) console.log(
    'actualSummary:', JSON.stringify(actualSummary, undefined, 2),
    'expectedSummary:', JSON.stringify(expectedSummary, undefined, 2)
  );

  return errors;
}

export default function runTests() {
  if (debug) console.log('Running Calculator tests');
  const errors = [];

  if (debug) console.log('\n\n\nTesting Blood Pressure Risk...\n\n\n');
  errors.push(...testBP());

  if (debug) console.log('\n\n\nTesting Temperature Risk...\n\n\n');
  errors.push(...testTemperature());

  if (debug) console.log('\n\n\nTesting Age Risk...\n\n\n');
  errors.push(...testAge());

  if (debug) console.log("\n\n\nTesting Risk Summarization...\n\n\n");
  errors.push(...testSummary());

  if (errors.length > 0) {
    console.error(`\n${errors.length} test(s) failed:`);
    errors.forEach(error => console.error(error));
    throw new Error(`${errors.length} test(s) failed. See console for details.`);
  } else {
    console.log('All tests passed successfully.');
  }
}

export { runTests }