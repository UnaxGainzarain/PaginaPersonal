import { Component, signal } from '@angular/core';
import { Profile } from "./profile/profile";
import { ContactForm } from "./contact/contact-form/contact-form";
import { Contact } from "./contact/contact";
import { ContactList } from "./contact/contact-list/contact-list";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [Profile, ContactForm, ContactList, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  contactos = signal<Contact[]>([]);

  agregarContacto(nuevoContacto: Contact) {
    this.contactos.update(contactos => [...contactos, nuevoContacto]);
  }
}
