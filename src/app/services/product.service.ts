import { Injectable, computed, inject } from '@angular/core';
import { TranslationService } from './translation.service';

export interface SubProduct {
  name: string;
  description: string;
}

export interface Product {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  image: string;
  subProducts?: SubProduct[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private translationService = inject(TranslationService);

  // Computed signal that returns the correct products based on language
  products = computed(() => {
    return this.translationService.currentLang() === 'en' ? this.productsEn : this.productsEs;
  });

  private productsEs: Product[] = [
    {
      id: 'textil-1',
      category: 'Categoría A: Comercialización Textil',
      title: 'Telas y Textiles',
      shortDescription: 'Variedad de telas de alta calidad para diversos usos industriales y de confección.',
      image: 'assets/images/fabrics.png',
      subProducts: [
        { name: 'Telas y Textiles', description: 'Amplia gama de tejidos planos y de punto.' }
      ]
    },
    {
      id: 'textil-2',
      category: 'Categoría A: Comercialización Textil',
      title: 'Insumos para confección',
      shortDescription: 'Todos los accesorios necesarios para la industria de la moda y manufactura.',
      image: 'assets/images/supplies.png',
      subProducts: [
        { name: 'Insumos', description: 'Botones, cierres, hilos, elásticos y más.' }
      ]
    },
    {
      id: 'textil-3',
      category: 'Categoría A: Comercialización Textil',
      title: 'Producto Terminado',
      shortDescription: 'Soluciones listas para el mercado con los más altos estándares de calidad.',
      image: 'assets/images/finished.png',
      subProducts: [
        { name: 'Producto Terminado', description: 'Prendas y artículos textiles finalizados.' }
      ]
    },
    {
      id: 'servicios-1',
      category: 'Categoría B: Servicios Especializados',
      title: 'Gestión Administrativa y Operativa',
      shortDescription: 'Optimización de procesos para su empresa.',
      image: 'assets/images/admin.png',
      subProducts: [
        { name: 'Gestión', description: 'Consultoría y administración eficiente.' }
      ]
    },
    {
      id: 'servicios-2',
      category: 'Categoría B: Servicios Especializados',
      title: 'Comercio Exterior',
      shortDescription: 'Soluciones de importación y exportación.',
      image: 'assets/images/trade.png',
      subProducts: [
        { name: 'Importación/Exportación', description: 'Logística y aduanas.' }
      ]
    },
    {
      id: 'servicios-3',
      category: 'Categoría B: Servicios Especializados',
      title: 'Soluciones Integrales',
      shortDescription: 'Estrategias completas para necesidades específicas.',
      image: 'assets/images/solutions.png',
      subProducts: [
        { name: 'Soluciones', description: 'Paquetes a medida para su negocio.' }
      ]
    }
  ];

  private productsEn: Product[] = [
    {
      id: 'textil-1',
      category: 'Category A: Textile Commercialization',
      title: 'Fabrics and Textiles',
      shortDescription: 'Variety of high reliability fabrics for diverse industrial and manufacturing uses.',
      image: 'assets/images/fabrics.png',
      subProducts: [
        { name: 'Fabrics and Textiles', description: 'Wide range of flat and knitted fabrics.' }
      ]
    },
    {
      id: 'textil-2',
      category: 'Category A: Textile Commercialization',
      title: 'Manufacturing Supplies',
      shortDescription: 'All necessary accessories for the fashion and manufacturing industry.',
      image: 'assets/images/supplies.png',
      subProducts: [
        { name: 'Supplies', description: 'Buttons, zippers, threads, elastics and more.' }
      ]
    },
    {
      id: 'textil-3',
      category: 'Category A: Textile Commercialization',
      title: 'Finished Product',
      shortDescription: 'Market-ready solutions with the highest quality standards.',
      image: 'assets/images/finished.png',
      subProducts: [
        { name: 'Finished Product', description: 'Finished garments and textile items.' }
      ]
    },
    {
      id: 'servicios-1',
      category: 'Category B: Specialized Services',
      title: 'Administrative and Operational Management',
      shortDescription: 'Process optimization for your company.',
      image: 'assets/images/admin.png',
      subProducts: [
        { name: 'Management', description: 'Efficient consulting and administration.' }
      ]
    },
    {
      id: 'servicios-2',
      category: 'Category B: Specialized Services',
      title: 'Foreign Trade',
      shortDescription: 'Import and export solutions.',
      image: 'assets/images/trade.png',
      subProducts: [
        { name: 'Import/Export', description: 'Logistics and customs.' }
      ]
    },
    {
      id: 'servicios-3',
      category: 'Category B: Specialized Services',
      title: 'Integral Solutions',
      shortDescription: 'Complete strategies for specific needs.',
      image: 'assets/images/solutions.png',
      subProducts: [
        { name: 'Solutions', description: 'Custom packages for your business.' }
      ]
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    // Return current value of signal
    return this.products();
  }
}
