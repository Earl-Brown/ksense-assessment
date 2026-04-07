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

  if (
    systolic >= 140
    || diastolic >= 90
  )
    return 3;

  return 0; // Invalid blood pressure values
}

class Calculator {
  constructor(patient: Patient) {
    this.patient = patient;
  }
  patient: Patient;

  BPRisk() {
    if (!this.patient.blood_pressure) {
      console.error(`Missing blood pressure data for patient ${this.patient.patient_id}`);
      return 0;
    }

    const bp = this.patient.blood_pressure.split('/');
    if (bp.length !== 2) {
      console.error(`Invalid blood pressure format for patient ${this.patient.patient_id}: ${this.patient.blood_pressure}`);
      return 0;
    }

    const systolic = parseInt(bp[0]);
    const diastolic = parseInt(bp[1]);

    if (isNaN(systolic) || isNaN(diastolic)) {
      console.error(`Invalid blood pressure values for patient ${this.patient.patient_id}: ${this.patient.blood_pressure}`);
      return 0;
    }

    const stage = getBPStage(systolic, diastolic);
    return stage;
  }

  TemperatureRisk() {
    if (this.patient.temperature >= 100.1) return 2;
    if (this.patient.temperature >= 99.6) return 1;
    return 0;
  }

  AgeRisk() {
    if (this.patient.age > 65) return 2;
    if (this.patient.age >= 40) return 1;
    return 0;
  }

  SummarizeRisks() {
    const bpRisk = this.BPRisk();
    const tempRisk = this.TemperatureRisk();
    const ageRisk = this.AgeRisk();
    const totalRisk = bpRisk + tempRisk + ageRisk;
    return {
      bpRisk,
      tempRisk,
      ageRisk,
      totalRisk
    }
  }
}

const SummarizeRisksForPatients = (patients: Patient[]) => {
  const summary = patients.reduce((acc, patient) => {
    const calculator = new Calculator(patient);
    const risks = calculator.SummarizeRisks();
    if (risks.bpRisk == 0 || risks.tempRisk == 0 || risks.ageRisk == 0) {
      acc.data_quality_issues.push(patient.patient_id);
      return acc;
    }
    else {
      if (risks.totalRisk >= 4) {
        acc.high_risk_patients.push(patient.patient_id);
      }
      if (risks.tempRisk === 2) {
        acc.fever_patients.push(patient.patient_id);
      }
    }
    return acc;
  }, {
    high_risk_patients: [], fever_patients: [], data_quality_issues: []
  } as {
    high_risk_patients: any[], fever_patients: any[], data_quality_issues: any[]
  });
  console.log('Summary of patient risks:', summary);
  return summary;
}
export type { Patient }
export { Calculator, SummarizeRisksForPatients };
export default Calculator;