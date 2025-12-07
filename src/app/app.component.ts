import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
	Firestore,
	collection,
	collectionData,
	addDoc,
	doc,
	deleteDoc,
	updateDoc
} from '@angular/fire/firestore';

import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [CommonModule, FormsModule, RouterOutlet, RouterLink],
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css']
})
export class App {

	title = signal('APPDEV Angular with Firebase Demonstration with Student ManagementSystem');

	studentName = signal('');
	studentAge = signal<number | null>(null);
	studentMotto = signal('');
	studentCourse = signal('');
	studentSex = signal('');

	students: any[] = [];

	constructor(private firestore: Firestore) {

		const studentsCollection = collection(this.firestore, 'students');

		collectionData(studentsCollection, { idField: 'id' })
			.subscribe(data => {
				this.students = data;
			});
	}

	addStudent() {
		const name = this.studentName();
		const motto = this.studentMotto();
		const course = this.studentCourse();
		const sex = this.studentSex();
		const age = this.studentAge();

		if (name && age) {
			const studentsCollection = collection(this.firestore, 'students');

			addDoc(studentsCollection, { name, course, motto, age, sex });

			this.studentName.set('');
			this.studentMotto.set('');
			this.studentCourse.set('');
			this.studentSex.set('');
			this.studentAge.set(null);
		}
	}

	deleteStudent(id: string) {
		const studentDoc = doc(this.firestore, `students/${id}`);
		deleteDoc(studentDoc);
	}

	updateStudent(id: string, newName: string, newAge: number, newCourse: string, newMotto: string, newSex: string) {
		const studentDoc = doc(this.firestore, `students/${id}`);
		updateDoc(studentDoc, { name: newName, age: newAge, course: newCourse, motto: newMotto, sex: newSex });
	}
}

