import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuisJaraComponent } from './luis-jara-component';

describe('GiovanniDavilaComponent', () => {
  let component: LuisJaraComponent;
  let fixture: ComponentFixture<LuisJaraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuisJaraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuisJaraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
