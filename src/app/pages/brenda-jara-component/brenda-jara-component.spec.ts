import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrendaJaraComponent } from './brenda-jara-component';

describe('BrendaJaraComponent', () => {
  let component: BrendaJaraComponent;
  let fixture: ComponentFixture<BrendaJaraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrendaJaraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrendaJaraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
