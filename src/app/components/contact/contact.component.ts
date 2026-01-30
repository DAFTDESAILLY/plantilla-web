import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactFormComponent } from '../contact-form/contact-form.component';
import { TranslationService } from '../../services/translation.service';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, ContactFormComponent],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.scss'
})
export class ContactComponent {
    translationService = inject(TranslationService);
}
