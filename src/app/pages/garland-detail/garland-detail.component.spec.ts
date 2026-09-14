import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GarlandDetailComponent } from './garland-detail.component';

describe('GarlandDetailComponent', () => {
  let component: GarlandDetailComponent;
  let fixture: ComponentFixture<GarlandDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GarlandDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GarlandDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
