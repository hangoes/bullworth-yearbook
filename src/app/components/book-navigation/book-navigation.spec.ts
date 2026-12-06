import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookNavigation } from './book-navigation';

describe('BookNavigation', () => {
  let component: BookNavigation;
  let fixture: ComponentFixture<BookNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(BookNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
