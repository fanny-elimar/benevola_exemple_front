import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintCreneauxComponent } from './print-creneaux.component';

describe('PrintCreneauxComponent', () => {
  let component: PrintCreneauxComponent;
  let fixture: ComponentFixture<PrintCreneauxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrintCreneauxComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrintCreneauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
