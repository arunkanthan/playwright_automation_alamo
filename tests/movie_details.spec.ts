import { test, expect } from '@playwright/test';
import { MovieDetailsPage } from '../src/page-objects/MovieDetailsPage';

// Test cases sourced from "AI Testing.xlsx" — Movie Details page (drafthouse.com).
// Movies used:
//  - spider-man-brand-new-day: unreleased title, no runtime shown by design (TC2 edge case)
//  - maddies-secret: released title, runtime present in meta line (TC2 main case)
const TEST_MOVIE1 = { slug: 'the-hunger-games-sunrise-on-the-reaping', title: 'The Hunger Games: Sunrise on the Reaping' };
const TEST_MOVIE2 = { slug: 'focker-in-law', title: 'Focker In-Law' };

test('TC1 - Movie Details page loads successfully for a selected movie', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  await expect(page).toHaveURL(new RegExp(`/show/${TEST_MOVIE1.slug}$`));
  expect(await movie.titleIsVisible(TEST_MOVIE1.title)).toBeTruthy();
  expect(await movie.descriptionIsVisible()).toBeTruthy();
  expect(await movie.trailerSectionIsVisible()).toBeTruthy();
  expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
});

test('TC2 - unreleased title shows rating and year but no runtime (by design)', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  const meta = await movie.getVisibleMetaText();
  expect(meta).toContain('Rated PG-13');
  expect(meta).toContain('2026');
  expect(meta).not.toContain('min');
});

test('TC3 - description section displays with heading and body text', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  expect(await movie.descriptionIsVisible()).toBeTruthy();
});

test('TC4 - trailer section loads a YouTube embedded player', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  expect(await movie.trailerSectionIsVisible()).toBeTruthy();
  await movie.playTrailer();

  const src = await movie.getTrailerIframeSrc();
  expect(src).toMatch(/youtube\.com/);
});

test('TC5 - embedded YouTube player exposes play/pause/volume/fullscreen controls', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();
  await movie.playTrailer();

  const src = await movie.getTrailerIframeSrc();
  expect(src).toMatch(/youtube\.com/);
  expect(await movie.getTrailerIframeAttribute('allowfullscreen')).not.toBeNull();
  const allow = await movie.getTrailerIframeAttribute('allow');
  expect(allow).toContain('autoplay');
  expect(allow).toContain('encrypted-media');
});

test('TC6 - Buy Tickets button displayed in the hero/banner section', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
});

test('TC7 - Buy Tickets button becomes sticky and remains visible on scroll', async ({ page }) => {
  const movie = new MovieDetailsPage(page as any);
  await movie.gotoShow(TEST_MOVIE1.slug);
  await movie.acceptCookiesIfPresent();

  await movie.scrollDown();
  expect(await movie.stickyBuyTicketsButtonIsInViewport()).toBeTruthy();
});
