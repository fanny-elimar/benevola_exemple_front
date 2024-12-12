import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreneauAddComponent } from './creneau-add.component';

describe('CreneauAddComponent', () => {
  let component: CreneauAddComponent;
  let fixture: ComponentFixture<CreneauAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreneauAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreneauAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
