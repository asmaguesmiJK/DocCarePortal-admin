import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterPharmacieComponent } from './ajouter-pharmacie.component';

describe('AjouterPharmacieComponent', () => {
  let component: AjouterPharmacieComponent;
  let fixture: ComponentFixture<AjouterPharmacieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterPharmacieComponent]
    });
    fixture = TestBed.createComponent(AjouterPharmacieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
