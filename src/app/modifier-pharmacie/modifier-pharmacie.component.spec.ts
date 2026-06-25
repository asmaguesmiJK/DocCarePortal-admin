import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierPharmacieComponent } from './modifier-pharmacie.component';

describe('ModifierPharmacieComponent', () => {
  let component: ModifierPharmacieComponent;
  let fixture: ComponentFixture<ModifierPharmacieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierPharmacieComponent]
    });
    fixture = TestBed.createComponent(ModifierPharmacieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
