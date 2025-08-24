import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckoutComponent } from './checkout.component';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an invalid form when empty', () => {
    expect(component.checkoutForm.valid).toBeFalsy();
  });

  it('should make the name control valid when filled', () => {
    let nameControl = component.checkoutForm.get('nomeCompleto');
    nameControl?.setValue('John Doe');
    expect(nameControl?.valid).toBeTruthy();
  });

  it('should validate the email format', () => {
    let emailControl = component.checkoutForm.get('email');
    emailControl?.setValue('teste'); // Email inválido
    expect(emailControl?.valid).toBeFalsy();

    emailControl?.setValue('teste@email.com'); // Email válido
    expect(emailControl?.valid).toBeTruthy();
  });


});
