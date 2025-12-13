import { Routes } from '@angular/router';

export const routes: Routes = [
  // ============================================
  // RUTA PARA LA CALCULADORA
  // ============================================
  {
    // 1. PATH: Define la URL en el navegador
    // URL resultante: http://localhost:4200/calculator
    path: 'calculator',

    // 2. LOADCOMPONENT: Carga lazy (perezosa) del componente
    // Esto mejora el rendimiento porque solo carga el código cuando se necesita
    loadComponent: () =>
      import('../calculator/views/calculator-view/calculator-view.component')
        .then(m => m.CalculatorViewComponent)
    // El import() devuelve una Promise con el módulo
    // .then() extrae la clase CalculatorViewComponent del módulo
  },

  // ============================================
  // RUTA POR DEFECTO (REDIRECCIÓN)
  // ============================================
  {
    // Path vacío '' = ruta raíz (http://localhost:4200/)
    path: '',

    // Redirige automáticamente a /calculator
    redirectTo: 'calculator',

    // pathMatch: 'full' significa que debe coincidir EXACTAMENTE con la ruta vacía
    // Si usas 'prefix', cualquier ruta que empiece con '' coincidiría (todas)
    pathMatch: 'full'
  }
];
