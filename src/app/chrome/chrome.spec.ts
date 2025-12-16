import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chrome } from './chrome';

describe('Chrome', () => {
  let component: Chrome;
  let fixture: ComponentFixture<Chrome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chrome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chrome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
