import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GiovanniDavilaComponent } from './giovanni-davila-component';

describe('GiovanniDavilaComponent', () => {
  let component: GiovanniDavilaComponent;
  let fixture: ComponentFixture<GiovanniDavilaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiovanniDavilaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GiovanniDavilaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
