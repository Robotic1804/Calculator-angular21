import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CalculatorComponent } from '../../calculator/calculator.component';

@Component({
  selector: 'app-calculator-view',
  imports: [CalculatorComponent],
  templateUrl: './calculator-view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./calculator-view.component.css']
})
export class CalculatorViewComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
