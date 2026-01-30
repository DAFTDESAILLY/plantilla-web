import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslationService } from '../../services/translation.service';

@Component({
    selector: 'app-contact-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './contact-form.component.html',
    styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
    translationService = inject(TranslationService);
    contactForm: FormGroup;
    submitting = false;
    submitted = false;

    constructor(private fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', Validators.required],
            message: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.contactForm.valid) {
            this.submitting = true;
            // Simulate API call
            setTimeout(() => {
                this.submitting = false;
                this.submitted = true;
                this.contactForm.reset();
                setTimeout(() => this.submitted = false, 5000); // Hide success message after 5s
            }, 1500);
        } else {
            this.contactForm.markAllAsTouched();
        }
    }
}
