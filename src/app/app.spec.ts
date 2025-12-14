import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { RouterOutlet } from '@angular/router';




describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('it should be4', () => { 
    //arrange
    const numb1 = 1;
    const num2 = 4;
    //Act
    const result = numb1 + num2;
    //Assert
    expect(2 + 2).toBe(4);
  });

  it('it should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;
    console.log(app);
    expect(app).toBeTruthy();
  });
  it('should render router-outlet', () => {
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    const RouterOutlet = compiled.querySelector('router-outlet');
    expect(RouterOutlet).toBeTruthy();
   })
  it('should render router-outlet with css classes', () => { 
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    const divElment = compiled.querySelector('div');
    const mustHaveClasess =
      'min-w-screen min-h-screen bg-slate-500 flex items-center justify-center px-5 py-5.split(" ")';
    
    divElment?.classList.forEach(className => {
      expect(mustHaveClasess).toContain(className);
    })
    //expect(divElment?.classList.value).toBe(mustHaveClasess);
  })
  it('should render buy me a beer link', () => {
    //Todo
    //fixture
    //compiled
    //linklement queryselector a
    //linkElement.getAttribute('') href, title
    //title, href, target

    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    const linkElement = compiled.querySelector('a');
    expect(linkElement).toBeTruthy();
    expect(linkElement?.getAttribute('href')).toBe('https://www.buymeacoffee.com/scottwindon');
    expect(linkElement?.getAttribute('title')).toBe('Buy me a beer');
    expect(linkElement?.getAttribute('target')).toBe('_blank');

})

});
