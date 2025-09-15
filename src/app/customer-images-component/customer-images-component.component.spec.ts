import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerImagesComponentComponent } from './customer-images-component.component';

describe('CustomerImagesComponentComponent', () => {
  let component: CustomerImagesComponentComponent;
  let fixture: ComponentFixture<CustomerImagesComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerImagesComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerImagesComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
