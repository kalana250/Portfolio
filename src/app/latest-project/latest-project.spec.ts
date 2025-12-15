import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestProject } from './latest-project';

describe('LatestProject', () => {
  let component: LatestProject;
  let fixture: ComponentFixture<LatestProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestProject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestProject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
