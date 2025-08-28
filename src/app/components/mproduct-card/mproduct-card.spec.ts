import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MproductCard } from './mproduct-card';

describe('MproductCard', () => {
  let component: MproductCard;
  let fixture: ComponentFixture<MproductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MproductCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MproductCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
