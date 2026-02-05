import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetupInicialComponent } from './setup-inicial.component';

describe('SetupInicialComponent', () => {
  let component: SetupInicialComponent;
  let fixture: ComponentFixture<SetupInicialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetupInicialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetupInicialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
