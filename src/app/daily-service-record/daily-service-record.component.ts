import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'daily-service-record',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-service-record.component.html',
  styleUrls: ['./daily-service-record.component.css']
})
export class DailyServiceRecord {
  title = signal('Daily Service Records');

  date = signal('');
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('Male');
  sicknessDiagnosed = signal('');
  treatmentProvided = signal('');
  attendingPhysician = signal('');

  records: any[] = [];

  constructor(private firestore: Firestore) {
    const recordsCollection = collection(this.firestore, 'daily_service_records');
    collectionData(recordsCollection, { idField: 'id' })
      .subscribe(data => this.records = data);
  }

  addRecord() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const sicknessDiagnosed = this.sicknessDiagnosed();
    const treatmentProvided = this.treatmentProvided();
    const attendingPhysician = this.attendingPhysician();

    if (!date || !patientName) return;

    const col = collection(this.firestore, 'daily_service_records');
    addDoc(col, {
      date: new Date(date),
      patientName,
      age,
      gender,
      sicknessDiagnosed,
      treatmentProvided,
      attendingPhysician
    });

    this.date.set('');
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('Male');
    this.sicknessDiagnosed.set('');
    this.treatmentProvided.set('');
    this.attendingPhysician.set('');
  }

  parseNumber(v: any): number | null {
    return v ? Number(v) : null;
  }

  deleteRecord(id: string) {
    const d = doc(this.firestore, `daily_service_records/${id}`);
    deleteDoc(d);
  }

  promptUpdate(id: string) {
    const rec = this.records.find(r => r.id === id);
    if (!rec) return;

    const newName = prompt('Patient name', rec.patientName) || rec.patientName;
    const newAge = Number(prompt('Age', String(rec.age ?? '')) ?? rec.age) || rec.age;
    const newGender = prompt('Gender', rec.gender) || rec.gender;
    const newSickness = prompt('Sickness Diagnosed', rec.sicknessDiagnosed) || rec.sicknessDiagnosed;
    const newTreatment = prompt('Treatment Provided', rec.treatmentProvided) || rec.treatmentProvided;
    const newPhys = prompt('Attending Physician', rec.attendingPhysician) || rec.attendingPhysician;

    const docRef = doc(this.firestore, `daily_service_records/${id}`);
    updateDoc(docRef, {
      patientName: newName,
      age: newAge,
      gender: newGender,
      sicknessDiagnosed: newSickness,
      treatmentProvided: newTreatment,
      attendingPhysician: newPhys
    });
  }
}
