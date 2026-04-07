import { parse } from "node:path";

interface Patient {
  "patient_id": string,
  "name": string,
  "age": number,
  "gender": string,
  "blood_pressure": string,
  "temperature": number,
  "visit_date": string,
  "diagnosis": string,
  "medications": string
}


const getBPStage = (systolic: number, diastolic: number): number => {
  if (
    systolic < 120
    && diastolic < 80
  ) return 0;

  if (
    systolic >= 140
    || diastolic >= 90
  )
    return 3;

  if (
    systolic >= 120
    && systolic < 130
    && diastolic < 80
  ) return 1;

  if (
    (
      systolic >= 130
      && systolic < 140
    )
    || (
      diastolic >= 80
      && diastolic < 90
    )
  ) return 2;


  return 0; // Invalid blood pressure values
}

const isBPValid = (bp: string): boolean => {
  if (bp === undefined || bp === null || typeof bp !== 'string') return false;
  const parts = bp.split('/');
  if (parts.length !== 2) return false;
  const systolic = parseInt(parts[0]);
  const diastolic = parseInt(parts[1]);
  return !isNaN(systolic) && !isNaN(diastolic);
}

const isTemperatureValid = (temp: any): boolean => {
  if (temp === undefined || temp === null) return false;
  const t = parseFloat(temp);
  return !isNaN(t);
}

const isAgeValid = (age: any): boolean => {
  if (age === undefined || age === null) return false;
  const a = parseInt(age);
  return !isNaN(a);
}


class Calculator {
  constructor(patient: Patient) {
    this.patient = patient;
  }
  patient: Patient;

  BPRisk() {
    if (!isBPValid(this.patient.blood_pressure)) {
      //      console.error(`Invalid blood pressure data for patient ${this.patient.patient_id} (${this.patient.blood_pressure}).`);
      return 0;
    }

    const bp = this.patient.blood_pressure.split('/');
    const systolic = parseInt(bp[0]);
    const diastolic = parseInt(bp[1]);

    const stage = getBPStage(systolic, diastolic);
    return stage;
  }

  TemperatureRisk() {
    if (!isTemperatureValid(this.patient.temperature)) {
      //      console.error(`Invalid temperature data for patient ${this.patient.patient_id} (${this.patient.temperature}).`);
      return 0;
    }
    const temp = parseFloat(this.patient.temperature.toString());

    if (temp >= 101.0) return 2;
    if (temp >= 99.6) return 1;
    return 0;
  }

  AgeRisk() {
    if (!isAgeValid(this.patient.age)) {
      //      console.error(`Invalid age value for patient ${this.patient.patient_id}: ${this.patient.age}`);
      return 0;
    }

    const age = parseInt(this.patient.age.toString());
    if (this.patient.age > 65) return 2;
    if (this.patient.age >= 40) return 1;
    return 0;
  }

  HasDataQualityIssues() {
    return !isAgeValid(this.patient.age) || !isBPValid(this.patient.blood_pressure) || !isTemperatureValid(this.patient.temperature);
  }

  SummarizeRisks() {
    const bpRisk = this.BPRisk();
    const tempRisk = this.TemperatureRisk();
    const ageRisk = this.AgeRisk();
    const totalRisk = bpRisk + tempRisk + ageRisk;
    const hasErrors = this.HasDataQualityIssues();
    return {
      bpRisk,
      tempRisk,
      ageRisk,
      totalRisk,
      hasErrors
    }
  }
}

const SummarizeRisksForPatients = (patients: Patient[]) => {
  const summary = patients.reduce((acc, patient) => {
    const calculator = new Calculator(patient);
    const risks = calculator.SummarizeRisks();

    console.log(`Patient ${patient.patient_id} Risks:`, risks, `age: ${patient.age}, blood pressure: ${patient.blood_pressure}, temperature: ${patient.temperature}`);

    if (risks.hasErrors) {
      acc.data_quality_issues.push(patient.patient_id);
    }
    if (risks.totalRisk >= 4) {
      acc.high_risk_patients.push(patient.patient_id);
    }
    if (risks.tempRisk >= 1) {
      acc.fever_patients.push(patient.patient_id);
    }
    return acc;
  }, {
    high_risk_patients: [], fever_patients: [], data_quality_issues: []
  } as {
    high_risk_patients: any[], fever_patients: any[], data_quality_issues: any[]
  });
  //  console.log('Summary of patient risks:', summary);
  return summary;
}

export type { Patient }
export { Calculator, SummarizeRisksForPatients };
export default Calculator;