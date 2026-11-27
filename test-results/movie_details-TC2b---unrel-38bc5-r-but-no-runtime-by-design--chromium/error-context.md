# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: movie_details.spec.ts >> TC2b - unreleased title shows rating and year but no runtime (by design)
- Location: tests/movie_details.spec.ts:35:5

# Error details

```
Error: expect(received).not.toContain(expected) // indexOf

Expected substring: not "min"
Received string:        "Rated PG-13 • 145 min • 2026"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main [ref=e5]:
    - generic [ref=e7]:
      - generic:
        - banner [ref=e9]:
          - generic [ref=e10]:
            - generic:
              - generic [ref=e11]:
                - link "Alamo Drafthouse Cinema - Home" [ref=e13] [cursor=pointer]:
                  - /url: /
                  - img "Alamo Drafthouse Cinema - Home" [ref=e14]
                - navigation "Primary" [ref=e15]:
                  - list [ref=e16]:
                    - generic:
                      - listitem [ref=e17]:
                        - button "Choose your Alamo location, currently Austin" [ref=e19] [cursor=pointer]:
                          - generic: AUSTIN
                          - img:
                            - generic:
                              - img
                      - listitem [ref=e20]:
                        - button "MOVIES" [ref=e22] [cursor=pointer]:
                          - generic: MOVIES
                          - img:
                            - generic:
                              - img
                      - listitem [ref=e23]:
                        - link "MENUS" [ref=e25] [cursor=pointer]:
                          - /url: /food-and-drink
                          - generic [ref=e26]:
                            - generic:
                              - generic: MENUS
                      - listitem [ref=e27]:
                        - link "SEASON PASS" [ref=e29] [cursor=pointer]:
                          - /url: /victory/seasonpass
                          - generic [ref=e30]:
                            - generic:
                              - generic: SEASON PASS
                      - listitem [ref=e31]:
                        - link "GIFT CARDS" [ref=e33] [cursor=pointer]:
                          - /url: /gift-cards
                          - generic [ref=e34]:
                            - generic:
                              - generic: GIFT CARDS
                      - listitem [ref=e35]:
                        - button "More about Alamo Drafthouse" [ref=e37] [cursor=pointer]:
                          - generic: MORE
                          - img:
                            - generic:
                              - img
              - list [ref=e39]:
                - generic:
                  - listitem [ref=e40]:
                    - button "Sign In" [ref=e42] [cursor=pointer]:
                      - generic [ref=e43]:
                        - generic: Sign In
                  - listitem [ref=e44]:
                    - generic "Search" [ref=e45]:
                      - button "Search" [ref=e46] [cursor=pointer]:
                        - generic [ref=e47]:
                          - generic:
                            - img:
                              - generic:
                                - img
        - generic [ref=e48]:
          - generic [ref=e56]:
            - 'heading "Spider-Man: Brand New Day" [level=1] [ref=e57]'
            - button "Buy Tickets" [ref=e59] [cursor=pointer]:
              - generic [ref=e60]:
                - generic: Buy Tickets
          - generic [ref=e63]:
            - generic [ref=e64]:
              - generic: Rated PG-13 • 145 min • 2026
            - generic [ref=e65]:
              - heading "The world moved on. The Spidey sense didn't." [level=2] [ref=e66]
              - generic [ref=e67]:
                - paragraph [ref=e68]: It's a BRAND NEW DAY for Peter Parker. Fighting crime full-time as Spider-Man in a world that doesn’t remember him – and the pressure of seeing his old friends move on without him – sparks a change in Peter he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves – a powerful villain no one can even see.
                - paragraph [ref=e69]: "It’s always a big day when your friendly neighborhood Spider-Man swings into Alamo Drafthouse – and we’re going all in for this one:"
                - list [ref=e70]:
                  - listitem [ref=e71]: "An exclusive SPIDER-MAN: BRAND NEW..."
              - 'button "Read More about Spider-Man: Brand New Day" [ref=e74] [cursor=pointer]':
                - generic [ref=e75]:
                  - generic:
                    - text: Read More
                    - generic [ref=e76]: "about Spider-Man: Brand New Day"
          - 'button "Play Spider-Man: Brand New Day Official Trailer" [ref=e81] [cursor=pointer]':
            - paragraph [ref=e83]: Official Trailer
          - generic [ref=e85]:
            - heading "Special Events" [level=2] [ref=e88]
            - generic [ref=e90]:
              - 'link "SPIDER-MAN: BRAND NEW DAY" [ref=e92] [cursor=pointer]':
                - /url: /austin/event/hdr-by-barco-spider-man-brand-new-day
                - 'img "SPIDER-MAN: BRAND NEW DAY" [ref=e93]'
              - generic [ref=e94]:
                - 'heading "Spider-Man: Brand New Day HDR by Barco" [level=3] [ref=e95]'
                - paragraph [ref=e96]: Spidey amazes in HDR
                - 'link "Learn More about Spider-Man: Brand New Day HDR by Barco" [ref=e98] [cursor=pointer]':
                  - /url: /austin/event/hdr-by-barco-spider-man-brand-new-day
                  - generic [ref=e99]:
                    - generic:
                      - text: Learn More
                      - generic [ref=e100]: "about Spider-Man: Brand New Day HDR by Barco"
          - generic [ref=e101]:
            - complementary "Advertisement" [ref=e102]:
              - link "Season Pass — learn more" [ref=e105] [cursor=pointer]:
                - /url: https://drafthouse.com/victory/seasonpass/register
            - generic [ref=e107]:
              - generic [ref=e108]:
                - heading "SHOWTIMES" [level=2] [ref=e109]
                - generic [ref=e110]:
                  - 'heading "Spider-Man: Brand New Day" [level=1] [ref=e111]'
                  - paragraph [ref=e112]: Rated PG-13 • 145 min • 2026
              - generic [ref=e113]:
                - generic [ref=e114]:
                  - heading "Austin SHOWTIMES" [level=2] [ref=e115]
                  - generic [ref=e117]:
                    - list [ref=e119]:
                      - listitem [ref=e120]:
                        - button "All" [pressed] [ref=e122] [cursor=pointer]
                      - listitem [ref=e123]:
                        - button "All Ages" [ref=e125] [cursor=pointer]
                      - listitem [ref=e126]:
                        - button "Baby Day Show" [ref=e128] [cursor=pointer]
                      - listitem [ref=e129]:
                        - button "Dolby Atmos" [ref=e131] [cursor=pointer]
                      - listitem [ref=e132]:
                        - button "HDR by Barco" [ref=e134] [cursor=pointer]
                    - generic [ref=e136]:
                      - list [ref=e137]:
                        - listitem [ref=e138]:
                          - button "Today 7/14" [pressed] [ref=e140] [cursor=pointer]:
                            - generic [ref=e141]:
                              - generic [ref=e142]: Today
                              - generic [ref=e143]: 7/14
                        - listitem [ref=e144]:
                          - button "Thursday 7/30" [ref=e146] [cursor=pointer]:
                            - generic [ref=e147]:
                              - generic [ref=e148]: Thursday
                              - generic [ref=e149]: 7/30
                        - listitem [ref=e150]:
                          - button "Friday 7/31" [ref=e152] [cursor=pointer]:
                            - generic [ref=e153]:
                              - generic [ref=e154]: Friday
                              - generic [ref=e155]: 7/31
                        - listitem [ref=e156]:
                          - button "Saturday 8/1" [ref=e158] [cursor=pointer]:
                            - generic [ref=e159]:
                              - generic [ref=e160]: Saturday
                              - generic [ref=e161]: 8/1
                        - listitem [ref=e162]:
                          - button "Sunday 8/2" [ref=e164] [cursor=pointer]:
                            - generic [ref=e165]:
                              - generic [ref=e166]: Sunday
                              - generic [ref=e167]: 8/2
                        - listitem [ref=e168]:
                          - button "Monday 8/3" [ref=e170] [cursor=pointer]:
                            - generic [ref=e171]:
                              - generic [ref=e172]: Monday
                              - generic [ref=e173]: 8/3
                        - listitem [ref=e174]:
                          - button "Tuesday 8/4" [ref=e176] [cursor=pointer]:
                            - generic [ref=e177]:
                              - generic [ref=e178]: Tuesday
                              - generic [ref=e179]: 8/4
                        - listitem [ref=e180]:
                          - button "Wednesday 8/5" [ref=e182] [cursor=pointer]:
                            - generic [ref=e183]:
                              - generic [ref=e184]: Wednesday
                              - generic [ref=e185]: 8/5
                        - listitem [ref=e186]:
                          - button "Thursday 8/6" [ref=e188] [cursor=pointer]:
                            - generic [ref=e189]:
                              - generic [ref=e190]: Thursday
                              - generic [ref=e191]: 8/6
                        - listitem [ref=e192]:
                          - button "Friday 8/7" [ref=e194] [cursor=pointer]:
                            - generic [ref=e195]:
                              - generic [ref=e196]: Friday
                              - generic [ref=e197]: 8/7
                        - listitem [ref=e198]:
                          - button "Saturday 8/8" [ref=e200] [cursor=pointer]:
                            - generic [ref=e201]:
                              - generic [ref=e202]: Saturday
                              - generic [ref=e203]: 8/8
                        - listitem [ref=e204]:
                          - button "Sunday 8/9" [ref=e206] [cursor=pointer]:
                            - generic [ref=e207]:
                              - generic [ref=e208]: Sunday
                              - generic [ref=e209]: 8/9
                        - listitem [ref=e210]:
                          - button "Monday 8/10" [ref=e212] [cursor=pointer]:
                            - generic [ref=e213]:
                              - generic [ref=e214]: Monday
                              - generic [ref=e215]: 8/10
                      - button "Slide right" [ref=e216] [cursor=pointer]:
                        - img [ref=e217]:
                          - img [ref=e219]
                    - list [ref=e222]:
                      - listitem [ref=e223]:
                        - generic [ref=e224]:
                          - button "Village" [pressed] [ref=e225] [cursor=pointer]
                          - button "Show details for Village" [ref=e227] [cursor=pointer]:
                            - img [ref=e228]:
                              - img [ref=e230]
                      - listitem [ref=e234]:
                        - button "South Lamar" [ref=e236] [cursor=pointer]
                      - listitem [ref=e237]:
                        - button "Slaughter Lane" [ref=e239] [cursor=pointer]
                      - listitem [ref=e240]:
                        - button "Lakeline" [ref=e242] [cursor=pointer]
                      - listitem [ref=e243]:
                        - button "Mueller" [ref=e245] [cursor=pointer]
                    - generic [ref=e248]: No showtimes available
                - generic [ref=e249]:
                  - heading "SELECT SEATS" [level=2] [ref=e250]:
                    - generic [ref=e251]: SELECT SEATS
                  - generic [ref=e252]:
                    - img "Heads Up" [ref=e254]
                    - generic [ref=e255]:
                      - text: Next available showtime at
                      - generic [ref=e256]: Village
                    - button "Thu 7/30" [ref=e258] [cursor=pointer]:
                      - generic [ref=e259]:
                        - generic: Thu 7/30
        - generic [ref=e260]:
          - generic [ref=e261]:
            - generic [ref=e262]:
              - heading "Alamo Drafthouse" [level=2] [ref=e263]
              - list [ref=e264]:
                - listitem [ref=e265] [cursor=pointer]:
                  - link "About" [ref=e266]:
                    - /url: /austin/about
                    - generic [ref=e269]:
                      - generic: About
                - listitem [ref=e270] [cursor=pointer]:
                  - link "Food & Drink" [ref=e271]:
                    - /url: /austin/food-and-drink
                    - generic [ref=e274]:
                      - generic: Food & Drink
                - listitem [ref=e275] [cursor=pointer]:
                  - link "Alamo Drafthouse Premium Presentation" [ref=e276]:
                    - /url: /austin/premium-presentation
                    - generic [ref=e279]:
                      - generic: Alamo Drafthouse Premium Presentation
                - listitem [ref=e280] [cursor=pointer]:
                  - link "News" [ref=e281]:
                    - /url: /austin/news
                    - generic [ref=e284]:
                      - generic: News
                - listitem [ref=e285] [cursor=pointer]:
                  - link "Join Our Team" [ref=e286]:
                    - /url: https://careers.drafthouse.com
                    - generic [ref=e289]:
                      - generic: Join Our Team
                - listitem [ref=e290] [cursor=pointer]:
                  - link "Victory Rewards Program" [ref=e291]:
                    - /url: /victory
                    - generic [ref=e294]:
                      - generic: Victory Rewards Program
                - listitem [ref=e295] [cursor=pointer]:
                  - link "Private Events" [ref=e296]:
                    - /url: https://drafthouse.com/private-events
                    - generic [ref=e299]:
                      - generic: Private Events
              - heading "Buy Stuff" [level=2] [ref=e300]
              - list [ref=e301]:
                - listitem [ref=e302] [cursor=pointer]:
                  - link "Gift Cards" [ref=e303]:
                    - /url: /austin/gift-cards
                    - generic [ref=e306]: Gift Cards
                - listitem "Shop AlamoMart - opens in a new window" [ref=e307] [cursor=pointer]:
                  - link "Shop AlamoMart - opens in a new window" [ref=e308]:
                    - /url: https://giftshop.drafthouse.com
                    - generic [ref=e311]: Shop AlamoMart
            - generic [ref=e312]:
              - heading "Austin Theaters" [level=2] [ref=e313]
              - list [ref=e314]:
                - listitem [ref=e315] [cursor=pointer]:
                  - link "Lakeline" [ref=e316]:
                    - /url: /theater/lakeline
                    - generic [ref=e319]: Lakeline
                - listitem [ref=e320] [cursor=pointer]:
                  - link "Mueller" [ref=e321]:
                    - /url: /theater/mueller
                    - generic [ref=e324]: Mueller
                - listitem [ref=e325] [cursor=pointer]:
                  - link "Slaughter Lane" [ref=e326]:
                    - /url: /theater/slaughter-lane
                    - generic [ref=e329]: Slaughter Lane
                - listitem [ref=e330] [cursor=pointer]:
                  - link "South Lamar" [ref=e331]:
                    - /url: /theater/south-lamar
                    - generic [ref=e334]: South Lamar
                - listitem [ref=e335] [cursor=pointer]:
                  - link "Village" [ref=e336]:
                    - /url: /theater/village
                    - generic [ref=e339]: Village
              - heading "Austin Theater Bars" [level=2] [ref=e340]
              - list [ref=e341]:
                - listitem [ref=e342] [cursor=pointer]:
                  - link "400 Rabbits - Slaughter Lane" [ref=e343]:
                    - /url: /austin/theater-bar/slaughter-lane
                    - generic [ref=e346]: 400 Rabbits - Slaughter Lane
                - listitem [ref=e347] [cursor=pointer]:
                  - link "Barrel O' Fun - Mueller" [ref=e348]:
                    - /url: /austin/theater-bar/mueller
                    - generic [ref=e351]: Barrel O' Fun - Mueller
                - listitem [ref=e352] [cursor=pointer]:
                  - link "Glass Half Full Taproom - Lakeline" [ref=e353]:
                    - /url: /austin/theater-bar/lakeline
                    - generic [ref=e356]: Glass Half Full Taproom - Lakeline
                - listitem [ref=e357] [cursor=pointer]:
                  - link "The Highball - South Lamar" [ref=e358]:
                    - /url: /austin/theater-bar/south-lamar
                    - generic [ref=e361]: The Highball - South Lamar
                - listitem [ref=e362] [cursor=pointer]:
                  - link "The Lounge - Village" [ref=e363]:
                    - /url: /austin/theater-bar/village
                    - generic [ref=e366]: The Lounge - Village
            - generic [ref=e367]:
              - generic [ref=e368]:
                - heading "Coming Soon" [level=2] [ref=e369]
                - list [ref=e370]:
                  - listitem [ref=e371] [cursor=pointer]:
                    - link "Teenage Sex and Death at Camp Miasma" [ref=e372]:
                      - /url: /show/teenage-sex-and-death-at-camp-miasma
                      - generic [ref=e375]: Teenage Sex and Death at Camp Miasma
                  - listitem [ref=e376] [cursor=pointer]:
                    - link "Tony" [ref=e377]:
                      - /url: /show/tony
                      - generic [ref=e380]: Tony
                  - listitem [ref=e381] [cursor=pointer]:
                    - link "Sheep in the Box" [ref=e382]:
                      - /url: /show/sheep-in-the-box
                      - generic [ref=e385]: Sheep in the Box
                  - listitem [ref=e386] [cursor=pointer]:
                    - link "One Night Only" [ref=e387]:
                      - /url: /show/one-night-only
                      - generic [ref=e390]: One Night Only
                  - listitem [ref=e391] [cursor=pointer]:
                    - 'link "American Pachuco: The Legend of Luis Valdez" [ref=e392]':
                      - /url: /show/american-pachuco-the-legend-of-luis-valdez
                      - generic [ref=e395]: "American Pachuco: The Legend of Luis Valdez"
                  - listitem [ref=e396] [cursor=pointer]:
                    - 'link "Brunello: The Gracious Visionary" [ref=e397]':
                      - /url: /show/brunello-the-gracious-visionary
                      - generic [ref=e400]: "Brunello: The Gracious Visionary"
                  - listitem [ref=e401] [cursor=pointer]:
                    - link "Motor City" [ref=e402]:
                      - /url: /show/motor-city
                      - generic [ref=e405]: Motor City
                  - listitem [ref=e406] [cursor=pointer]:
                    - link "I Want Your Sex" [ref=e407]:
                      - /url: /show/i-want-your-sex
                      - generic [ref=e410]: I Want Your Sex
              - heading "More Movies" [level=2] [ref=e411]
              - list [ref=e412]:
                - listitem [ref=e413] [cursor=pointer]:
                  - link "Now Playing" [ref=e414]:
                    - /url: /austin#now-playing
                    - generic [ref=e417]: Now Playing
                - listitem [ref=e418] [cursor=pointer]:
                  - link "Monthly Calendar" [ref=e419]:
                    - /url: /austin?showCalendar=true#now-playing
                    - generic [ref=e422]: Monthly Calendar
                - listitem [ref=e423] [cursor=pointer]:
                  - link "Only At The Alamo" [ref=e424]:
                    - /url: /austin/only-at-the-alamo
                    - generic [ref=e427]: Only At The Alamo
            - generic [ref=e428]:
              - heading "Contact Us" [level=2] [ref=e429]
              - list [ref=e430]:
                - listitem [ref=e431] [cursor=pointer]:
                  - link "Contact Form" [ref=e432]:
                    - /url: ./theaters
                    - generic [ref=e435]: Contact Form
                - listitem "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e436] [cursor=pointer]:
                  - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e437]:
                    - /url: ""
                    - generic [ref=e440]: Facebook
                - listitem "Alamo Drafthouse TikTok official account - opens in a new window" [ref=e441] [cursor=pointer]:
                  - link "Alamo Drafthouse TikTok official account - opens in a new window" [ref=e442]:
                    - /url: https://www.tiktok.com/@alamodrafthouse
                    - generic [ref=e445]: TikTok
                - listitem "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e446] [cursor=pointer]:
                  - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e447]:
                    - /url: https://twitter.com/
                    - generic [ref=e450]: X
              - generic [ref=e451]:
                - link "Get The App" [ref=e452] [cursor=pointer]:
                  - /url: /mobileapp
                - paragraph [ref=e453]
          - generic [ref=e457]:
            - generic:
              - generic [ref=e458]:
                - generic:
                  - img "Sony Pictures" [ref=e459]
                  - img "Alamo Drafthouse" [ref=e460]
                  - generic [ref=e461]: © Alamo Intermediate II Holdings, LLC
              - generic [ref=e462]:
                - generic:
                  - list [ref=e463]:
                    - listitem [ref=e464] [cursor=pointer]:
                      - link "Terms & Conditions" [ref=e465]:
                        - /url: /terms-and-conditions
                        - generic [ref=e468]: Terms & Conditions
                    - listitem [ref=e469] [cursor=pointer]:
                      - link "Privacy Policy" [ref=e470]:
                        - /url: https://www.sonypictures.com/corp/privacy.html
                        - generic [ref=e473]: Privacy Policy
                    - listitem "Your Privacy Choices - opens in a new window" [ref=e474] [cursor=pointer]:
                      - link "Your Privacy Choices - opens in a new window" [ref=e475]:
                        - /url: https://privacyportal.onetrust.com/webform/d19e506f-1a64-463d-94e4-914dd635817d/b9eb997c-9ede-451b-8fd4-29891782a928
                        - generic [ref=e478]:
                          - text: Your Privacy Choices
                          - img [ref=e479]
                    - listitem "Cookie Consent Tool" [ref=e480] [cursor=pointer]:
                      - button "Cookie Consent Tool" [ref=e481]:
                        - generic [ref=e484]: Cookie Consent Tool
                  - list [ref=e485]:
                    - listitem "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e486] [cursor=pointer]:
                      - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e487]:
                        - /url: ""
                        - img [ref=e492]
                    - listitem "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e494] [cursor=pointer]:
                      - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e495]:
                        - /url: https://twitter.com/
                        - img [ref=e500]
                    - listitem "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e502] [cursor=pointer]:
                      - link "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e503]:
                        - /url: https://www.instagram.com/
                        - img [ref=e508]
                    - listitem "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e510] [cursor=pointer]:
                      - link "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e511]:
                        - /url: https://www.youtube.com/user/AlamoDrafthouse
                        - img [ref=e516]
  - region "Cookie banner" [ref=e518]:
    - dialog "Privacy" [ref=e519]:
      - generic [ref=e521]:
        - generic [ref=e524]:
          - text: Our site uses cookies and other technologies ("cookies") to improve its operation, make it more personal for you, and provide you with advertising based on your browsing activities and interests on this site and on other sites. To learn more see our
          - link "Privacy And Cookies Policy" [ref=e525] [cursor=pointer]:
            - /url: https://www.sonypictures.com/corp/privacy.html
          - text: . To make choices regarding specific cookies including withdrawing consent after consent is given, access our
          - link "Cookie Consent Tool" [ref=e526] [cursor=pointer]:
            - /url: "#"
          - text: (available on every page). You do not need to have cookies enabled to use our sites and apps, but turning them off may affect your experience on our sites and apps. By clicking 'Accept', you agree cookies can be used for these purposes and for the sharing of your data with
          - link "Sony Pictures" [ref=e527] [cursor=pointer]:
            - /url: https://intl.sonypictures.com/sony-entities
          - text: and
          - link "Sony group companies" [ref=e528] [cursor=pointer]:
            - /url: https://www.sony.com/en/SonyInfo/CorporateInfo/Subsidiaries/
          - text: .
        - generic [ref=e530]:
          - button "Reject all non-essential cookies" [ref=e531] [cursor=pointer]
          - button "Accept all cookies" [active] [ref=e532] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { MovieDetailsPage } from '../src/page-objects/MovieDetailsPage';
  3  | 
  4  | // Test cases sourced from "AI Testing.xlsx" — Movie Details page (drafthouse.com).
  5  | // Movies used:
  6  | //  - spider-man-brand-new-day: unreleased title, no runtime shown by design (TC2 edge case)
  7  | //  - maddies-secret: released title, runtime present in meta line (TC2 main case)
  8  | const SPIDER_MAN = { slug: 'spider-man-brand-new-day', title: 'Spider-Man: Brand New Day' };
  9  | const MADDIES_SECRET = { slug: 'maddies-secret', title: "Maddie's Secret" };
  10 | 
  11 | test('TC1 - Movie Details page loads successfully for a selected movie', async ({ page }) => {
  12 |   const movie = new MovieDetailsPage(page as any);
  13 |   await movie.gotoShow(SPIDER_MAN.slug);
  14 |   await movie.acceptCookiesIfPresent();
  15 | 
  16 |   await expect(page).toHaveURL(new RegExp(`/show/${SPIDER_MAN.slug}$`));
  17 |   expect(await movie.titleIsVisible(SPIDER_MAN.title)).toBeTruthy();
  18 |   expect(await movie.descriptionIsVisible()).toBeTruthy();
  19 |   expect(await movie.trailerSectionIsVisible()).toBeTruthy();
  20 |   expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
  21 | });
  22 | 
  23 | test('TC2 - title, rating, runtime, release year display correctly (with runtime)', async ({ page }) => {
  24 |   const movie = new MovieDetailsPage(page as any);
  25 |   await movie.gotoShow(MADDIES_SECRET.slug);
  26 |   await movie.acceptCookiesIfPresent();
  27 | 
  28 |   expect(await movie.titleIsVisible(MADDIES_SECRET.title)).toBeTruthy();
  29 |   const meta = await movie.getVisibleMetaText();
  30 |   expect(meta).toContain('Rated NR');
  31 |   expect(meta).toContain('100 min');
  32 |   expect(meta).toContain('2026');
  33 | });
  34 | 
  35 | test('TC2b - unreleased title shows rating and year but no runtime (by design)', async ({ page }) => {
  36 |   const movie = new MovieDetailsPage(page as any);
  37 |   await movie.gotoShow(SPIDER_MAN.slug);
  38 |   await movie.acceptCookiesIfPresent();
  39 | 
  40 |   const meta = await movie.getVisibleMetaText();
  41 |   expect(meta).toContain('Rated PG-13');
  42 |   expect(meta).toContain('2026');
> 43 |   expect(meta).not.toContain('min');
     |                    ^ Error: expect(received).not.toContain(expected) // indexOf
  44 | });
  45 | 
  46 | test('TC3 - description section displays with heading and body text', async ({ page }) => {
  47 |   const movie = new MovieDetailsPage(page as any);
  48 |   await movie.gotoShow(SPIDER_MAN.slug);
  49 |   await movie.acceptCookiesIfPresent();
  50 | 
  51 |   expect(await movie.descriptionIsVisible()).toBeTruthy();
  52 | });
  53 | 
  54 | test('TC4 - trailer section loads a YouTube embedded player', async ({ page }) => {
  55 |   const movie = new MovieDetailsPage(page as any);
  56 |   await movie.gotoShow(SPIDER_MAN.slug);
  57 |   await movie.acceptCookiesIfPresent();
  58 | 
  59 |   expect(await movie.trailerSectionIsVisible()).toBeTruthy();
  60 |   await movie.playTrailer();
  61 | 
  62 |   const src = await movie.getTrailerIframeSrc();
  63 |   expect(src).toMatch(/youtube\.com/);
  64 | });
  65 | 
  66 | test('TC5 - embedded YouTube player exposes play/pause/volume/fullscreen controls', async ({ page }) => {
  67 |   const movie = new MovieDetailsPage(page as any);
  68 |   await movie.gotoShow(SPIDER_MAN.slug);
  69 |   await movie.acceptCookiesIfPresent();
  70 |   await movie.playTrailer();
  71 | 
  72 |   const src = await movie.getTrailerIframeSrc();
  73 |   expect(src).toMatch(/youtube\.com/);
  74 |   expect(await movie.getTrailerIframeAttribute('allowfullscreen')).not.toBeNull();
  75 |   const allow = await movie.getTrailerIframeAttribute('allow');
  76 |   expect(allow).toContain('autoplay');
  77 |   expect(allow).toContain('encrypted-media');
  78 | });
  79 | 
  80 | test('TC6 - Buy Tickets button displayed in the hero/banner section', async ({ page }) => {
  81 |   const movie = new MovieDetailsPage(page as any);
  82 |   await movie.gotoShow(SPIDER_MAN.slug);
  83 |   await movie.acceptCookiesIfPresent();
  84 | 
  85 |   expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
  86 | });
  87 | 
  88 | test('TC7 - Buy Tickets button becomes sticky and remains visible on scroll', async ({ page }) => {
  89 |   const movie = new MovieDetailsPage(page as any);
  90 |   await movie.gotoShow(SPIDER_MAN.slug);
  91 |   await movie.acceptCookiesIfPresent();
  92 | 
  93 |   await movie.scrollDown();
  94 |   expect(await movie.stickyBuyTicketsButtonIsInViewport()).toBeTruthy();
  95 | });
  96 | 
```