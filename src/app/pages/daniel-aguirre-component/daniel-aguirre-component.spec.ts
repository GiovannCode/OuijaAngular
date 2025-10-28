import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DanielAguirreComponent } from './daniel-aguirre.component';

describe('DanielAguirreComponent', () => {
  let component: DanielAguirreComponent;
  let fixture: ComponentFixture<DanielAguirreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DanielAguirreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DanielAguirreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
