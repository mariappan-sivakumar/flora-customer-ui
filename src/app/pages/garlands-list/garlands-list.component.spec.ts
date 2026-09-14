import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GarlandsListComponent } from './garlands-list.component';

describe('GarlandsListComponent', () => {
  let component: GarlandsListComponent;
  let fixture: ComponentFixture<GarlandsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GarlandsListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GarlandsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
