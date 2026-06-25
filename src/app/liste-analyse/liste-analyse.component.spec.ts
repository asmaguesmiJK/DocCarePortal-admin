import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAnalyseComponent } from './liste-analyse.component';

describe('ListeAnalyseComponent', () => {
  let component: ListeAnalyseComponent;
  let fixture: ComponentFixture<ListeAnalyseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListeAnalyseComponent]
    });
    fixture = TestBed.createComponent(ListeAnalyseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
