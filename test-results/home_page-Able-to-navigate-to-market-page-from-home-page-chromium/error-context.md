# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home_page.spec.ts >> Able to navigate to market page from home page
- Location: tests/home_page.spec.ts:14:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('//ion-button[@data-subnav-name="CHOOSE_YOUR_ALAMO"]') to be visible

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - banner [ref=e5]:
    - banner [ref=e6]:
      - generic [ref=e7]:
        - generic:
          - generic [ref=e8]:
            - link "Alamo Drafthouse Cinema - Home" [ref=e10] [cursor=pointer]:
              - /url: /
              - img "Alamo Drafthouse Cinema - Home" [ref=e11]
            - navigation "Primary" [ref=e12]:
              - list [ref=e13]:
                - generic:
                  - listitem [ref=e14]:
                    - button "Choose your Alamo location" [ref=e16] [cursor=pointer]:
                      - generic: CHOOSE YOUR ALAMO
                      - img:
                        - generic:
                          - img
                  - listitem [ref=e17]:
                    - button "MOVIES" [ref=e19] [cursor=pointer]:
                      - generic: MOVIES
                      - img:
                        - generic:
                          - img
                  - listitem [ref=e20]:
                    - link "MENUS" [ref=e22] [cursor=pointer]:
                      - /url: /food-and-drink
                      - generic [ref=e23]:
                        - generic:
                          - generic: MENUS
                  - listitem [ref=e24]:
                    - link "SEASON PASS" [ref=e26] [cursor=pointer]:
                      - /url: /victory/seasonpass
                      - generic [ref=e27]:
                        - generic:
                          - generic: SEASON PASS
                  - listitem [ref=e28]:
                    - link "GIFT CARDS" [ref=e30] [cursor=pointer]:
                      - /url: /gift-cards
                      - generic [ref=e31]:
                        - generic:
                          - generic: GIFT CARDS
                  - listitem [ref=e32]:
                    - button "More about Alamo Drafthouse" [ref=e34] [cursor=pointer]:
                      - generic: MORE
                      - img:
                        - generic:
                          - img
          - list [ref=e36]:
            - generic:
              - listitem [ref=e37]:
                - button "Sign In" [ref=e39] [cursor=pointer]:
                  - generic [ref=e40]:
                    - generic: Sign In
              - listitem [ref=e41]:
                - generic "Search" [ref=e42]:
                  - button "Search" [ref=e43] [cursor=pointer]:
                    - generic [ref=e44]:
                      - generic:
                        - img:
                          - generic:
                            - img
  - main [ref=e45]:
    - generic [ref=e47]:
      - generic:
        - group "Promotional highlights" [ref=e51]:
          - generic [ref=e52]:
            - group [ref=e53]:
              - link [ref=e56] [cursor=pointer]:
                - /url: /victory/seasonpass/register
                - img [ref=e59]
            - group "1 of 5" [ref=e60]:
              - generic [ref=e61]:
                - img "The Odyssey Web FSL v1 1920x640" [ref=e65]
                - generic [ref=e68]:
                  - generic:
                    - generic [ref=e70]:
                      - generic:
                        - heading "The Journey Begins" [level=2] [ref=e71]:
                          - strong [ref=e72]: The Journey Begins
                        - paragraph [ref=e73]: Homer’s epic gets the Christopher Nolan treatment it was always destined for.
                    - link "Buy Tickets for THE ODYSSEY" [ref=e76] [cursor=pointer]:
                      - /url: /show/the-odyssey
                      - generic [ref=e77]:
                        - generic:
                          - text: Buy Tickets
                          - generic [ref=e78]: for THE ODYSSEY
            - group [ref=e79]:
              - link [ref=e82] [cursor=pointer]:
                - /url: /news/minions-and-monsters-family-parties-popcorn-buckets
                - img [ref=e85]
            - group [ref=e86]:
              - link [ref=e89] [cursor=pointer]:
                - /url: /news/family-summer-2026
                - img [ref=e92]
            - group [ref=e93]:
              - link [ref=e96] [cursor=pointer]:
                - /url: /show/mothra-vs-godzilla
                - img [ref=e99]
          - button "Previous slide" [ref=e100] [cursor=pointer]:
            - img
          - button "Next slide" [ref=e101] [cursor=pointer]:
            - img
        - generic [ref=e105]:
          - generic:
            - heading "Now Playing" [level=2] [ref=e106]
            - generic [ref=e109]:
              - textbox "Search Movies" [ref=e110]
              - generic [ref=e111]:
                - img [ref=e112]:
                  - img [ref=e114]
                - generic [ref=e117]: Submit search query
            - generic [ref=e119]:
              - heading "Select from these options to filter the results:" [level=2] [ref=e120]:
                - generic [ref=e121]: "Select from these options to filter the results:"
              - generic [ref=e122]:
                - generic [ref=e123]:
                  - generic [ref=e124]: WHAT
                  - list [ref=e127] [cursor=pointer]:
                    - listitem [ref=e128]:
                      - button "Everything" [ref=e129]
                    - listitem [ref=e130]:
                      - button "New Releases" [ref=e131]
                    - listitem [ref=e132]:
                      - button "Only at the Alamo" [ref=e133]
                    - listitem [ref=e134]:
                      - button "Advance Sales" [ref=e135]
                    - listitem [ref=e136]:
                      - button "Family Friendly" [ref=e137]
                - generic [ref=e138]:
                  - generic [ref=e139]: WHERE
                  - list [ref=e142] [cursor=pointer]:
                    - listitem [ref=e143]:
                      - button "Anywhere" [ref=e144]
                    - listitem [ref=e145]:
                      - button "Select Location" [ref=e146]
            - list [ref=e149]:
              - generic:
                - listitem [ref=e150]:
                  - generic [ref=e152] [cursor=pointer]:
                    - link "View details for The Odyssey" [ref=e154]:
                      - /url: /show/the-odyssey
                      - img "THE ODYSSEY" [ref=e155]
                    - generic [ref=e157]:
                      - link "The Odyssey" [ref=e158]:
                        - /url: /show/the-odyssey
                        - heading "The Odyssey" [level=2] [ref=e159]:
                          - generic [ref=e160]: The Odyssey
                      - button "BUY" [ref=e162]:
                        - generic [ref=e163]:
                          - generic: BUY
                    - link "Christopher Nolan crafts an epic in every sense of the word" [ref=e165]:
                      - /url: /show/the-odyssey
                      - generic [ref=e166]: Christopher Nolan crafts an epic in every sense of the word
                - listitem [ref=e167]:
                  - generic [ref=e168] [cursor=pointer]:
                    - generic:
                      - generic [ref=e169]: Jul 30
                      - generic [ref=e170]:
                        - 'link "View details for Spider-Man: Brand New Day" [ref=e172]':
                          - /url: /show/spider-man-brand-new-day
                          - 'img "SPIDER-MAN: BRAND NEW DAY" [ref=e173]'
                        - generic [ref=e175]:
                          - 'link "Spider-Man: Brand New Day" [ref=e176]':
                            - /url: /show/spider-man-brand-new-day
                            - 'heading "Spider-Man: Brand New Day" [level=2] [ref=e177]':
                              - generic [ref=e178]: "Spider-Man: Brand New Day"
                          - button "BUY" [ref=e180]:
                            - generic [ref=e181]:
                              - generic: BUY
                        - link "The world moved on. The Spidey sense didn't." [ref=e183]:
                          - /url: /show/spider-man-brand-new-day
                          - generic [ref=e184]: The world moved on. The Spidey sense didn't.
                - listitem [ref=e185]:
                  - generic [ref=e187] [cursor=pointer]:
                    - link "View details for Moana (2026)" [ref=e189]:
                      - /url: /show/moana-2026
                      - img "MOANA (2026)" [ref=e190]
                    - generic [ref=e192]:
                      - link "Moana (2026)" [ref=e193]:
                        - /url: /show/moana-2026
                        - heading "Moana (2026)" [level=2] [ref=e194]:
                          - generic [ref=e195]: Moana (2026)
                      - button "BUY" [ref=e197]:
                        - generic [ref=e198]:
                          - generic: BUY
                    - link "Hit the high seas in this live-action adaptation of the beloved Disney film" [ref=e200]:
                      - /url: /show/moana-2026
                      - generic [ref=e201]: Hit the high seas in this live-action adaptation of the beloved Disney film
                - listitem [ref=e202]:
                  - generic [ref=e203] [cursor=pointer]:
                    - generic:
                      - generic [ref=e204]: Jul 30
                      - generic [ref=e205]:
                        - 'link "View details for Spider-Man: Brand New Day HDR by Barco" [ref=e207]':
                          - /url: /event/hdr-by-barco-spider-man-brand-new-day
                          - 'img "SPIDER-MAN: BRAND NEW DAY" [ref=e208]'
                        - generic [ref=e210]:
                          - 'link "Spider-Man: Brand New Day HDR by Barco" [ref=e211]':
                            - /url: /event/hdr-by-barco-spider-man-brand-new-day
                            - 'heading "Spider-Man: Brand New Day HDR by Barco" [level=2] [ref=e212]':
                              - generic [ref=e213]: "Spider-Man: Brand New Day HDR by Barco"
                          - button "BUY" [ref=e215]:
                            - generic [ref=e216]:
                              - generic: BUY
                        - link "Spidey amazes in HDR" [ref=e218]:
                          - /url: /event/hdr-by-barco-spider-man-brand-new-day
                          - generic [ref=e219]: Spidey amazes in HDR
                - listitem [ref=e220]:
                  - generic [ref=e222] [cursor=pointer]:
                    - link "View details for The Odyssey HDR by Barco" [ref=e224]:
                      - /url: /event/hdr-by-barco-the-odyssey
                      - img "THE ODYSSEY" [ref=e225]
                    - generic [ref=e227]:
                      - link "The Odyssey HDR by Barco" [ref=e228]:
                        - /url: /event/hdr-by-barco-the-odyssey
                        - heading "The Odyssey HDR by Barco" [level=2] [ref=e229]:
                          - generic [ref=e230]: The Odyssey HDR by Barco
                      - button "BUY" [ref=e232]:
                        - generic [ref=e233]:
                          - generic: BUY
                    - link "See it epicly" [ref=e235]:
                      - /url: /event/hdr-by-barco-the-odyssey
                      - generic [ref=e236]: See it epicly
                - listitem [ref=e237]:
                  - generic [ref=e239] [cursor=pointer]:
                    - link "View details for Evil Dead Burn" [ref=e241]:
                      - /url: /show/evil-dead-burn
                      - img "EVIL DEAD BURN" [ref=e242]
                    - generic [ref=e244]:
                      - link "Evil Dead Burn" [ref=e245]:
                        - /url: /show/evil-dead-burn
                        - heading "Evil Dead Burn" [level=2] [ref=e246]:
                          - generic [ref=e247]: Evil Dead Burn
                      - button "BUY" [ref=e249]:
                        - generic [ref=e250]:
                          - generic: BUY
                    - link "It's one hell of a family reunion" [ref=e252]:
                      - /url: /show/evil-dead-burn
                      - generic [ref=e253]: It's one hell of a family reunion
                - listitem [ref=e254]:
                  - generic [ref=e256] [cursor=pointer]:
                    - link "View details for The Invite" [ref=e258]:
                      - /url: /show/the-invite
                      - img "THE INVITE" [ref=e259]
                    - generic [ref=e261]:
                      - link "The Invite" [ref=e262]:
                        - /url: /show/the-invite
                        - heading "The Invite" [level=2] [ref=e263]:
                          - generic [ref=e264]: The Invite
                      - button "BUY" [ref=e266]:
                        - generic [ref=e267]:
                          - generic: BUY
                    - link "You're invited to a very awkward dinner party with Olivia Wilde and Seth Rogen" [ref=e269]:
                      - /url: /show/the-invite
                      - generic [ref=e270]: You're invited to a very awkward dinner party with Olivia Wilde and Seth Rogen
                - listitem [ref=e271]:
                  - generic [ref=e273] [cursor=pointer]:
                    - link "View details for Backrooms Everything Must Go Edition" [ref=e275]:
                      - /url: /event/special-event-backrooms-everything-must-go-edition
                      - img "BACKROOMS" [ref=e276]
                    - generic [ref=e278]:
                      - link "Backrooms Everything Must Go Edition" [ref=e279]:
                        - /url: /event/special-event-backrooms-everything-must-go-edition
                        - heading "Backrooms Everything Must Go Edition" [level=2] [ref=e280]:
                          - generic [ref=e281]: Backrooms Everything Must Go Edition
                      - button "BUY" [ref=e283]:
                        - generic [ref=e284]:
                          - generic: BUY
                    - link "Featuring bonus footage" [ref=e286]:
                      - /url: /event/special-event-backrooms-everything-must-go-edition
                      - generic [ref=e287]: Featuring bonus footage
                - listitem [ref=e288]:
                  - generic [ref=e290] [cursor=pointer]:
                    - link "View details for Flow" [ref=e292]:
                      - /url: /event/kids-camp-flow
                      - img "FLOW" [ref=e293]
                    - generic [ref=e294]:
                      - generic:
                        - heading "Kids Camp" [level=3] [ref=e295]:
                          - link "Kids Camp" [ref=e296]:
                            - /url: /movies/alamo-kids-camp
                            - generic: Kids Camp
                        - generic [ref=e297]:
                          - link "Flow" [ref=e298]:
                            - /url: /event/kids-camp-flow
                            - heading "Flow" [level=2] [ref=e299]:
                              - generic [ref=e300]: Flow
                          - button "BUY" [ref=e302]:
                            - generic [ref=e303]:
                              - generic: BUY
                    - link "A ragtag group of animals band together to survive a flood" [ref=e305]:
                      - /url: /event/kids-camp-flow
                      - generic [ref=e306]: A ragtag group of animals band together to survive a flood
                - listitem [ref=e307]:
                  - generic [ref=e309] [cursor=pointer]:
                    - link "View details for Minions & Monsters" [ref=e311]:
                      - /url: /show/minions-and-monsters
                      - img "MINIONS & MONSTERS" [ref=e312]
                    - generic [ref=e314]:
                      - link "Minions & Monsters" [ref=e315]:
                        - /url: /show/minions-and-monsters
                        - heading "Minions & Monsters" [level=2] [ref=e316]:
                          - generic [ref=e317]: Minions & Monsters
                      - button "BUY" [ref=e319]:
                        - generic [ref=e320]:
                          - generic: BUY
                    - link "Lights! Camera! Banana!" [ref=e322]:
                      - /url: /show/minions-and-monsters
                      - generic [ref=e323]: Lights! Camera! Banana!
            - button "Load More movies" [ref=e326] [cursor=pointer]:
              - generic [ref=e327]:
                - generic:
                  - text: Load More
                  - generic [ref=e328]: movies
            - status [ref=e329]
        - generic [ref=e333]:
          - img "Alamo Drafthouse Season Pass — summer offer" [ref=e334]
          - paragraph [ref=e335]: JOIN SEASON PASS, GET THE 2ND MONTH FREE
          - link "SUBSCRIBE & SAVE on Alamo Season Pass - opens in a new tab" [ref=e337] [cursor=pointer]:
            - /url: victory/seasonpass
            - generic [ref=e338]:
              - generic:
                - text: SUBSCRIBE & SAVE
                - generic [ref=e339]: on Alamo Season Pass - opens in a new tab
        - generic [ref=e341]:
          - heading "Special Offers" [level=2] [ref=e342]
          - list [ref=e344]:
            - generic:
              - listitem [ref=e345]:
                - generic [ref=e346] [cursor=pointer]:
                  - generic:
                    - generic [ref=e348]:
                      - heading "Custom camp t-shirt" [level=3] [ref=e349]:
                        - link "Custom camp t-shirt" [ref=e350]:
                          - /url: /show/wet-hot-american-summer-25th-anniversary
                      - paragraph [ref=e351]: Add an exclusive WET HOT AMERICAN SUMMER shirt to your order while supplies last
                    - img "Wet Hot American Summer 25th Anniversary Merch Web Special Offer V1 1680x1182 1" [ref=e353]
              - listitem [ref=e354]:
                - generic [ref=e355] [cursor=pointer]:
                  - generic:
                    - generic [ref=e357]:
                      - heading "Ba-na-an shake, anyone?" [level=3] [ref=e358]:
                        - link "Ba-na-an shake, anyone?" [ref=e359]:
                          - /url: https://drafthouse.com/news/minions-and-monsters-family-parties-popcorn-buckets
                      - paragraph [ref=e360]: Fuel the mayhem with a limited-time Little Minions Menu, available through 7/14.
                    - img "Minionsand Monsters Photo Special Menu Web Special Offer V1 1680x1182 1" [ref=e362]
              - listitem [ref=e363]:
                - generic [ref=e364] [cursor=pointer]:
                  - generic:
                    - generic [ref=e366]:
                      - heading "Get the Minions Popcorn Bucket" [level=3] [ref=e367]:
                        - link "Get the Minions Popcorn Bucket" [ref=e368]:
                          - /url: https://giftshop.drafthouse.com/products/minions-monsters-popcorn-bucket
                      - paragraph [ref=e369]: Minion James + Goomi collectible bucket. While supplies last at AlamoMart.com.
                    - img "Minionsand Monsters Popcorn Bucket Alamo Mart Web Special Offer V1 1680x1182" [ref=e371]
              - listitem [ref=e372]:
                - generic [ref=e373] [cursor=pointer]:
                  - generic:
                    - generic [ref=e375]:
                      - heading "Kids Camp guests receive a Kids Passport" [level=3] [ref=e376]:
                        - link "Kids Camp guests receive a Kids Passport" [ref=e377]:
                          - /url: https://drafthouse.com/news/family-summer-2026
                      - paragraph [ref=e378]: Kids earn a free cookie after collecting five stickers for their movie tracker.
                    - img "Kids Passport Web Special Offer V1 1680x1182" [ref=e380]
          - button "Show More special offers" [ref=e382] [cursor=pointer]:
            - generic [ref=e383]:
              - generic:
                - text: Show More
                - generic [ref=e384]: special offers
          - status [ref=e385]
        - generic [ref=e388]:
          - heading "Coming Soon" [level=2] [ref=e389]
          - list [ref=e391]:
            - generic:
              - listitem [ref=e392]:
                - generic [ref=e393] [cursor=pointer]:
                  - generic:
                    - generic [ref=e394]: Aug 14
                    - link "TEENAGE SEX AND DEATH AT CAMP MIASMA" [ref=e395]:
                      - /url: /show/teenage-sex-and-death-at-camp-miasma
                      - img "TEENAGE SEX AND DEATH AT CAMP MIASMA" [ref=e397]
                    - link "Teenage Sex and Death at Camp Miasma A filmmaker reboots a slasher franchise with the help of the series' final girl" [ref=e400]:
                      - /url: /show/teenage-sex-and-death-at-camp-miasma
                      - heading "Teenage Sex and Death at Camp Miasma" [level=2] [ref=e401]:
                        - generic: Teenage Sex and Death at Camp Miasma
                      - generic: A filmmaker reboots a slasher franchise with the help of the series' final girl
              - listitem [ref=e402]:
                - generic [ref=e403] [cursor=pointer]:
                  - generic:
                    - generic [ref=e404]: Jul 31
                    - link "SHEEP IN THE BOX" [ref=e405]:
                      - /url: /show/sheep-in-the-box
                      - img "SHEEP IN THE BOX" [ref=e407]
                    - link "Sheep in the Box A couple grieving the death of their son get a humanoid replicant of him" [ref=e410]:
                      - /url: /show/sheep-in-the-box
                      - heading "Sheep in the Box" [level=2] [ref=e411]:
                        - generic: Sheep in the Box
                      - generic: A couple grieving the death of their son get a humanoid replicant of him
              - listitem [ref=e412]:
                - generic [ref=e413] [cursor=pointer]:
                  - generic:
                    - generic [ref=e414]: Aug 07
                    - link "ONE NIGHT ONLY" [ref=e415]:
                      - /url: /show/one-night-only
                      - img "ONE NIGHT ONLY" [ref=e417]
                    - link "One Night Only When one night is all they have, every moment matters" [ref=e420]:
                      - /url: /show/one-night-only
                      - heading "One Night Only" [level=2] [ref=e421]:
                        - generic: One Night Only
                      - generic: When one night is all they have, every moment matters
              - listitem [ref=e422]:
                - generic [ref=e423] [cursor=pointer]:
                  - generic:
                    - generic [ref=e424]: Jul 24
                    - 'link "BRUNELLO: THE GRACIOUS VISIONARY" [ref=e425]':
                      - /url: /show/brunello-the-gracious-visionary
                      - 'img "BRUNELLO: THE GRACIOUS VISIONARY" [ref=e427]'
                    - 'link "Brunello: The Gracious Visionary The Italian entrepreneur who brought humanistic capitalism into luxury fashion" [ref=e430]':
                      - /url: /show/brunello-the-gracious-visionary
                      - 'heading "Brunello: The Gracious Visionary" [level=2] [ref=e431]':
                        - generic: "Brunello: The Gracious Visionary"
                      - generic: The Italian entrepreneur who brought humanistic capitalism into luxury fashion
          - button "Show More coming soon movies" [ref=e433] [cursor=pointer]:
            - generic [ref=e434]:
              - generic:
                - text: Show More
                - generic [ref=e435]: coming soon movies
          - status [ref=e436]
        - complementary "Advertisement" [ref=e438]:
          - link "BFD Tuesdays — buy discount tickets" [ref=e441] [cursor=pointer]:
            - /url: https://drafthouse.com/offers
        - generic [ref=e443]:
          - heading "LATEST NEWS" [level=2] [ref=e444]:
            - paragraph [ref=e446]: LATEST NEWS
          - list [ref=e449]:
            - generic:
              - listitem [ref=e450]:
                - 'generic "Tohoscope This August: Mothra Spreads Its Wings With Exclusive Merch" [ref=e451] [cursor=pointer]':
                  - generic:
                    - 'img "Tohoscope This August: Mothra Spreads Its Wings With Exclusive Merch" [ref=e454]'
                    - generic [ref=e456]:
                      - 'heading "Tohoscope This August: Mothra Spreads Its Wings With Exclusive Merch" [level=3] [ref=e457]'
                      - paragraph [ref=e458]: Epic Cuts. Rare Drops. Giant monsters. Exclusive merch.
              - listitem [ref=e459]:
                - 'generic "Introducing Alamo Exclusives: Bringing Festival Favorites Straight To The Big Screen" [ref=e460] [cursor=pointer]':
                  - generic:
                    - 'img "Introducing Alamo Exclusives: Bringing Festival Favorites Straight To The Big Screen" [ref=e463]'
                    - generic [ref=e465]:
                      - 'heading "Introducing Alamo Exclusives: Bringing Festival Favorites Straight To The Big Screen" [level=3] [ref=e466]'
                      - paragraph [ref=e467]: Our new direct distribution program champions truly independent films, and kicks off with the Butthole Surfers doc.
              - listitem [ref=e468]:
                - generic "Bring Your Little Monsters to MINIONS & MONSTERS at Alamo Drafthouse" [ref=e469] [cursor=pointer]:
                  - generic:
                    - img "Bring Your Little Monsters to MINIONS & MONSTERS at Alamo Drafthouse" [ref=e472]
                    - generic [ref=e474]:
                      - heading "Bring Your Little Monsters to MINIONS & MONSTERS at Alamo Drafthouse" [level=3] [ref=e475]
                      - paragraph [ref=e476]: Premium formats, early access, family parties, exclusive menu, merch, and ba-na-na.
              - listitem [ref=e477]:
                - 'generic "Swing Into Your Friendly Local Alamo Drafthouse To Experience SPIDER-MAN: BRAND NEW DAY" [ref=e478] [cursor=pointer]':
                  - generic:
                    - 'img "Swing Into Your Friendly Local Alamo Drafthouse To Experience SPIDER-MAN: BRAND NEW DAY" [ref=e481]'
                    - generic [ref=e483]:
                      - 'heading "Swing Into Your Friendly Local Alamo Drafthouse To Experience SPIDER-MAN: BRAND NEW DAY" [level=3] [ref=e484]'
                      - paragraph [ref=e485]: Alamo is the place to experience it on the big screen, with premium formats, Early Access screenings, and a limited-time Spider-Menu.
              - listitem [ref=e486]:
                - 'generic "This July at Alamo Drafthouse: Epic Quests, Movie Parties, Kids Camp, and CARLITO’S WAY" [ref=e487] [cursor=pointer]':
                  - generic:
                    - 'img "This July at Alamo Drafthouse: Epic Quests, Movie Parties, Kids Camp, and CARLITO’S WAY" [ref=e490]'
                    - generic [ref=e492]:
                      - 'heading "This July at Alamo Drafthouse: Epic Quests, Movie Parties, Kids Camp, and CARLITO’S WAY" [level=3] [ref=e493]'
                      - paragraph [ref=e494]: Escape the heat with vampires, elves, body horror, and at least one mystery voyage.
              - listitem [ref=e495]:
                - generic "Ditch the Sun and Sand for Snowballs and Syrup at Our Summer ELF Movie Party" [ref=e496] [cursor=pointer]:
                  - generic:
                    - img "Ditch the Sun and Sand for Snowballs and Syrup at Our Summer ELF Movie Party" [ref=e499]
                    - generic [ref=e501]:
                      - heading "Ditch the Sun and Sand for Snowballs and Syrup at Our Summer ELF Movie Party" [level=3] [ref=e502]
                      - paragraph [ref=e503]: Don’t be a cotton-headed ninny-muggins–kick off the holidays early with fellow Buddy fanatics
          - link "See More News" [ref=e505] [cursor=pointer]:
            - /url: /news
            - generic [ref=e506]:
              - generic: See More News
        - generic [ref=e507]:
          - generic [ref=e508]:
            - generic [ref=e509]:
              - heading "Alamo Drafthouse" [level=2] [ref=e510]
              - list [ref=e511]:
                - listitem [ref=e512] [cursor=pointer]:
                  - link "About" [ref=e513]:
                    - /url: /about
                    - generic [ref=e516]:
                      - generic: About
                - listitem [ref=e517] [cursor=pointer]:
                  - link "Food & Drink" [ref=e518]:
                    - /url: /food-and-drink
                    - generic [ref=e521]:
                      - generic: Food & Drink
                - listitem [ref=e522] [cursor=pointer]:
                  - link "Alamo Drafthouse Premium Presentation" [ref=e523]:
                    - /url: /premium-presentation
                    - generic [ref=e526]:
                      - generic: Alamo Drafthouse Premium Presentation
                - listitem [ref=e527] [cursor=pointer]:
                  - link "News" [ref=e528]:
                    - /url: /news
                    - generic [ref=e531]:
                      - generic: News
                - listitem [ref=e532] [cursor=pointer]:
                  - link "Join Our Team" [ref=e533]:
                    - /url: https://careers.drafthouse.com
                    - generic [ref=e536]:
                      - generic: Join Our Team
                - listitem [ref=e537] [cursor=pointer]:
                  - link "Victory Rewards Program" [ref=e538]:
                    - /url: /victory
                    - generic [ref=e541]:
                      - generic: Victory Rewards Program
                - listitem [ref=e542] [cursor=pointer]:
                  - link "Private Events" [ref=e543]:
                    - /url: https://drafthouse.com/private-events
                    - generic [ref=e546]:
                      - generic: Private Events
            - generic [ref=e547]:
              - heading "Buy Stuff" [level=2] [ref=e548]
              - list [ref=e549]:
                - listitem [ref=e550] [cursor=pointer]:
                  - link "Gift Cards" [ref=e551]:
                    - /url: /gift-cards
                    - generic [ref=e554]: Gift Cards
                - listitem "Shop AlamoMart - opens in a new window" [ref=e555] [cursor=pointer]:
                  - link "Shop AlamoMart - opens in a new window" [ref=e556]:
                    - /url: https://giftshop.drafthouse.com
                    - generic [ref=e559]: Shop AlamoMart
            - generic [ref=e561]:
              - heading "Contact Us" [level=2] [ref=e562]
              - list [ref=e563]:
                - listitem [ref=e564] [cursor=pointer]:
                  - link "Contact Form" [ref=e565]:
                    - /url: ./theaters
                    - generic [ref=e568]: Contact Form
                - listitem "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e569] [cursor=pointer]:
                  - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e570]:
                    - /url: ""
                    - generic [ref=e573]: Facebook
                - listitem "Alamo Drafthouse TikTok official account - opens in a new window" [ref=e574] [cursor=pointer]:
                  - link "Alamo Drafthouse TikTok official account - opens in a new window" [ref=e575]:
                    - /url: https://www.tiktok.com/@alamodrafthouse
                    - generic [ref=e578]: TikTok
                - listitem "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e579] [cursor=pointer]:
                  - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e580]:
                    - /url: https://twitter.com/
                    - generic [ref=e583]: X
              - generic [ref=e584]:
                - link "Get The App" [ref=e585] [cursor=pointer]:
                  - /url: /mobileapp
                - paragraph [ref=e586]
          - generic [ref=e590]:
            - generic:
              - generic [ref=e591]:
                - generic:
                  - img "Sony Pictures" [ref=e592]
                  - img "Alamo Drafthouse" [ref=e593]
                  - generic [ref=e594]: © Alamo Intermediate II Holdings, LLC
              - generic [ref=e595]:
                - generic:
                  - list [ref=e596]:
                    - listitem [ref=e597] [cursor=pointer]:
                      - link "Terms & Conditions" [ref=e598]:
                        - /url: /terms-and-conditions
                        - generic [ref=e601]: Terms & Conditions
                    - listitem [ref=e602] [cursor=pointer]:
                      - link "Privacy Policy" [ref=e603]:
                        - /url: https://www.sonypictures.com/corp/privacy.html
                        - generic [ref=e606]: Privacy Policy
                    - listitem "Your Privacy Choices - opens in a new window" [ref=e607] [cursor=pointer]:
                      - link "Your Privacy Choices - opens in a new window" [ref=e608]:
                        - /url: https://privacyportal.onetrust.com/webform/d19e506f-1a64-463d-94e4-914dd635817d/b9eb997c-9ede-451b-8fd4-29891782a928
                        - generic [ref=e611]:
                          - text: Your Privacy Choices
                          - img [ref=e612]
                    - listitem "Cookie Consent Tool" [ref=e613] [cursor=pointer]:
                      - button "Cookie Consent Tool" [ref=e614]:
                        - generic [ref=e617]: Cookie Consent Tool
                  - list [ref=e618]:
                    - listitem "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e619] [cursor=pointer]:
                      - link "Alamo Drafthouse Facebook official account - opens in a new window" [ref=e620]:
                        - /url: ""
                        - img [ref=e625]
                    - listitem "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e627] [cursor=pointer]:
                      - link "Alamo Drafthouse X (formerly Twitter) official account - opens in a new window" [ref=e628]:
                        - /url: https://twitter.com/
                        - img [ref=e633]
                    - listitem "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e635] [cursor=pointer]:
                      - link "Alamo Drafthouse Instagram official account - opens in a new window" [ref=e636]:
                        - /url: https://www.instagram.com/
                        - img [ref=e641]
                    - listitem "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e643] [cursor=pointer]:
                      - link "Alamo Drafthouse YouTube official account - opens in a new window" [ref=e644]:
                        - /url: https://www.youtube.com/user/AlamoDrafthouse
                        - img [ref=e649]
