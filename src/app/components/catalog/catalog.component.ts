import { Component, inject, computed } from '@angular/core';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { Product, ProductService } from '../../services/product.service';
import { TranslationService } from '../../services/translation.service';

@Component({
    selector: 'app-catalog',
    standalone: true,
    imports: [CommonModule], // CommonModule for KeyValuePipe if needed, though pure control flow usually handles it. KeyValuePipe is needed for Map iteration in template if using Map.
    templateUrl: './catalog.component.html',
    styleUrl: './catalog.component.scss'
})
export class CatalogComponent {
    private productService = inject(ProductService);
    translationService = inject(TranslationService);

    // Computed signal that groups products by category whenever products changes
    categories = computed(() => {
        const products = this.productService.products();
        const map = new Map<string, Product[]>();

        products.forEach(product => {
            if (!map.has(product.category)) {
                map.set(product.category, []);
            }
            map.get(product.category)?.push(product);
        });

        return map;
    });

    getWhatsAppLink(productName: string): string {
        const phone = '525552939395';
        const message = encodeURIComponent(`Hola, me interesa cotizar ${productName}`);
        return `https://wa.me/${phone}?text=${message}`;
    }
}
