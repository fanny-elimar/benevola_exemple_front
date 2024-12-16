import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintCreneauxSansInfoComponent } from './print-creneaux-sans-info.component';

describe('PrintCreneauxSansInfoComponent', () => {
  let component: PrintCreneauxSansInfoComponent;
  let fixture: ComponentFixture<PrintCreneauxSansInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrintCreneauxSansInfoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrintCreneauxSansInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