```

# Test source

```ts
  1  | import type { Page } from 'playwright';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | 
  5  | const userNameSelector = "//ion-button[@data-subnav-name='{}']";
  6  | const profileMenuSelector = 'ion-icon';
  7  | const marketDropdownSelector  = '//ion-button[@data-subnav-name="CHOOSE_YOUR_ALAMO"]';
  8  | const marketOptionSelector = '//*[contains(text(), "{}")]';
  9  | const calendarToggleSelector = '.toggle-inner';
  10 | 
  11 | export class HomePage extends BasePage {
  12 |   constructor(page: Page) {
  13 |     
  14 |     super(page);
  15 |   }
  16 | 
  17 |   async acceptCookies(timeout = 10000) {
  18 |     await this.acceptCookiesIfPresent(timeout);
  19 |   }
  20 | 
  21 |   async hasAboutLink() {
  22 |     const el = await this.page.$('text=/About/i');
  23 |     return !!el;
  24 |   }
  25 | 
  26 |    async hasProfileLink() {
  27 |     const el = await this.page.locator(profileMenuSelector);
  28 |     return !!el;
  29 |   }
  30 | 
  31 |   async userNameIsVisible(userName: string, timeout = 10000) {
  32 |     const selector = userNameSelector.replace('{}', userName);
  33 |     const profileMenu = this.page.locator(`xpath=${selector}`);
  34 |     await profileMenu.waitFor({ state: 'visible', timeout });
  35 |     return await profileMenu.isVisible();
  36 |   }
  37 | 
  38 |   async navigateToMarket(maketName: string, timeout = 10000) {   
  39 |     const marketDropdown = this.page.locator(marketDropdownSelector);
> 40 |     await marketDropdown.waitFor({ state: 'visible', timeout: 10000 });
     |                          ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  41 |     await marketDropdown.click();
  42 |     const marketOption = this.page.locator(marketOptionSelector.replace('{}', maketName)).nth(1);
  43 |     await marketOption.waitFor({ state: 'visible', timeout: 10000 });
  44 |     await marketOption.click();
  45 |   }
  46 | 
  47 | 
  48 |   async toggleCalendar() {
  49 |     const calendarToggle = this.page.locator(calendarToggleSelector).nth(0);
  50 |     await calendarToggle.waitFor({ state: 'visible', timeout: 10000 });
  51 |     await calendarToggle.click();
  52 |   }
  53 | 
  54 |   async isCalendarToggleOn(timeout = 10000) {
  55 |     const calendarSwitch = this.page.getByRole('switch', { name: 'CALENDAR VIEW' });
  56 |     await calendarSwitch.waitFor({ state: 'visible', timeout });
  57 |     return (await calendarSwitch.getAttribute('aria-checked')) === 'true';
  58 |   }
  59 | 
  60 | }
  61 | 
```