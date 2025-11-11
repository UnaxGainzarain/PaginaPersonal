import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  email: String 
  message: String 
  constructor(email: String, message: String) {
    this.email = email;
    this.message = message;
  }
}
