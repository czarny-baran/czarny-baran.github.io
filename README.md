# Czarny baran

![Plakat gry](assets/grafika/plakat.jpg)

Zręcznościowa gra 3D w przeglądarce, inspirowana grą Sven Bømwøllen (2002). Akcja dzieje się na polskiej wsi i na góralskiej hali pod Giewontem. Grasz czarnym baranem, który próbuje oczarować wszystkie owce (a później także świnie, kozy i krowy), zanim dorwie go pastuch albo pies.

> **Ostrzeżenie:** treść nieprzyzwoita, wulgaryzmy – gra tylko dla dorosłych. Przekleństwa można wyłączyć w ustawieniach.

## Wesprzyj autora

<a href="https://buycoffee.to/menel-records"><img src="assets/grafika/menel-records.png" width="80" alt="Menel Records"></a>

Podoba Ci się gra? [**Postaw kawę dla menel-records**](https://buycoffee.to/menel-records) – w prosty sposób, bez rejestracji, bezpiecznie.

## Jak uruchomić

Gra to jeden plik `index.html`. Muzyka, nagrania i plakat są w nim zapisane, więc nie potrzeba serwera ani instalacji.

- **Lokalnie:** otwórz `index.html` w przeglądarce (Chrome, Edge, Firefox, Safari). Potrzebny jest internet, bo silnik 3D (Three.js r128) i czcionki ładują się z CDN.
- **GitHub Pages:** w repozytorium wejdź w *Settings → Pages*, jako źródło wybierz gałąź `main` i folder `/ (root)`. Po chwili gra będzie dostępna pod adresem `https://menel75-max.github.io/czarny-baran/`.

## Sterowanie

| Akcja | Klawiatura | Telefon |
|---|---|---|
| Ruch | strzałki / WASD | przeciągnij palcem po ekranie |
| Zaloty | Spacja / J | przycisk **Zaloty** |
| Gwizd | E / K | przycisk **Gwizd** |
| Zryw | Q / X | przycisk **Zryw** |
| Pauza | P / Esc | przycisk **II** |
| Muzyka wł./wył. | M | przycisk **♪** |

## Zasady

- Podejdź do zwierzęcia **od strony ogona** (na trawie pojawi się różowe serce) i szybko klikaj zaloty, aż pasek miłości się zapełni.
- Nad zwierzęciem wisi **pogoda** pokazująca jego humor: słońce, chmurka, deszcz, burza. Zaniedbane zwierzę wpada w szał i razi prądem. **Gwizd** poprawia humor, ale budzi pastucha.
- **Pastuch** (Zdzisiek na wsi, baca na hali) przysypia i chodzi po łące. Gdy cię zobaczy, goni i klnie. **Pies** goni, aż się zmęczy.
- **Zryw** to krótki sprint, podczas którego nikt cię nie złapie (odnawia się po 4 s).
- **Stawy:** wskocz do jednego, wynurzysz się w innym, a pościg zgubi trop. Na hali możesz się też schować w **bacówce**.
- **Bonusy:** kwiatek (szybsze kopytka), grzybek (podwójne zaloty), koniczyna (+1 życie), czapka niewidka, bimber (usypia pastucha), oscypek (przynęta na bacę).
- Każde oczarowane zwierzę daje **+5 s**. Koniec czasu zabiera życie i dodaje 45 s.

## Łąki

- **1–6: nauka.** Przed każdą łąką karta z nowościami, podpowiedzi przy pierwszych zdarzeniach, 5 żyć i brak kar.
- **Od 7: normalna gra.** Trudność rośnie płynnie do ok. 17. łąki.
- **Nieparzyste łąki:** polska wieś z bieloną chatą krytą strzechą, bocianem, studnią z żurawiem i kapliczką.
- **Parzyste łąki:** hala pod Giewontem z bacówką, potokiem, kosodrzewiną, mgłą, bacą i owczarkiem podhalańskim.
- **Nowe zwierzęta:** świnie od 3. łąki, kozy od 4., krowy od 5.
- **Boss Wielki Tryk:** od 10. łąki, co 5 łąk. Szarżuje, ale ogłupieje, gdy walnie w przeszkodę.
- **Pory dnia** zmieniają się z każdą łąką: od poranka do nocy ze świetlikami.

## Technologia

- **Grafika:** [Three.js](https://threejs.org/) r128 (WebGL), modele low-poly budowane w kodzie, cienie, animowana woda i trawa.
- **Dźwięk:** Web Audio API z dźwiękiem przestrzennym (HRTF).
- **Nagrania:** głosy, odgłosy zwierząt i muzyka wygenerowane w [ElevenLabs](https://elevenlabs.io/). Odgłosy otoczenia (wiatr, rzeka, ptaki, świerszcze, plusk) są syntezowane w kodzie.
- **Czcionki:** Baloo 2, Oswald, Luckiest Guy (Google Fonts).

## Struktura

```
index.html                 cała gra (kod, nagrania i plakat w środku)
assets/grafika/            plakat i arkusz póz pastucha
assets/dzwieki/muzyka/     oryginalne nagrania muzyki
assets/dzwieki/glosy/      kwestie Zdziśka i bacy, chrapanie, mamrotanie
assets/dzwieki/zwierzeta/  owce, świnia, koza, krowa, psy, dzwonki
```

Pliki w `assets/` to oryginały z ElevenLabs. Gra korzysta z ich pociętych i wyrównanych wersji zapisanych w `index.html`.
