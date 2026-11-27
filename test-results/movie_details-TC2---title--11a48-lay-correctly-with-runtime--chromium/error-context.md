# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: movie_details.spec.ts >> TC2 - title, rating, runtime, release year display correctly (with runtime)
- Location: tests/movie_details.spec.ts:23:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Rated NR"
Received string:    "Rated PG-13 • Duration: 105 minutes105 min • Release year: 20262026"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - link "Skip to main content" [ref=e2] [cursor=pointer]:
      - /url: "#mainContent"
    - link "Accessibility Statement" [ref=e3] [cursor=pointer]:
      - /url: /accessibility
  - generic [ref=e4]:
    - region "Cinerama Dome announcement" [ref=e5]:
      - generic [ref=e6]:
        - link "THE Cinerama DOME RETURNS IN 2028" [ref=e7] [cursor=pointer]:
          - /url: /cineramadome
          - generic [ref=e8]: THE
          - img "Cinerama" [ref=e9]
          - generic [ref=e10]: DOME
          - generic [ref=e11]: RETURNS IN 2028
        - button "Close Cinerama Dome announcement" [ref=e12] [cursor=pointer]:
          - img:
            - generic:
              - img
    - generic [ref=e16]:
      - generic:
        - banner [ref=e18]:
          - generic [ref=e19]:
            - generic:
              - generic [ref=e20]:
                - link "Alamo Drafthouse Cinema - Home" [ref=e22] [cursor=pointer]:
                  - /url: /
                  - img "Alamo Drafthouse Cinema - Home" [ref=e23]
                - navigation "Primary" [ref=e24]:
                  - list [ref=e25]:
                    - generic:
                      - listitem [ref=e26]:
                        - button "Choose your Alamo location, currently Austin" [ref=e28] [cursor=pointer]:
                          - generic: AUSTIN
                          - img:
                            - generic:
                              - img
                      - listitem [ref=e29]:
                        - button "MOVIES" [ref=e31] [cursor=pointer]:
                          - generic: MOVIES
                          - img:
                            - generic:
                              - img
                      - listitem [ref=e32]:
                        - link "MENUS" [ref=e34] [cursor=pointer]:
                          - /url: /food-and-drink
                          - generic [ref=e35]:
                            - generic:
                              - generic: MENUS
                      - listitem [ref=e36]:
                        - link "SEASON PASS" [ref=e38] [cursor=pointer]:
                          - /url: /victory/seasonpass
                          - generic [ref=e39]:
                            - generic:
                              - generic: SEASON PASS
                      - listitem [ref=e40]:
                        - link "GIFT CARDS" [ref=e42] [cursor=pointer]:
                          - /url: /gift-cards
                          - generic [ref=e43]:
                            - generic:
                              - generic: GIFT CARDS
                      - listitem [ref=e44]:
                        - button "More about Alamo Drafthouse" [ref=e46] [cursor=pointer]:
                          - generic: MORE
                          - img:
                            - generic:
                              - img
              - list [ref=e48]:
                - generic:
                  - listitem [ref=e49]:
                    - button "Sign In" [ref=e51] [cursor=pointer]:
                      - generic [ref=e52]:
                        - generic: Sign In
                  - listitem [ref=e53]:
                    - button "Search" [ref=e55] [cursor=pointer]:
                      - generic [ref=e56]:
                        - generic:
                          - img:
                            - generic:
                              - img
                        - generic [ref=e57]: Search
        - main [ref=e58]:
          - generic [ref=e66]:
            - heading "Focker In-Law" [level=1] [ref=e67]
            - button "Buy Tickets" [ref=e69] [cursor=pointer]:
              - generic [ref=e70]:
                - generic: Buy Tickets
          - generic [ref=e73]:
            - list "Show information" [ref=e74]:
              - listitem [ref=e75]: Rated PG-13
              - listitem [ref=e76]:
                - text: •
                - generic [ref=e77]: "Duration: 105 minutes"
                - generic [ref=e78]: 105 min
              - listitem [ref=e79]:
                - text: •
                - generic [ref=e80]: "Release year: 2026"
                - text: "2026"
            - generic [ref=e81]:
              - heading "Ariana Grande is about to become a Focker" [level=2] [ref=e82]
              - generic [ref=e83]:
                - paragraph [ref=e84]: "The MEET THE PARENTS series gave us one of comedy's all-time great exchanges: \"I've got nipples, Greg. Can you milk me?\" Now Ben Stiller and Robert De Niro are back, with Skyler Gisondo (having quite a year on the big screen) playing Stiller's son, Henry, who's ready to pop the question to his girlfriend Olivia (Ariana Grande), a former FBI hostage negotiator. The lie detector is back, Jack Byrnes is looking pretty jacked, and the concept “baby birding” is introduced."
                - paragraph [ref=e85]: "Fun fact: the original MEET THE PARENTS was based on a 1992 short film produced by comedian Emo Phillips. Drop that..."
              - button "Read More about Focker In-Law" [ref=e88] [cursor=pointer]:
                - generic [ref=e89]:
                  - generic:
                    - text: Read More
                    - generic [ref=e90]: about Focker In-Law
          - generic [ref=e94]:
            - generic [ref=e95]:
              - img "2D Digital" [ref=e96]
              - generic [ref=e98]: Digital format projected using a digital projector.
              - button "See Showtimes for 2D Digital" [ref=e101] [cursor=pointer]:
                - generic [ref=e102]:
                  - generic:
                    - text: See Showtimes
                    - generic [ref=e103]: for 2D Digital
            - generic [ref=e104]:
              - img "HDR by Barco" [ref=e105]
              - generic [ref=e107]: Next-level technology that artfully directs light & unlocks a film's potential.
              - button "See Showtimes for HDR by Barco" [ref=e110] [cursor=pointer]:
                - generic [ref=e111]:
                  - generic:
                    - text: See Showtimes
                    - generic [ref=e112]: for HDR by Barco
            - generic [ref=e113]:
              - img "Open Caption" [ref=e114]
              - generic [ref=e116]: Captioning will be displayed on the screen for the duration of the show.
              - button "See Showtimes for Open Caption" [ref=e119] [cursor=pointer]:
                - generic [ref=e120]:
                  - generic:
                    - text: See Showtimes
                    - generic [ref=e121]: for Open Caption
          - button "Play Focker In-Law Official Trailer" [ref=e126] [cursor=pointer]:
            - paragraph [ref=e128]: Official Trailer
          - generic [ref=e130]:
            - heading "Special Events" [level=2] [ref=e133]
            - generic [ref=e135]:
              - link [ref=e137] [cursor=pointer]:
                - /url: /austin/event/movie-party-focker-in-law
                - img [ref=e138]
              - generic [ref=e139]:
                - heading "Focker In-Law Movie Party" [level=3] [ref=e140]
                - paragraph [ref=e141]: Featuring a Focker Feud contest before the show
                - link "Learn More about Focker In-Law Movie Party" [ref=e143] [cursor=pointer]:
                  - /url: /austin/event/movie-party-focker-in-law
                  - generic [ref=e144]:
                    - generic:
                      - text: Learn More
                      - generic [ref=e145]: about Focker In-Law Movie Party
          - generic [ref=e146]:
            - complementary "Advertisement" [ref=e147]:
              - link "Season Pass — learn more" [ref=e150] [cursor=pointer]:
                - /url: https://drafthouse.com/victory/seasonpass/register
            - generic [ref=e152]:
              - generic [ref=e153]:
                - heading "SHOWTIMES" [level=2] [ref=e154]
                - generic [ref=e155]:
                  - generic [ref=e156]: Focker In-Law
                  - list "Show information" [ref=e157]:
                    - listitem [ref=e158]: Rated PG-13
                    - listitem [ref=e159]:
                      - text: •
                      - generic [ref=e160]: "Duration: 105 minutes"
                      - generic [ref=e161]: 105 min
                    - listitem [ref=e162]:
                      - text: •
                      - generic [ref=e163]: "Release year: 2026"
                      - text: "2026"
              - generic [ref=e164]:
                - generic [ref=e165]:
                  - heading "Austin SHOWTIMES" [level=3] [ref=e166]
                  - generic [ref=e167]:
                    - list "Showtime filters" [ref=e168]:
                      - listitem [ref=e169]:
                        - generic [ref=e170]:
                          - list "Filter by category" [ref=e171]:
                            - listitem [ref=e172]:
                              - button "All" [pressed] [ref=e174] [cursor=pointer]
                            - listitem [ref=e175]:
                              - button "2D Digital" [ref=e177] [cursor=pointer]
                            - listitem [ref=e178]:
                              - button "HDR by Barco" [ref=e180] [cursor=pointer]
                            - listitem [ref=e181]:
                              - button "Open Caption" [ref=e183] [cursor=pointer]
                            - listitem [ref=e184]:
                              - button "All Ages" [ref=e186] [cursor=pointer]
                            - listitem [ref=e187]:
                              - button "Baby Day Show" [ref=e189] [cursor=pointer]
                            - listitem [ref=e190]:
                              - button "Dolby Atmos" [ref=e192] [cursor=pointer]
                            - listitem [ref=e193]:
                              - button "Kid Friendly" [ref=e195] [cursor=pointer]
                            - listitem [ref=e196]:
                              - button "Movie Party" [ref=e198] [cursor=pointer]
                          - button "Slide right" [ref=e199] [cursor=pointer]:
                            - img [ref=e200]:
                              - img [ref=e202]
                      - listitem [ref=e204]:
                        - list "Filter by date" [ref=e206]:
                          - listitem [ref=e207]:
                            - button "Today 11/27 , Friday, November 27, 2026" [pressed] [ref=e209] [cursor=pointer]:
                              - generic [ref=e210]:
                                - generic [ref=e211]: Today
                                - generic [ref=e212]: 11/27
                                - generic [ref=e213]: ", Friday, November 27, 2026"
                          - listitem [ref=e214]:
                            - button "Tomorrow 11/28 , Saturday, November 28, 2026" [ref=e216] [cursor=pointer]:
                              - generic [ref=e217]:
                                - generic [ref=e218]: Tomorrow
                                - generic [ref=e219]: 11/28
                                - generic [ref=e220]: ", Saturday, November 28, 2026"
                          - listitem [ref=e221]:
                            - button "Sunday 11/29 , Sunday, November 29, 2026" [ref=e223] [cursor=pointer]:
                              - generic [ref=e224]:
                                - generic [ref=e225]: Sunday
                                - generic [ref=e226]: 11/29
                                - generic [ref=e227]: ", Sunday, November 29, 2026"
                          - listitem [ref=e228]:
                            - button "Monday 11/30 , Monday, November 30, 2026" [ref=e230] [cursor=pointer]:
                              - generic [ref=e231]:
                                - generic [ref=e232]: Monday
                                - generic [ref=e233]: 11/30
                                - generic [ref=e234]: ", Monday, November 30, 2026"
                          - listitem [ref=e235]:
                            - button "Tuesday 12/1 , Tuesday, December 1, 2026" [ref=e237] [cursor=pointer]:
                              - generic [ref=e238]:
                                - generic [ref=e239]: Tuesday
                                - generic [ref=e240]: 12/1
                                - generic [ref=e241]: ", Tuesday, December 1, 2026"
                          - listitem [ref=e242]:
                            - button "Wednesday 12/2 , Wednesday, December 2, 2026" [ref=e244] [cursor=pointer]:
                              - generic [ref=e245]:
                                - generic [ref=e246]: Wednesday
                                - generic [ref=e247]: 12/2
                                - generic [ref=e248]: ", Wednesday, December 2, 2026"
                      - listitem [ref=e249]:
                        - list "Filter by location" [ref=e251]:
                          - listitem [ref=e252]:
                            - generic [ref=e253]:
                              - button "Village" [pressed] [ref=e254] [cursor=pointer]
                              - button "Show details for Village" [ref=e256] [cursor=pointer]:
                                - img [ref=e257]:
                                  - img [ref=e259]
                          - listitem [ref=e263]:
                            - button "South Lamar" [ref=e265] [cursor=pointer]
                          - listitem [ref=e266]:
                            - button "Slaughter Lane" [ref=e268] [cursor=pointer]
                          - listitem [ref=e269]:
                            - button "Lakeline" [ref=e271] [cursor=pointer]
                          - listitem [ref=e272]:
                            - button "Mueller" [ref=e274] [cursor=pointer]
                      - listitem [ref=e275]:
                        - list "Showtimes" [ref=e277]:
                          - listitem [ref=e278]:
                            - button "10:40am" [pressed] [ref=e280] [cursor=pointer]
                          - listitem [ref=e281]:
                            - button "1:35pm" [ref=e283] [cursor=pointer]
                          - listitem [ref=e284]:
                            - button "4:30pm" [ref=e286] [cursor=pointer]
                          - listitem [ref=e287]:
                            - button "7:30pm" [ref=e289] [cursor=pointer]
                          - listitem [ref=e290]:
                            - button "10:25pm" [ref=e292] [cursor=pointer]
                    - status [ref=e293]
                    - generic [ref=e295]:
                      - generic [ref=e296]:
                        - term [ref=e297]: "Age Policy:"
                        - definition [ref=e298]: All minors under the age of 18 must be accompanied by an adult. Children ages 6+ admitted. Children 5 and under (including infants) are ONLY admitted during specifically designated "All Ages" and "Family Friendly" screenings.
                      - generic [ref=e299]:
                        - term [ref=e300]: "Late Policy:"
                        - definition [ref=e301]: In order to ensure the highest quality experience for all guests, you may not enter a movie after it has started. We’d love to see you up to 30 minutes early. Running late? No worries, we will happily exchange your ticket for a different showtime or a raincheck to a future show.
                      - generic [ref=e302]:
                        - term [ref=e303]: "Accessibility:"
                        - definition [ref=e304]:
                          - button "Closed Captioning" [ref=e305] [cursor=pointer]
                - generic [ref=e306]:
                  - heading "SELECT SEATS THEATER 1" [level=2] [ref=e307]:
                    - generic [ref=e308]: SELECT SEATS
                    - generic [ref=e309]: THEATER 1
                  - generic [ref=e310]:
                    - button "Filter by 2D Digital" [ref=e312] [cursor=pointer]: 2D Digital
                    - generic [ref=e313]:
                      - generic [ref=e314]:
                        - paragraph [ref=e316]: THE SCREEN
                        - generic [ref=e318]:
                          - generic [ref=e319]:
                            - button [ref=e320]:
                              - img [ref=e321]
                            - button "Row 1 Seat 17, RECLINER" [ref=e323] [cursor=pointer]:
                              - img [ref=e324]
                            - button "Row 1 Seat 16, RECLINER" [ref=e328] [cursor=pointer]:
                              - img [ref=e329]
                            - button "Row 1 Seat 15, RECLINER" [ref=e333] [cursor=pointer]:
                              - img [ref=e334]
                            - button "Row 1 Seat 14, RECLINER" [ref=e338] [cursor=pointer]:
                              - img [ref=e339]
                            - button "Row 1 Seat 13, RECLINER" [ref=e343] [cursor=pointer]:
                              - img [ref=e344]
                            - button "Row 1 Seat 12, RECLINER" [ref=e348] [cursor=pointer]:
                              - img [ref=e349]
                            - button "Row 1 Seat 11, RECLINER" [ref=e353] [cursor=pointer]:
                              - img [ref=e354]
                            - button "Row 1 Seat 10, sold out" [disabled] [ref=e358]:
                              - img [ref=e359]
                            - button "Row 1 Seat 09, sold out" [disabled] [ref=e364]:
                              - img [ref=e365]
                            - button "Row 1 Seat 08, RECLINER" [ref=e370] [cursor=pointer]:
                              - img [ref=e371]
                            - button "Row 1 Seat 07, RECLINER" [ref=e375] [cursor=pointer]:
                              - img [ref=e376]
                            - button "Row 1 Seat 06, RECLINER" [ref=e380] [cursor=pointer]:
                              - img [ref=e381]
                            - button "Row 1 Seat 05, RECLINER" [ref=e385] [cursor=pointer]:
                              - img [ref=e386]
                            - button "Row 1 Seat 04, RECLINER" [ref=e390] [cursor=pointer]:
                              - img [ref=e391]
                            - button "Row 1 Seat 03, RECLINER" [ref=e395] [cursor=pointer]:
                              - img [ref=e396]
                            - button "Row 1 Seat 02, RECLINER" [ref=e400] [cursor=pointer]:
                              - img [ref=e401]
                            - button "Row 1 Seat 01, RECLINER" [ref=e405] [cursor=pointer]:
                              - img [ref=e406]
                            - button [ref=e410]:
                              - img [ref=e411]
                          - generic [ref=e413]:
                            - button [ref=e414]:
                              - img [ref=e415]
                            - button "Row 2 Seat 17, RECLINER" [ref=e417] [cursor=pointer]:
                              - img [ref=e418]
                            - button "Row 2 Seat 16, RECLINER" [ref=e422] [cursor=pointer]:
                              - img [ref=e423]
                            - button "Row 2 Seat 15, RECLINER" [ref=e427] [cursor=pointer]:
                              - img [ref=e428]
                            - button "Row 2 Seat 14, RECLINER" [ref=e432] [cursor=pointer]:
                              - img [ref=e433]
                            - button "Row 2 Seat 13, RECLINER" [ref=e437] [cursor=pointer]:
                              - img [ref=e438]
                            - button "Row 2 Seat 12, RECLINER" [ref=e442] [cursor=pointer]:
                              - img [ref=e443]
                            - button "Row 2 Seat 11, RECLINER" [ref=e447] [cursor=pointer]:
                              - img [ref=e448]
                            - button "Row 2 Seat 10, RECLINER" [ref=e452] [cursor=pointer]:
                              - img [ref=e453]
                            - button "Row 2 Seat 09, RECLINER" [ref=e457] [cursor=pointer]:
                              - img [ref=e458]
                            - button "Row 2 Seat 08, RECLINER" [ref=e462] [cursor=pointer]:
                              - img [ref=e463]
                            - button "Row 2 Seat 07, RECLINER" [ref=e467] [cursor=pointer]:
                              - img [ref=e468]
                            - button "Row 2 Seat 06, RECLINER" [ref=e472] [cursor=pointer]:
                              - img [ref=e473]
                            - button "Row 2 Seat 05, RECLINER" [ref=e477] [cursor=pointer]:
                              - img [ref=e478]
                            - button "Row 2 Seat 04, RECLINER" [ref=e482] [cursor=pointer]:
                              - img [ref=e483]
                            - button "Row 2 Seat 03, RECLINER" [ref=e487] [cursor=pointer]:
                              - img [ref=e488]
                            - button "Row 2 Seat 02, RECLINER" [ref=e492] [cursor=pointer]:
                              - img [ref=e493]
                            - button "Row 2 Seat 01, unavailable" [disabled] [ref=e497]:
                              - img [ref=e498]
                            - button [ref=e503]:
                              - img [ref=e504]
                          - generic [ref=e506]:
                            - button [ref=e507]:
                              - img [ref=e508]
                            - button "Row 3 Seat 17, RECLINER" [ref=e510] [cursor=pointer]:
                              - img [ref=e511]
                            - button "Row 3 Seat 16, RECLINER" [ref=e515] [cursor=pointer]:
                              - img [ref=e516]
                            - button "Row 3 Seat 15, RECLINER" [ref=e520] [cursor=pointer]:
                              - img [ref=e521]
                            - button "Row 3 Seat 14, RECLINER" [ref=e525] [cursor=pointer]:
                              - img [ref=e526]
                            - button "Row 3 Seat 13, RECLINER" [ref=e530] [cursor=pointer]:
                              - img [ref=e531]
                            - button "Row 3 Seat 12, RECLINER" [ref=e535] [cursor=pointer]:
                              - img [ref=e536]
                            - button "Row 3 Seat 11, RECLINER" [ref=e540] [cursor=pointer]:
                              - img [ref=e541]
                            - button "Row 3 Seat 10, RECLINER" [ref=e545] [cursor=pointer]:
                              - img [ref=e546]
                            - button "Row 3 Seat 09, RECLINER" [ref=e550] [cursor=pointer]:
                              - img [ref=e551]
                            - button "Row 3 Seat 08, RECLINER" [ref=e555] [cursor=pointer]:
                              - img [ref=e556]
                            - button "Row 3 Seat 07, RECLINER" [ref=e560] [cursor=pointer]:
                              - img [ref=e561]
                            - button "Row 3 Seat 06, RECLINER" [ref=e565] [cursor=pointer]:
                              - img [ref=e566]
                            - button "Row 3 Seat 05, RECLINER" [ref=e570] [cursor=pointer]:
                              - img [ref=e571]
                            - button "Row 3 Seat 04, RECLINER" [ref=e575] [cursor=pointer]:
                              - img [ref=e576]
                            - button "Row 3 Seat 03, RECLINER" [ref=e580] [cursor=pointer]:
                              - img [ref=e581]
                            - button "Row 3 Seat 02, RECLINER" [ref=e585] [cursor=pointer]:
                              - img [ref=e586]
                            - button "Row 3 Seat 01, RECLINER" [ref=e590] [cursor=pointer]:
                              - img [ref=e591]
                            - button [ref=e595]:
                              - img [ref=e596]
                          - generic [ref=e598]:
                            - button [ref=e599]:
                              - img [ref=e600]
                            - button "Row 4 Seat 17, RECLINER" [ref=e602] [cursor=pointer]:
                              - img [ref=e603]
                            - button "Row 4 Seat 16, RECLINER" [ref=e607] [cursor=pointer]:
                              - img [ref=e608]
                            - button "Row 4 Seat 15, RECLINER" [ref=e612] [cursor=pointer]:
                              - img [ref=e613]
                            - button "Row 4 Seat 14, RECLINER" [ref=e617] [cursor=pointer]:
                              - img [ref=e618]
                            - button "Row 4 Seat 13, RECLINER" [ref=e622] [cursor=pointer]:
                              - img [ref=e623]
                            - button "Row 4 Seat 12, RECLINER" [ref=e627] [cursor=pointer]:
                              - img [ref=e628]
                            - button "Row 4 Seat 11, RECLINER" [ref=e632] [cursor=pointer]:
                              - img [ref=e633]
                            - button "Row 4 Seat 10, RECLINER" [ref=e637] [cursor=pointer]:
                              - img [ref=e638]
                            - button "Row 4 Seat 09, sold out" [disabled] [ref=e642]:
                              - img [ref=e643]
                            - button "Row 4 Seat 08, sold out" [disabled] [ref=e648]:
                              - img [ref=e649]
                            - button "Row 4 Seat 07, RECLINER" [ref=e654] [cursor=pointer]:
                              - img [ref=e655]
                            - button "Row 4 Seat 06, RECLINER" [ref=e659] [cursor=pointer]:
                              - img [ref=e660]
                            - button "Row 4 Seat 05, RECLINER" [ref=e664] [cursor=pointer]:
                              - img [ref=e665]
                            - button "Row 4 Seat 04, RECLINER" [ref=e669] [cursor=pointer]:
                              - img [ref=e670]
                            - button "Row 4 Seat 03, RECLINER" [ref=e674] [cursor=pointer]:
                              - img [ref=e675]
                            - button "Row 4 Seat 02, RECLINER" [ref=e679] [cursor=pointer]:
                              - img [ref=e680]
                            - button "Row 4 Seat 01, RECLINER" [ref=e684] [cursor=pointer]:
                              - img [ref=e685]
                            - button [ref=e689]:
                              - img [ref=e690]
                          - generic [ref=e692]:
                            - button [ref=e693]:
                              - img [ref=e694]
                            - button "Row 5 Seat 17, RECLINER" [ref=e696] [cursor=pointer]:
                              - img [ref=e697]
                            - button "Row 5 Seat 16, RECLINER" [ref=e701] [cursor=pointer]:
                              - img [ref=e702]
                            - button "Row 5 Seat 15, RECLINER" [ref=e706] [cursor=pointer]:
                              - img [ref=e707]
                            - button "Row 5 Seat 14, RECLINER" [ref=e711] [cursor=pointer]:
                              - img [ref=e712]
                            - button "Row 5 Seat 13, RECLINER" [ref=e716] [cursor=pointer]:
                              - img [ref=e717]
                            - button "Row 5 Seat 12, RECLINER" [ref=e721] [cursor=pointer]:
                              - img [ref=e722]
                            - button "Row 5 Seat 11, RECLINER" [ref=e726] [cursor=pointer]:
                              - img [ref=e727]
                            - button "Row 5 Seat 10, RECLINER" [ref=e731] [cursor=pointer]:
                              - img [ref=e732]
                            - button "Row 5 Seat 09, RECLINER" [ref=e736] [cursor=pointer]:
                              - img [ref=e737]
                            - button "Row 5 Seat 08, RECLINER" [ref=e741] [cursor=pointer]:
                              - img [ref=e742]
                            - button "Row 5 Seat 07, RECLINER" [ref=e746] [cursor=pointer]:
                              - img [ref=e747]
                            - button "Row 5 Seat 06, RECLINER" [ref=e751] [cursor=pointer]:
                              - img [ref=e752]
                            - button "Row 5 Seat 05, RECLINER" [ref=e756] [cursor=pointer]:
                              - img [ref=e757]
                            - button "Row 5 Seat 04, RECLINER" [ref=e761] [cursor=pointer]:
                              - img [ref=e762]
                            - button "Row 5 Seat 03, RECLINER" [ref=e766] [cursor=pointer]:
                              - img [ref=e767]
                            - button "Row 5 Seat 02, sold out" [disabled] [ref=e771]:
                              - img [ref=e772]
                            - button "Row 5 Seat 01, sold out" [disabled] [ref=e777]:
                              - img [ref=e778]
                            - button [ref=e783]:
                              - img [ref=e784]
                          - generic [ref=e786]:
                            - button [ref=e787]:
                              - img [ref=e788]
                            - button [ref=e790]:
                              - img [ref=e791]
                            - button [ref=e793]:
                              - img [ref=e794]
                            - button [ref=e796]:
                              - img [ref=e797]
                            - button [ref=e799]:
                              - img [ref=e800]
                            - button "Row 6 Seat 11, COMPANION" [ref=e802] [cursor=pointer]:
                              - img [ref=e803]
                            - button "Row 6 Seat 10, WHEELCHAIR" [ref=e808] [cursor=pointer]:
                              - img [ref=e809]
                            - button [ref=e814]:
                              - img [ref=e815]
                            - button "Row 6 Seat 09, WHEELCHAIR" [ref=e817] [cursor=pointer]:
                              - img [ref=e818]
                            - button "Row 6 Seat 08, COMPANION" [ref=e823] [cursor=pointer]:
                              - img [ref=e824]
                            - button "Row 6 Seat 07, RECLINER" [ref=e829] [cursor=pointer]:
                              - img [ref=e830]
                            - button "Row 6 Seat 06, RECLINER" [ref=e834] [cursor=pointer]:
                              - img [ref=e835]
                            - button "Row 6 Seat 05, RECLINER" [ref=e839] [cursor=pointer]:
                              - img [ref=e840]
                            - button "Row 6 Seat 04, sold out" [disabled] [ref=e844]:
                              - img [ref=e845]
                            - button "Row 6 Seat 03, sold out" [disabled] [ref=e850]:
                              - img [ref=e851]
                            - button "Row 6 Seat 02, COMPANION" [ref=e856] [cursor=pointer]:
                              - img [ref=e857]
                            - button "Row 6 Seat 01, WHEELCHAIR" [ref=e862] [cursor=pointer]:
                              - img [ref=e863]
                            - button [ref=e868]:
                              - img [ref=e869]
                            - button [ref=e871]:
                              - img [ref=e872]
                      - button "Zoom in" [ref=e875] [cursor=pointer]:
                        - img "Zoom In" [ref=e876]
        - contentinfo [ref=e877]:
          - generic [ref=e878]:
            - generic [ref=e879]:
              - heading "Alamo Drafthouse" [level=2] [ref=e880]
              - list [ref=e881]:
                - listitem [ref=e882] [cursor=pointer]:
                  - link "About" [ref=e883]:
                    - /url: /austin/about
                - listitem [ref=e884] [cursor=pointer]:
                  - link "Food & Drink" [ref=e885]:
                    - /url: /austin/food-and-drink
                - listitem [ref=e886] [cursor=pointer]:
                  - link "Alamo Drafthouse Premium Presentation" [ref=e887]:
                    - /url: /austin/premium-presentation
                - listitem [ref=e888] [cursor=pointer]:
                  - link "Special Offers & Discounts" [ref=e889]:
                    - /url: /austin/offers
                - listitem [ref=e890] [cursor=pointer]:
                  - link "News" [ref=e891]:
                    - /url: /austin/news
                - listitem [ref=e892] [cursor=pointer]:
                  - link "Join Our Team - opens in a new window" [ref=e893]:
                    - /url: https://careers.drafthouse.com
                    - text: Join Our Team
                - listitem [ref=e894] [cursor=pointer]:
                  - link "Victory Rewards Program" [ref=e895]:
                    - /url: /victory
                - listitem [ref=e896] [cursor=pointer]:
                  - link "Private Events" [ref=e897]:
                    - /url: https://drafthouse.com/private-events
                - listitem [ref=e898] [cursor=pointer]:
                  - link "Press" [ref=e899]:
                    - /url: /press
              - heading "Buy Stuff" [level=2] [ref=e900]
              - list [ref=e901]:
                - listitem [ref=e902] [cursor=pointer]:
                  - link "Gift Cards" [ref=e903]:
                    - /url: /austin/gift-cards
                - listitem [ref=e904] [cursor=pointer]:
                  - link "Shop AlamoMart - opens in a new window" [ref=e905]:
                    - /url: https://giftshop.drafthouse.com
                    - text: Shop AlamoMart
            - generic [ref=e906]:
              - heading "Austin Theaters" [level=2] [ref=e907]
              - list [ref=e908]:
                - listitem [ref=e909] [cursor=pointer]:
                  - link "Lakeline" [ref=e910]:
                    - /url: /theater/lakeline
                - listitem [ref=e911] [cursor=pointer]:
                  - link "Mueller" [ref=e912]:
                    - /url: /theater/mueller
                - listitem [ref=e913] [cursor=pointer]:
                  - link "Slaughter Lane" [ref=e914]:
                    - /url: /theater/slaughter-lane
                - listitem [ref=e915] [cursor=pointer]:
                  - link "South Lamar" [ref=e916]:
                    - /url: /theater/south-lamar
                - listitem [ref=e917] [cursor=pointer]:
                  - link "Village" [ref=e918]:
                    - /url: /theater/village
              - heading "Austin Theater Bars" [level=2] [ref=e919]
              - list [ref=e920]:
                - listitem [ref=e921] [cursor=pointer]:
                  - link "400 Rabbits - Slaughter Lane" [ref=e922]:
                    - /url: /austin/theater-bar/slaughter-lane
                - listitem [ref=e923] [cursor=pointer]:
                  - link "Barrel O' Fun - Mueller" [ref=e924]:
                    - /url: /austin/theater-bar/mueller
                - listitem [ref=e925] [cursor=pointer]:
                  - link "Glass Half Full Taproom - Lakeline" [ref=e926]:
                    - /url: /austin/theater-bar/lakeline
                - listitem [ref=e927] [cursor=pointer]:
                  - link "The Highball - South Lamar" [ref=e928]:
                    - /url: /austin/theater-bar/south-lamar
                - listitem [ref=e929] [cursor=pointer]:
                  - link "The Lounge - Village" [ref=e930]:
                    - /url: /austin/theater-bar/village
            - generic [ref=e931]:
              - generic [ref=e932]:
                - heading "Coming Soon" [level=2] [ref=e933]
                - list [ref=e934]:
                  - listitem [ref=e935] [cursor=pointer]:
                    - 'link "Jumanji: Open World" [ref=e936]':
                      - /url: /show/jumanji-open-world
                  - listitem [ref=e937] [cursor=pointer]:
                    - link "Ray Gunn" [ref=e938]:
                      - /url: /show/ray-gunn
                  - listitem [ref=e939] [cursor=pointer]:
                    - 'link "UFC 335: Oliveira vs. Lopes" [ref=e940]':
                      - /url: /show/ufc-335-oliveira-vs-lopes
                  - listitem [ref=e941] [cursor=pointer]:
                    - link "Minotaur" [ref=e942]:
                      - /url: /show/minotaur
                  - listitem [ref=e943] [cursor=pointer]:
                    - link "All of a Sudden" [ref=e944]:
                      - /url: /show/all-of-a-sudden
              - heading "More Movies" [level=2] [ref=e945]
              - list [ref=e946]:
                - listitem [ref=e947] [cursor=pointer]:
                  - link "Now Playing" [ref=e948]:
                    - /url: /austin#now-playing
                - listitem [ref=e949] [cursor=pointer]:
                  - link "Monthly Calendar" [ref=e950]:
                    - /url: /austin?showCalendar=true#now-playing
                - listitem [ref=e951] [cursor=pointer]:
                  - link "Only At The Alamo" [ref=e952]:
                    - /url: /austin/only-at-the-alamo
            - generic [ref=e953]:
              - heading "Contact Us" [level=2] [ref=e954]
              - list [ref=e955]:
                - listitem [ref=e956] [cursor=pointer]:
                  - link "Contact Form" [ref=e957]:
                    - /url: ./theaters
                - listitem [ref=e958] [cursor=pointer]:
                  - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e959]:
                    - /url: https://www.facebook.com/AlamoAustin
                    - text: Facebook
                - listitem [ref=e960] [cursor=pointer]:
                  - link "Alamo Drafthouse TikTok official account - opens in a new window" [ref=e961]:
                    - /url: https://www.tiktok.com/@alamodrafthouse
                    - text: TikTok
                - listitem [ref=e962] [cursor=pointer]:
                  - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e963]:
                    - /url: https://twitter.com/alamodrafthouse
                    - text: X
              - generic [ref=e964]:
                - link "Get the Alamo Drafthouse mobile app" [ref=e965] [cursor=pointer]:
                  - /url: /mobileapp
                  - text: Get The App
                - paragraph [ref=e966]
          - generic [ref=e970]:
            - generic:
              - generic [ref=e971]:
                - generic:
                  - img "Sony Pictures" [ref=e972]
                  - img "Alamo Drafthouse" [ref=e973]
                  - generic [ref=e974]: © Alamo Intermediate II Holdings, LLC
              - generic [ref=e975]:
                - generic:
                  - list [ref=e976]:
                    - listitem [ref=e977] [cursor=pointer]:
                      - link "Terms & Conditions" [ref=e978]:
                        - /url: /terms-and-conditions
                        - generic [ref=e981]: Terms & Conditions
                    - listitem [ref=e982] [cursor=pointer]:
                      - link "Accessibility" [ref=e983]:
                        - /url: /accessibility
                        - generic [ref=e986]: Accessibility
                    - listitem [ref=e987] [cursor=pointer]:
                      - link "Privacy Policy" [ref=e988]:
                        - /url: https://www.sonypictures.com/corp/privacy.html
                        - generic [ref=e991]: Privacy Policy
                    - listitem "Your Privacy Choices - opens in a new window" [ref=e992] [cursor=pointer]:
                      - link "Your Privacy Choices - opens in a new window" [ref=e993]:
                        - /url: https://privacyportal.onetrust.com/webform/d19e506f-1a64-463d-94e4-914dd635817d/b9eb997c-9ede-451b-8fd4-29891782a928
                        - generic [ref=e996]:
                          - text: Your Privacy Choices
                          - img [ref=e997]
                    - listitem "Cookie Consent Tool" [ref=e998] [cursor=pointer]:
                      - button "Cookie Consent Tool" [ref=e999]:
                        - generic [ref=e1002]: Cookie Consent Tool
                  - list [ref=e1003]:
                    - listitem "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e1004] [cursor=pointer]:
                      - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e1005]:
                        - /url: https://www.facebook.com/AlamoAustin
                        - img [ref=e1010]
                    - listitem "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e1012] [cursor=pointer]:
                      - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e1013]:
                        - /url: https://twitter.com/alamodrafthouse
                        - img [ref=e1018]
                    - listitem "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e1020] [cursor=pointer]:
                      - link "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e1021]:
                        - /url: https://www.instagram.com/drafthouseaustin
                        - img [ref=e1026]
                    - listitem "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e1028] [cursor=pointer]:
                      - link "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e1029]:
                        - /url: https://www.youtube.com/user/AlamoDrafthouse
                        - img [ref=e1034]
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
  8  | const TEST_MOVIE1 = { slug: 'the-hunger-games-sunrise-on-the-reaping', title: 'The Hunger Games: Sunrise on the Reaping' };
  9  | const TEST_MOVIE2 = { slug: 'focker-in-law', title: 'Focker In-Law' };
  10 | 
  11 | test('TC1 - Movie Details page loads successfully for a selected movie', async ({ page }) => {
  12 |   const movie = new MovieDetailsPage(page as any);
  13 |   await movie.gotoShow(TEST_MOVIE1.slug);
  14 |   await movie.acceptCookiesIfPresent();
  15 | 
  16 |   await expect(page).toHaveURL(new RegExp(`/show/${TEST_MOVIE1.slug}$`));
  17 |   expect(await movie.titleIsVisible(TEST_MOVIE1.title)).toBeTruthy();
  18 |   expect(await movie.descriptionIsVisible()).toBeTruthy();
  19 |   expect(await movie.trailerSectionIsVisible()).toBeTruthy();
  20 |   expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
  21 | });
  22 | 
  23 | test('TC2 - title, rating, runtime, release year display correctly (with runtime)', async ({ page }) => {
  24 |   const movie = new MovieDetailsPage(page as any);
  25 |   await movie.gotoShow(TEST_MOVIE2.slug);
  26 |   await movie.acceptCookiesIfPresent();
  27 | 
  28 |   expect(await movie.titleIsVisible(TEST_MOVIE2.title)).toBeTruthy();
  29 |   const meta = await movie.getVisibleMetaText();
> 30 |   expect(meta).toContain('Rated NR');
     |                ^ Error: expect(received).toContain(expected) // indexOf
  31 |   expect(meta).toContain('100 min');
  32 |   expect(meta).toContain('2026');
  33 | });
  34 | 
  35 | test('TC2b - unreleased title shows rating and year but no runtime (by design)', async ({ page }) => {
  36 |   const movie = new MovieDetailsPage(page as any);
  37 |   await movie.gotoShow(TEST_MOVIE1.slug);
  38 |   await movie.acceptCookiesIfPresent();
  39 | 
  40 |   const meta = await movie.getVisibleMetaText();
  41 |   expect(meta).toContain('Rated PG-13');
  42 |   expect(meta).toContain('2026');
  43 |   expect(meta).not.toContain('min');
  44 | });
  45 | 
  46 | test('TC3 - description section displays with heading and body text', async ({ page }) => {
  47 |   const movie = new MovieDetailsPage(page as any);
  48 |   await movie.gotoShow(TEST_MOVIE1.slug);
  49 |   await movie.acceptCookiesIfPresent();
  50 | 
  51 |   expect(await movie.descriptionIsVisible()).toBeTruthy();
  52 | });
  53 | 
  54 | test('TC4 - trailer section loads a YouTube embedded player', async ({ page }) => {
  55 |   const movie = new MovieDetailsPage(page as any);
  56 |   await movie.gotoShow(TEST_MOVIE1.slug);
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
  68 |   await movie.gotoShow(TEST_MOVIE1.slug);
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
  82 |   await movie.gotoShow(TEST_MOVIE1.slug);
  83 |   await movie.acceptCookiesIfPresent();
  84 | 
  85 |   expect(await movie.buyTicketsButtonIsVisibleInHero()).toBeTruthy();
  86 | });
  87 | 
  88 | test('TC7 - Buy Tickets button becomes sticky and remains visible on scroll', async ({ page }) => {
  89 |   const movie = new MovieDetailsPage(page as any);
  90 |   await movie.gotoShow(TEST_MOVIE1.slug);
  91 |   await movie.acceptCookiesIfPresent();
  92 | 
  93 |   await movie.scrollDown();
  94 |   expect(await movie.stickyBuyTicketsButtonIsInViewport()).toBeTruthy();
  95 | });
  96 | 
```