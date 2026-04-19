import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.html',
  styleUrl: './profil.css'
})
export class ProfilComponent {
  nom     = 'Arame';
  prenom  = 'Abdelaziz';
  email   = 'abdelazizarame@gmail.com';
  niveau  = 'cycle ingenieur';
}