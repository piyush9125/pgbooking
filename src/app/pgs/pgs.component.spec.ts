import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgsComponent } from './pgs.component';

describe('PgsComponent', () => {
  let component: PgsComponent;
  let fixture: ComponentFixture<PgsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PgsComponent]
    });
    fixture = TestBed.createComponent(PgsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
