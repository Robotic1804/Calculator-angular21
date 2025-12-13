import { ChangeDetectionStrategy, Component, viewChildren,computed } from '@angular/core';
import { CalculatorButtonComponent } from '../calculator-button/calculator-button.component';
import { inject } from '@angular/core';
import { CalculatorService } from '../services/calculator.service';

@Component({
  selector: 'calculator',
  templateUrl: './calculator.component.html',
  imports: [CalculatorButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: [],
  host: {

    '(document:keyup)': 'handleKeyboardEvent($event)'
  }
  
})
export class CalculatorComponent {
  private calculatorService = inject(CalculatorService)
  public calculatorButtons = viewChildren(CalculatorButtonComponent)
  public resultText = computed(() => this.calculatorService.resultText())
  public subResultText = computed(() => this.calculatorService.subResultText())
  public lastOperator = computed(() => this.calculatorService.lastOperator())
  handleClick(key: string) {
   this.calculatorService.constructNumber(key)
  }
  //@HostListener('document:keyup', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const keyEquivalents: Record<string, string> = {
      Escape: 'C',
      Clear: 'C',
      'X': '*',
      '/': '÷',
      Enter: '=',
    };
    // ?? (Nullish Coalescing): Retorna el valor de la derecha solo si la izquierda es null o undefined
    // A diferencia de ||, no considera otros valores falsy como 0, "" o false

    const key = event.key;
    const keyValue = keyEquivalents[key] ?? key;
    this.handleClick(keyValue);
    this.calculatorButtons().forEach((button) => {
      button.keyboardPressedStyle(keyValue);
    });
  }
}