import type {Patient} from "../calculator.ts";
import {Calculator} from "../calculator.ts";

const patientData: Patient[] = [
  {
    "patient_id": "DEMO001",
    "name": "TestPatient, John",
    "age": 45,
    "gender": "M",
    "blood_pressure": "120/80",
    "temperature": 98.6,
    "visit_date": "2024-01-15",
    "diagnosis": "Sample_Hypertension",
    "medications": "DemoMed_A 10mg, TestDrug_B 500mg"
  },
  {
    "patient_id": "DEMO002",
    "name": "AssessmentUser, Jane",
    "age": 67,
    "gender": "F",
    "blood_pressure": "140/90",
    "temperature": 99.2,
    "visit_date": "2024-01-16",
    "diagnosis": "Eval_Diabetes",
    "medications": "FakeMed 1000mg"
  },
]

const risks = [
  2,
  3
]

const testBP = () => {
  const errors = [];

  for (let i = 0; i < patientData.length; i++) {
      const patient = patientData[i];
      const expectedRisk = risks[i];
      const calculator = new Calculator(patient);
      const bpRisk = calculator.BPRisk();
      console.log(`Patient ${patient.patient_id} BP Risk Stage: ${bpRisk} (Expected: ${expectedRisk})`);
      if (bpRisk !== expectedRisk) {
        errors.push(`Patient ${patient.patient_id}: expected ${expectedRisk}, got ${bpRisk}`);
      }
  }

  return errors;
}

export default function runTests() {
  console.log('Running Calculator tests')
  const errors = [];

  errors.push(...testBP());

  if (errors.length > 0) {
    console.error(`\n${errors.length} test(s) failed:`);
    errors.forEach(error => console.error(error));
    throw new Error(`${errors.length} test(s) failed. See console for details.`);
  } else {
    console.log('All tests passed successfully.');
  }
}

export {runTests}