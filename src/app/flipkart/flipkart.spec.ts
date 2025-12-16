import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Flipkart } from './flipkart';

describe('Flipkart', () => {
  let component: Flipkart;
  let fixture: ComponentFixture<Flipkart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Flipkart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Flipkart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
