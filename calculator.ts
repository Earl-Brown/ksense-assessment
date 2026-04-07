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
}

export type { Patient}
export { Calculator };
export default Calculator;