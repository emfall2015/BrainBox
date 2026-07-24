import { Component, signal } from '@angular/core';
import { ConnaissanceService } from '../connaissance-service';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-connaissance',
  imports: [DatePipe],
  templateUrl: './connaissance.html',
  styleUrl: './connaissance.css',
})

export class Connaissance {

  constructor(private connaissanceService: ConnaissanceService) { };

  connaissances = signal<any | null>(null);
  // Liste de toutes les connaissances 
  getConnaissances() {


    this.connaissanceService.getConnaissances().subscribe({

      next: (res: { connaissances?: any[] }) => {

        const results = res.connaissances ?? [];

        this.connaissances.set(results);

      },
      error: err => console.error(err)

    });
    return this.connaissances;

  }
  // Supprimer connaissance
  supprimer(id: string) {

    if (confirm("Voulez-vous supprimer cette connaissance ?")) {

      this.connaissanceService.supprimerConnaissance(id)
        .subscribe({

          next: () => {

            console.log("Supprimé");

            // recharger la liste
            this.getConnaissances();

          },

          error: (err) => {

            console.error(err);

          }

        });

    }

  }

}