import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SessionNote {
  client: string;
  caregiver: string;
  caregiverReport: string;
  target1: string;
  target2: string;
  target3: string;
  target4: string;
  goal1LevelHelp: string;
  goal1Progress: string;
  goal1CaregiverAble: string;
  goal2LevelHelp: string;
  goal2Progress: string;
  goal2CaregiverAble: string;
  competencyCheck: string;
  clientResponse: string;
  newConcerns: string;
  homePractice: string;
  safetyReminders: string;
  followUpSchedule: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = '97156 Session Note Generator';
  
  sessionNote: SessionNote = {
    client: '',
    caregiver: '',
    caregiverReport: '',
    target1: '',
    target2: '',
    target3: '',
    target4: '',
    goal1LevelHelp: '',
    goal1Progress: '',
    goal1CaregiverAble: '',
    goal2LevelHelp: '',
    goal2Progress: '',
    goal2CaregiverAble: '',
    competencyCheck: 'NO',
    clientResponse: '',
    newConcerns: '',
    homePractice: '',
    safetyReminders: '',
    followUpSchedule: ''
  };

  generatedNote: string = '';
  savedDrafts: SessionNote[] = [];
  showDrafts: boolean = false;

  ngOnInit() {
    this.loadDrafts();
  }

  generateNote() {
    const targets = [
      this.sessionNote.target1,
      this.sessionNote.target2,
      this.sessionNote.target3,
      this.sessionNote.target4
    ].filter(t => t.trim() !== '');

    const targetsText = targets.length > 0 ? targets.join(', ') : '[targets not specified]';

    const followUp = this.sessionNote.followUpSchedule.trim() 
      ? this.sessionNote.followUpSchedule 
      : 'follow-up caregiver training is scheduled per service plan';

    this.generatedNote = `Client: ${this.sessionNote.client}. Caregiver: ${this.sessionNote.caregiver}. The guardian(s)/caregiver(s) report of how the client is responding to protocols implemented by them when performed outside the delivery of 97156 services: ${this.sessionNote.caregiverReport}. Training continued being provided using BST on four ongoing targets, among them ${targetsText}. For goal 1: levels of help: ${this.sessionNote.goal1LevelHelp}, quantitative progress: ${this.sessionNote.goal1Progress}, caregiver was able ${this.sessionNote.goal1CaregiverAble}. For goal 2: levels of help: ${this.sessionNote.goal2LevelHelp}, quantitative progress: ${this.sessionNote.goal2Progress}, caregiver was able ${this.sessionNote.goal2CaregiverAble}. Competency check conducted ${this.sessionNote.competencyCheck}. ${this.sessionNote.clientResponse}. New guardian/caregiver concerns that may necessitate future modification of treatment protocols ${this.sessionNote.newConcerns}. Caregivers participation: role-play, questions, in the moment feedback. The analyst reviewed protocol modifications with caregiver, caregiver provided informed consent. Implicit medical necessity: training is directly linked to reduction of maladaptive behaviors and increase of adaptive behaviors/skills. Treatment continuity/follow up. The note evidences caregivers functional learning and overcoming barriers. Home practice plan: ${this.sessionNote.homePractice}. Safety reminders: ${this.sessionNote.safetyReminders}. ${followUp}.`;
  }

  copyToClipboard() {
    if (!this.generatedNote) {
      alert('Please generate a note first');
      return;
    }
    
    navigator.clipboard.writeText(this.generatedNote).then(() => {
      alert('Note copied to clipboard!');
    }).catch(err => {
      alert('Failed to copy note');
      console.error('Copy error:', err);
    });
  }

  exportToPDF() {
    if (!this.generatedNote) {
      alert('Please generate a note first');
      return;
    }

    // Create a simple HTML page for printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>97156 Session Note</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { font-size: 18px; margin-bottom: 20px; }
              p { text-align: justify; }
            </style>
          </head>
          <body>
            <h1>97156 Session Note</h1>
            <p>${this.generatedNote}</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  }

  saveDraft() {
    const draft = { ...this.sessionNote };
    this.savedDrafts.push(draft);
    localStorage.setItem('sessionNoteDrafts', JSON.stringify(this.savedDrafts));
    alert('Draft saved successfully!');
  }

  loadDrafts() {
    const stored = localStorage.getItem('sessionNoteDrafts');
    if (stored) {
      this.savedDrafts = JSON.parse(stored);
    }
  }

  loadDraft(draft: SessionNote) {
    this.sessionNote = { ...draft };
    this.showDrafts = false;
    this.generatedNote = '';
  }

  deleteDraft(index: number) {
    if (confirm('Are you sure you want to delete this draft?')) {
      this.savedDrafts.splice(index, 1);
      localStorage.setItem('sessionNoteDrafts', JSON.stringify(this.savedDrafts));
    }
  }

  clearForm() {
    if (confirm('Are you sure you want to clear all fields?')) {
      this.sessionNote = {
        client: '',
        caregiver: '',
        caregiverReport: '',
        target1: '',
        target2: '',
        target3: '',
        target4: '',
        goal1LevelHelp: '',
        goal1Progress: '',
        goal1CaregiverAble: '',
        goal2LevelHelp: '',
        goal2Progress: '',
        goal2CaregiverAble: '',
        competencyCheck: 'NO',
        clientResponse: '',
        newConcerns: '',
        homePractice: '',
        safetyReminders: '',
        followUpSchedule: ''
      };
      this.generatedNote = '';
    }
  }

  toggleDrafts() {
    this.showDrafts = !this.showDrafts;
  }
}
