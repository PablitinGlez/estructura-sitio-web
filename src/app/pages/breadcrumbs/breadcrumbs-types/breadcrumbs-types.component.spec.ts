import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbsTypesComponent } from './breadcrumbs-types.component';

describe('BreadcrumbsTypesComponent', () => {
  let component: BreadcrumbsTypesComponent;
  let fixture: ComponentFixture<BreadcrumbsTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbsTypesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadcrumbsTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
