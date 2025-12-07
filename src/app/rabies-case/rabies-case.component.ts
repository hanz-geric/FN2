import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'rabies-case',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rabies-case.component.html',
  styleUrls: ['./rabies-case.component.css']
})
export class RabiesCase {
  title = signal('Rabies Case Reports');

  date = signal('');
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('Male');

  animalType = signal('Dog');
  rabiesStatus = signal('Unknown');
  treatmentGiven = signal('');

  records: any[] = [];

  constructor(private firestore: Firestore) {
    const col = collection(this.firestore, 'rabies_cases');
    collectionData(col, { idField: 'id' }).subscribe(data => this.records = data);
  }

  addRecord() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const animalType = this.animalType();
    const rabiesStatus = this.rabiesStatus();
    const treatmentGiven = this.treatmentGiven();

    if (!date || !patientName) return;

    const col = collection(this.firestore, 'rabies_cases');
    addDoc(col, {
      date: new Date(date),
      patientName,
      age,
      gender,
      animalType,
      rabiesStatus,
      treatmentGiven
    });

    this.date.set('');
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('Male');
    this.animalType.set('Dog');
    this.rabiesStatus.set('Unknown');
    this.treatmentGiven.set('');
  }

  parseNumber(v: any): number | null {
    return v ? Number(v) : null;
  }

  deleteRecord(id: string) {
    const d = doc(this.firestore, `rabies_cases/${id}`);
    deleteDoc(d);
  }

  promptUpdate(id: string) {
    const rec = this.records.find(r => r.id === id);
    if (!rec) return;

    const newName = prompt('Patient name', rec.patientName) || rec.patientName;
    const newAge = Number(prompt('Age', String(rec.age ?? '')) ?? rec.age) || rec.age;
    const newGender = prompt('Gender', rec.gender) || rec.gender;

    const newAnimal = prompt('Animal Type', rec.animalType) || rec.animalType;
    const newStatus = prompt('Rabies Status', rec.rabiesStatus) || rec.rabiesStatus;
    const newTreatment = prompt('Treatment Given', rec.treatmentGiven) || rec.treatmentGiven;

    const docRef = doc(this.firestore, `rabies_cases/${id}`);
    updateDoc(docRef, {
      patientName: newName,
      age: newAge,
      gender: newGender,
      animalType: newAnimal,
      rabiesStatus: newStatus,
      treatmentGiven: newTreatment
    });
  }
}
