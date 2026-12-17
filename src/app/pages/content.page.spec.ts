import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import ContentPageComponent from './content.page';
import { CONTENT_ITEMS } from '../data/content';

describe('ContentPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'content', component: ContentPageComponent }]),
      ],
    }).compileComponents();
  });

  it('should create and display all items grouped by year', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/content',
      ContentPageComponent
    );

    expect(component).toBeTruthy();
    expect(component.filteredCount()).toBe(CONTENT_ITEMS.length);
    expect(component.groupedItems()[0].year).toBe(2026);
  });

  it('should initialize filters from URL query parameters', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/content?type=podcast&tag=analog&year=2024&q=web',
      ContentPageComponent
    );

    expect(component.selectedType()).toBe('podcast');
    expect(component.selectedTag()).toBe('Analog');
    expect(component.selectedYear()).toBe(2024);
    expect(component.searchQuery()).toBe('web');
    expect(component.filteredCount()).toBe(1);
    expect(component.filteredItems()[0].id).toBe('web-rush-290-analog');
  });

  it('should update URL query parameters when filters change and clear them on reset', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    const component = await harness.navigateByUrl(
      '/content',
      ContentPageComponent
    );

    component.selectType('podcast');
    await harness.fixture.whenStable();
    expect(router.url).toBe('/content?type=podcast');
    expect(
      component.filteredItems().every((item) => item.type === 'podcast')
    ).toBe(true);

    component.toggleTag('Analog');
    await harness.fixture.whenStable();
    expect(router.url).toBe('/content?type=podcast&tag=Analog');

    component.selectYear(2024);
    await harness.fixture.whenStable();
    expect(router.url).toBe('/content?type=podcast&tag=Analog&year=2024');
    expect(component.groupedItems().length).toBe(1);
    expect(component.groupedItems()[0].year).toBe(2024);

    component.setSearchQuery('ViteConf');
    await harness.fixture.whenStable();
    expect(router.url).toBe(
      '/content?type=podcast&tag=Analog&year=2024&q=ViteConf'
    );

    component.clearFilters();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/content');
    expect(component.filteredCount()).toBe(CONTENT_ITEMS.length);
    expect(component.hasActiveFilters()).toBe(false);
  });

  it('should filter YouTube videos via type=video query parameter', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/content?type=video',
      ContentPageComponent
    );

    expect(component.selectedType()).toBe('video');
    expect(component.filteredCount()).toBeGreaterThan(0);
    expect(
      component.filteredItems().every((item) => item.type === 'video')
    ).toBe(true);
  });

  it('should gracefully ignore invalid query parameter values', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/content?type=unknown&tag=DoesNotExist&year=1999',
      ContentPageComponent
    );

    expect(component.selectedType()).toBe('all');
    expect(component.selectedTag()).toBeNull();
    expect(component.selectedYear()).toBe('all');
    expect(component.filteredCount()).toBe(CONTENT_ITEMS.length);
  });
});
