import { Component, Input } from '@angular/core';
import { Contact } from '../contact';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-contact-list',
  imports: [NgFor],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss'
})
export class ContactList {
  @Input() contactos: Contact[] = [];
}
