import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierLaboratoireComponent } from './modifier-laboratoire.component';

describe('ModifierLaboratoireComponent', () => {
  let component: ModifierLaboratoireComponent;
  let fixture: ComponentFixture<ModifierLaboratoireComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierLaboratoireComponent]
    });
    fixture = TestBed.createComponent(ModifierLaboratoireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
