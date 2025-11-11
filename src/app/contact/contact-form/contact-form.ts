import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Contact } from '../contact';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss'
})
export class ContactForm {
  @Output() nuevoContactoEvent = new EventEmitter<Contact>()
contactForm = new FormGroup({
 email: new FormControl('', [Validators.required,
Validators.email]),
 message: new FormControl('', Validators.required)
 });
 get email() {
 return this.contactForm.get('email');
 }
 get message() {
 return this.contactForm.get('message');
 }

 enviarContacto(){
  if (this.contactForm.valid) {
    // Aseguramos que el valor no es nulo antes de emitir
    const contactValue = this.contactForm.getRawValue();
    this.nuevoContactoEvent.emit(contactValue as Contact);
    this.contactForm.reset(); // Limpiamos el formulario
  }
 }
}
