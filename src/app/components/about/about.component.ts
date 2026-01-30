import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

interface ValueItem {
    title: string;
    description: string;
}

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss'
})
export class AboutComponent {
    translationService = inject(TranslationService);
    selectedValue: any = null;

    selectValue(value: any) {
        this.selectedValue = value;
    }

    closeModal() {
        this.selectedValue = null;
    }
}
