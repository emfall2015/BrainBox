
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-connaissance-form',
  imports: [FormsModule],
  templateUrl: './connaissance-form.html',
  styleUrl: './connaissance-form.css',
})
export class ConnaissanceForm {


  private apiUrl = 'http://localhost:9002/knowledge';

  connaissance = {
    titre: '',
    contenu: '',
    categorie: '',
    tags: [] as string[],
    dateCreation: this.formatDate(new Date())
  };

  tagsInput = '';

  notification = signal({
    message: '',
    success: false
  });


  constructor(private http: HttpClient) { }

  ajouterConnaissance() {

    // transformer les tags
    this.connaissance.tags = this.tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    this.http.post(this.apiUrl, this.connaissance)
      .subscribe({

        next: () => {

          this.notification.set({
            message: 'Connaissance ajoutée avec succès !',
            success: true
          });

          // reset formulaire
          this.connaissance = {
            titre: '',
            contenu: '',
            categorie: '',
            tags: [],
            dateCreation: this.formatDate(new Date())
          };

          this.tagsInput = '';

          // masquer notification après 3s
          setTimeout(() => {
            this.notification.set({
              message: '',
              success: false
            });
          }, 3000);
        },

        error: (err) => {

          this.notification.set({
            message: 'Erreur lors de l\'enregistrement',
            success: false
          });

          console.error(err);

          setTimeout(() => {
            this.notification.set({ message: '', success: false });
          }, 3000);
        }
      });
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}