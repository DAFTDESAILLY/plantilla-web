import { Component, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { CatalogComponent } from './components/catalog/catalog.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    CatalogComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('make-love-style');

  constructor(private meta: Meta, private titleService: Title) {
    this.titleService.setTitle('MAKE LOVE STYLE - Soluciones Textiles y Servicios Corporativos');
    this.meta.addTags([
      { name: 'description', content: 'Soluciones integrales de comercialización textil y servicios especializados en México.' },
      { property: 'og:title', content: 'MAKE LOVE STYLE - Soluciones Textiles' },
      { property: 'og:description', content: 'Soluciones integrales que generan valor y confianza. Alcance nacional e internacional.' },
      // { property: 'og:image', content: 'assets/images/og-image.jpg' } // Placeholder
    ]);
  }
}
