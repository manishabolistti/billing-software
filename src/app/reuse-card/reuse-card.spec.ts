import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReuseCard } from './reuse-card';

describe('ReuseCard', () => {
  let component: ReuseCard;
  let fixture: ComponentFixture<ReuseCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReuseCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReuseCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
