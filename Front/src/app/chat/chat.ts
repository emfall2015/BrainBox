import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssistanceService } from '../assistance-service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat {

  question = '';
  messages: any;

  constructor(private assistanceService: AssistanceService) {
    this.messages = this.assistanceService.messages;
  }

  envoyer() {
    // Supprime les espaces et arrete l'éxecution si la question est vide
    if (!this.question.trim()) {
      return;
    }

    this.assistanceService.assistance(this.question);
    this.question = '';
  }

}