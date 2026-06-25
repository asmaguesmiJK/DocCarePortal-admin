import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterLaboratoireComponent } from './ajouter-laboratoire.component';

describe('AjouterLaboratoireComponent', () => {
  let component: AjouterLaboratoireComponent;
  let fixture: ComponentFixture<AjouterLaboratoireComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterLaboratoireComponent]
    });
    fixture = TestBed.createComponent(AjouterLaboratoireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
