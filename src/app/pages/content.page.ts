import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { RouteMeta } from '@analogjs/router';

import {
  CONTENT_ITEMS,
  CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
  CONTENT_TYPE_PLURALS,
  ContentItem,
  ContentType,
} from '../data/content';

export const routeMeta: RouteMeta = {
  title: 'Content | Brandon Roberts',
  meta: [
    {
      name: 'description',
      content:
        'Conference talks, YouTube videos, podcasts, livestreams, and workshops by Brandon Roberts on web frameworks, build tools, and open source.',
    },
    {
      property: 'og:title',
      content: 'Content | Brandon Roberts',
    },
    {
      property: 'og:description',
      content:
        'Conference talks, YouTube videos, podcasts, livestreams, and workshops by Brandon Roberts on web frameworks, build tools, and open source.',
    },
  ],
};

interface YearGroup {
  year: number;
  items: ContentItem[];
}

function isContentType(value: string | null): value is ContentType {
  return value !== null && (CONTENT_TYPES as string[]).includes(value);
}

@Component({
  selector: 'content-page',
  template: `
    <div class="w-full max-w-5xl mx-auto py-4 px-2 sm:px-4">
      <!-- Page Header -->
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Content
        </h2>
        <p class="mt-2 text-base text-gray-600 dark:text-gray-300">
          Conference talks, YouTube videos, podcasts, livestreams, and workshops on web frameworks,
          build tools, and open source.
        </p>
      </div>

      <!-- Search & Filter Controls -->
      <div
        class="mb-8 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-800/50 p-4 sm:p-5 space-y-4"
      >
        <div class="flex flex-col sm:flex-row gap-3">
          <!-- Search input -->
          <div class="relative flex-1">
            <label for="content-search" class="sr-only">Search talks, videos, events, or topics</label>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
            <input
              id="content-search"
              type="search"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              placeholder="Search talks, videos, events, or topics..."
              class="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 pl-10 pr-9 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
            @if (searchQuery()) {
              <button
                type="button"
                (click)="setSearchQuery('')"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                aria-label="Clear search"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            }
          </div>

          <!-- Year filter -->
          <div class="sm:w-40">
            <label for="content-year" class="sr-only">Filter by year</label>
            <select
              id="content-year"
              [value]="selectedYear()"
              (change)="onYearChange($event)"
              class="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            >
              <option value="all">All years</option>
              @for (year of availableYears; track year) {
                <option [value]="year">{{ year }}</option>
              }
            </select>
          </div>
        </div>

        <!-- Type filter pills -->
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by format">
          <button
            type="button"
            (click)="selectType('all')"
            [attr.aria-pressed]="selectedType() === 'all'"
            [class]="getTypeFilterClass('all')"
          >
            All
            <span class="ml-1 opacity-75 text-xs">{{ allItems.length }}</span>
          </button>
          @for (type of contentTypes; track type) {
            <button
              type="button"
              (click)="selectType(type)"
              [attr.aria-pressed]="selectedType() === type"
              [class]="getTypeFilterClass(type)"
            >
              {{ typePlurals[type] }}
              <span class="ml-1 opacity-75 text-xs">{{ typeCounts()[type] }}</span>
            </button>
          }
        </div>

        <!-- Topic tags -->
        <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-gray-200 dark:border-gray-700/80">
          <span class="text-xs font-medium text-gray-500 dark:text-gray-400 mr-1">Topics:</span>
          @for (tag of availableTags; track tag) {
            <button
              type="button"
              (click)="toggleTag(tag)"
              [attr.aria-pressed]="selectedTag() === tag"
              [class]="
                selectedTag() === tag
                  ? 'rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-600 text-white transition-colors cursor-pointer'
                  : 'rounded-full px-2.5 py-0.5 text-xs font-medium bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer'
              "
            >
              #{{ tag }}
            </button>
          }
        </div>

        <!-- Results bar -->
        <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-1">
          <span>
            Showing <strong class="text-gray-800 dark:text-gray-200">{{ filteredCount() }}</strong>
            of {{ allItems.length }} items
          </span>
          @if (hasActiveFilters()) {
            <button
              type="button"
              (click)="clearFilters()"
              class="font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          }
        </div>
      </div>

      <!-- Upcoming Section (renders automatically when upcoming items are added) -->
      @if (upcomingItems().length > 0) {
        <section class="mb-10" aria-labelledby="upcoming-heading">
          <div class="flex items-center gap-3 mb-4">
            <h3
              id="upcoming-heading"
              class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"
            >
              <span class="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              Upcoming
            </h3>
            <div class="h-px flex-1 bg-gray-200 dark:bg-gray-700"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            @for (item of upcomingItems(); track item.id) {
              <div
                class="group rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-5 shadow-sm hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2.5">
                    <span [class]="getTypeBadgeClass(item.type)">
                      {{ typeLabels[item.type] }}
                    </span>
                    <span class="text-xs font-medium text-gray-500 dark:text-gray-400">
                      {{ item.date || item.year }}
                    </span>
                  </div>

                  <h4 class="text-base font-semibold leading-snug text-gray-900 dark:text-white">
                    <a
                      [href]="item.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {{ item.title }}
                    </a>
                  </h4>

                  @if (item.event) {
                    <p class="mt-1 text-xs font-medium text-gray-600 dark:text-gray-400">
                      {{ item.event }}
                    </p>
                  }

                  @if (item.description) {
                    <p class="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {{ item.description }}
                    </p>
                  }
                </div>

                <div class="mt-4 pt-3 border-t border-gray-200/70 dark:border-gray-700/70 flex items-center justify-between gap-2">
                  <div class="flex flex-wrap gap-1.5">
                    @for (tag of item.tags; track tag) {
                      <button
                        type="button"
                        (click)="toggleTag(tag)"
                        class="rounded-md bg-white/80 dark:bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      >
                        #{{ tag }}
                      </button>
                    }
                  </div>
                  <a
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Details
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-3.5 w-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            }
          </div>
        </section>
      }

      <!-- Content Grouped by Year -->
      @for (group of groupedItems(); track group.year) {
        <section class="mb-10" [attr.aria-labelledby]="'year-' + group.year">
          <div class="flex items-center gap-3 mb-4">
            <h3
              [id]="'year-' + group.year"
              class="text-xl font-bold text-gray-900 dark:text-white"
            >
              {{ group.year }}
            </h3>
            <span
              class="rounded-full bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-400"
            >
              {{ group.items.length }}
            </span>
            <div class="h-px flex-1 bg-gray-200 dark:bg-gray-700"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            @for (item of group.items; track item.id) {
              <div
                class="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/70 p-5 shadow-sm hover:shadow-md hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2.5">
                    <span [class]="getTypeBadgeClass(item.type)">
                      {{ typeLabels[item.type] }}
                    </span>
                    <span class="text-xs font-medium text-gray-500 dark:text-gray-400">
                      {{ item.date || item.year }}
                    </span>
                  </div>

                  <h4 class="text-base font-semibold leading-snug text-gray-900 dark:text-white">
                    <a
                      [href]="item.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {{ item.title }}
                    </a>
                  </h4>

                  @if (item.event) {
                    <p class="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                      {{ item.event }}
                    </p>
                  }

                  @if (item.description) {
                    <p class="mt-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {{ item.description }}
                    </p>
                  }
                </div>

                <div
                  class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/70 flex items-center justify-between gap-2"
                >
                  <div class="flex flex-wrap gap-1.5">
                    @for (tag of item.tags; track tag) {
                      <button
                        type="button"
                        (click)="toggleTag(tag)"
                        [class]="
                          selectedTag() === tag
                            ? 'rounded-md bg-blue-600 px-2 py-0.5 text-xs font-medium text-white transition-colors cursor-pointer'
                            : 'rounded-md bg-gray-100 dark:bg-gray-700/70 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-blue-600 dark:hover:text-blue-300 transition-colors cursor-pointer'
                        "
                      >
                        #{{ tag }}
                      </button>
                    }
                  </div>

                  <a
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {{ getActionLabel(item.type) }}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            }
          </div>
        </section>
      } @empty {
        @if (upcomingItems().length === 0) {
          <div
            class="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-12 px-6 text-center"
          >
            <p class="text-base font-medium text-gray-700 dark:text-gray-200">
              No content matches your current filters.
            </p>
            <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your search query or clearing the active filters.
            </p>
            <button
              type="button"
              (click)="clearFilters()"
              class="mt-4 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        }
      }
    </div>
  `,
})
export default class ContentPageComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly allItems = CONTENT_ITEMS;
  readonly contentTypes = CONTENT_TYPES;
  readonly typeLabels = CONTENT_TYPE_LABELS;
  readonly typePlurals = CONTENT_TYPE_PLURALS;

  readonly availableYears: number[] = Array.from(
    new Set(CONTENT_ITEMS.map((item) => item.year))
  ).sort((a, b) => b - a);

  readonly availableTags: string[] = (() => {
    const counts = new Map<string, number>();
    for (const item of CONTENT_ITEMS) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  })();

  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  readonly searchQuery = computed(() => this.queryParams().get('q') ?? '');

  readonly selectedType = computed<ContentType | 'all'>(() => {
    const raw = this.queryParams().get('type');
    return isContentType(raw) ? raw : 'all';
  });

  readonly selectedTag = computed<string | null>(() => {
    const raw = this.queryParams().get('tag');
    if (!raw) {
      return null;
    }
    const lower = raw.toLowerCase();
    return this.availableTags.find((tag) => tag.toLowerCase() === lower) ?? null;
  });

  readonly selectedYear = computed<number | 'all'>(() => {
    const raw = this.queryParams().get('year');
    if (!raw) {
      return 'all';
    }
    const parsed = Number(raw);
    return this.availableYears.includes(parsed) ? parsed : 'all';
  });

  readonly typeCounts = computed<Record<ContentType, number>>(() => {
    const counts: Record<ContentType, number> = {
      talk: 0,
      video: 0,
      podcast: 0,
      stream: 0,
      workshop: 0,
    };
    for (const item of this.allItems) {
      counts[item.type]++;
    }
    return counts;
  });

  readonly filteredItems = computed<ContentItem[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const type = this.selectedType();
    const tag = this.selectedTag();
    const year = this.selectedYear();

    return this.allItems.filter((item) => {
      if (type !== 'all' && item.type !== type) {
        return false;
      }
      if (tag && !item.tags.includes(tag)) {
        return false;
      }
      if (year !== 'all' && item.year !== year) {
        return false;
      }
      if (query) {
        const haystack = [
          item.title,
          item.event ?? '',
          item.description ?? '',
          item.date ?? '',
          String(item.year),
          CONTENT_TYPE_LABELS[item.type],
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });
  });

  readonly upcomingItems = computed<ContentItem[]>(() =>
    this.filteredItems().filter((item) => item.upcoming)
  );

  readonly groupedItems = computed<YearGroup[]>(() => {
    const groups = new Map<number, ContentItem[]>();
    for (const item of this.filteredItems()) {
      if (item.upcoming) {
        continue;
      }
      const existing = groups.get(item.year);
      if (existing) {
        existing.push(item);
      } else {
        groups.set(item.year, [item]);
      }
    }

    return Array.from(groups.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, items]) => ({ year, items }));
  });

  readonly filteredCount = computed(() => this.filteredItems().length);

  readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim().length > 0 ||
      this.selectedType() !== 'all' ||
      this.selectedTag() !== null ||
      this.selectedYear() !== 'all'
  );

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.setSearchQuery(target.value);
  }

  setSearchQuery(value: string): void {
    const trimmed = value.trim();
    this.updateQueryParams({ q: trimmed ? value : null }, true);
  }

  selectType(type: ContentType | 'all'): void {
    this.updateQueryParams({ type: type === 'all' ? null : type });
  }

  onYearChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectYear(value === 'all' ? 'all' : Number(value));
  }

  selectYear(year: number | 'all'): void {
    this.updateQueryParams({ year: year === 'all' ? null : year });
  }

  toggleTag(tag: string): void {
    const nextTag = this.selectedTag() === tag ? null : tag;
    this.updateQueryParams({ tag: nextTag });
  }

  clearFilters(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
    });
  }

  private updateQueryParams(
    queryParams: Record<string, string | number | null>,
    replaceUrl = false
  ): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl,
    });
  }

  getTypeFilterClass(type: ContentType | 'all'): string {
    const base =
      'inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer';
    if (this.selectedType() === type) {
      return `${base} bg-blue-600 text-white shadow-sm`;
    }
    return `${base} bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400`;
  }

  getTypeBadgeClass(type: ContentType): string {
    const base =
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium';
    switch (type) {
      case 'talk':
        return `${base} bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200`;
      case 'video':
        return `${base} bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200`;
      case 'podcast':
        return `${base} bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200`;
      case 'stream':
        return `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200`;
      case 'workshop':
        return `${base} bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200`;
    }
  }

  getActionLabel(type: ContentType): string {
    switch (type) {
      case 'video':
        return 'Watch video';
      case 'podcast':
        return 'Listen';
      case 'workshop':
        return 'View workshop';
      case 'stream':
        return 'Watch stream';
      default:
        return 'Watch talk';
    }
  }
}
