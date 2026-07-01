import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorComponent } from './error.component';

describe('ErrorComponent', () => {
  let component: ErrorComponent;
  let fixture: ComponentFixture<ErrorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ErrorComponent]
    });
    fixture = TestBed.createComponent(ErrorComponent);
    component = fixture.componentInstance;
    component.msg = 'Test error message';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a required msg input', () => {
    expect(component.msg).toBe('Test error message');
  });

  it('should update msg when input changes', () => {
    component.msg = 'New error';
    fixture.detectChanges();
    expect(component.msg).toBe('New error');
  });
});
