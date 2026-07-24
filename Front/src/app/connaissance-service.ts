import { Injectable, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Injectable({ providedIn: 'root' })
export class ConnaissanceService {
  private url = "http://localhost:9002/knowledge";

  constructor(private http: HttpClient, private router: Router) { }; // Injecter dans un constructeur


  getConnaissances() {
    return this.http.get(this.url);
  }

  supprimerConnaissance(id: string) {

    return this.http.delete(
      `${this.url}/${id}`
    );

  }
}
