import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'water-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './water-analysis.component.html',
  styleUrls: ['./water-analysis.component.css']
})
export class WaterAnalysis {
  title = signal('Water Analysis Results');

  date = signal('');
  sourceAddress = signal('');
  waterStatus = signal('Potable');
  remarks = signal('');

  records: any[] = [];

  constructor(private firestore: Firestore) {
    const col = collection(this.firestore, 'water_analysis_results');
    collectionData(col, { idField: 'id' }).subscribe(data => this.records = data);
  }

  addRecord() {
    const date = this.date();
    const sourceAddress = this.sourceAddress();
    const waterStatus = this.waterStatus();
    const remarks = this.remarks();

    if (!date || !sourceAddress) return;

    const col = collection(this.firestore, 'water_analysis_results');
    addDoc(col, {
      date: new Date(date),
      sourceAddress,
      waterStatus,
      remarks
    });

    this.date.set('');
    this.sourceAddress.set('');
    this.waterStatus.set('Potable');
    this.remarks.set('');
  }

  deleteRecord(id: string) {
    const d = doc(this.firestore, `water_analysis_results/${id}`);
    deleteDoc(d);
  }

  promptUpdate(id: string) {
    const rec = this.records.find(r => r.id === id);
    if (!rec) return;

    const newSource = prompt('Source Address', rec.sourceAddress) || rec.sourceAddress;
    const newStatus = prompt('Water Status (Potable / Not Potable)', rec.waterStatus) || rec.waterStatus;
    const newRemarks = prompt('Remarks', rec.remarks) || rec.remarks;

    const docRef = doc(this.firestore, `water_analysis_results/${id}`);
    updateDoc(docRef, {
      sourceAddress: newSource,
      waterStatus: newStatus,
      remarks: newRemarks
    });
  }
}
