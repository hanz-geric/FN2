import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { App } from './app/app.component';
import { environment } from './app/environments/environment';
import { appConfig } from './app/app.config';


bootstrapApplication(App, {
  providers: [
    provideAnimations(),
    provideFirebaseApp(() => initializeApp(environment)),
    provideFirestore(() => getFirestore()),
    ...(appConfig.providers ?? [])
  ]
}).catch(err => console.error(err));
