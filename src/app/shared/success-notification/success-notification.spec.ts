import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessNotificationComponent } from './success-notification';

describe('SuccessNotification', () => {
  let component: SuccessNotificationComponent;
  let fixture: ComponentFixture<SuccessNotificationComponent>;  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessNotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessNotificationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
