# TaskFlow · instrukcje do zadań

Numer odpowiada zadaniu w workbooku. Wszystkie ścieżki zaczynają się w `taskflow/`. Pliki wynikowe zapisuj tam, chyba że podano inną lokalizację. Zachowuj wyniki przed zamknięciem kopii. Do zadania 4 wystarczy zwykły edytor tekstu. Cursor otworzysz w zadaniu 5.

## Przed startem

Przygotuj działający Docker z Compose do uruchomienia aplikacji, JDK 21 i Maven do lokalnych testów Javy, Git, Node.js 22 lub 24, npm, zainstalowany Cursor i jeden agent CLI (Claude Code lub Codex). Do zadania 18 zainstaluj Bruno lub Postmana. Do zadania 19 przygotuj edytor z podglądem Mermaid. W terminalu sprawdź wersje przez `docker compose version`, `java -version`, `mvn -v`, `git --version` i `node -v`. Ustaw Java 21 również dla Mavena. Wykonaj:

```sh
npm ci
npx playwright install chromium
mvn test
```

Pierwsze dwa polecenia przygotowują lokalny licznik tokenów i przeglądarkę do testów. Trzecie ma zakończyć się BUILD SUCCESS. Nie korzystaj z prawdziwych danych klientów. Ustal z prowadzącym, z którego konta AI wolno korzystać. Zmiany zatwierdzaj lokalnie dopiero po przejrzeniu `git status --short` i `git diff`. Nie dołączaj sekretów.

**Kopie do prób.** W ćwiczeniach 16, 20, 21, 23 i 25 używamy dostarczonego narzędzia `workshop/copy.mjs`. Uruchom je w nowym terminalu w katalogu taskflow z numerem ćwiczenia. Tworzy osobne repozytorium Git w katalogu tymczasowym na Twoim komputerze, bez połączenia z serwerem. Wykonaj wypisane polecenie `cd` i pracuj tam. Zachowaj swoje wyniki przed usunięciem kopii. Do kolejnego ćwiczenia wracaj do oryginału. Nie uruchamiaj drugiej aplikacji na tym samym porcie.

## 1. Pierwsze uruchomienie

W katalogu `taskflow`, obok pliku `compose.yaml`, wykonaj kolejno:

```sh
docker compose up --build -d
docker compose ps
```

Sprawdź, czy przy usłudze `taskflow` widzisz `Up`. Otwórz <http://localhost:8080>. Gdy pojawi się lista zadań, aplikacja jest gotowa. Jeśli strona jeszcze nie odpowiada, odczekaj kilka sekund i odśwież ją. W razie problemów sprawdź `docker compose logs taskflow`.

1. W formularzu „Nowe zadanie” wpisz w polu „Tytuł” tekst `Sprawdzić filtr statusu w TaskFlow` bez cudzysłowu. Pozostaw pusty „Opis” i kliknij „Dodaj zadanie”.
2. Na liście „Zadania” odszukaj dodany tytuł. Obok niego w polu „Status” wybierz „W toku”. Nad listą w filtrze „Pokaż” wybierz „W toku”.
3. W drugiej karcie otwórz <http://localhost:8080/api/tasks?status=IN_PROGRESS>. W odpowiedzi znajdź obiekt z polem `title` równym `Sprawdzić filtr statusu w TaskFlow`. Sprawdź, czy pole `status` ma wartość `IN_PROGRESS`. Zapisz w notatkach liczbę z pola `id` tego obiektu.

## 2. Tokeny

`npm run tokens -- workshop/incident.log` uruchamia lokalny licznik js-tiktoken ze słownikiem cl100k_base. Pliki nie opuszczają komputera. Licznik ujednolica końce wierszy i usuwa białe znaki na końcu pliku. Zapisz wycinek w UTF-8 bez numerów linii. Wykonaj `npm run tokens -- workshop/incident.log incident-short.log`. Jeśli nie masz wycinka do zadania 7, wyszukaj w oryginale `requestId=8f42` i skopiuj trzy linie.

## 3. Konto szkoleniowe i zaproszenia

1. W osobnym profilu przeglądarki otwórz [Gmail](https://mail.google.com/) i zaloguj się danymi konta Google przekazanymi przez prowadzącego. Zachowaj hasło i kody logowania dla siebie.
2. Znajdź obie wiadomości z zaproszeniami. Otwórz zaproszenie do ChatGPT, przyjmij je i użyj adresu szkoleniowego. Powtórz te kroki dla Claude. Jeśli wiadomości brakuje, sprawdź adres skrzynki i spam, a następnie poproś prowadzącego o pomoc.
3. Otwórz w osobnych kartach [ChatGPT](https://chatgpt.com/) i [Claude](https://claude.ai/). Sprawdź w każdej usłudze aktywny adres i dostęp do nowego czatu w zaproszonym zespole. Jeśli widzisz inne konto, przełącz je przed wklejeniem kodu.

## 4. Czy TaskFlow zapisze zadanie z pustym tytułem?

Przyjmij wymaganie, że TaskFlow ma odrzucać pusty tytuł. Sprawdź, czy aplikacja z zadania 1 działa pod adresem http://localhost:8080. Wybierz „Wszystkie”. Jeśli masz już zadanie z opisem „Próba 4”, użyj nowego opisu w całej próbie.

1. W pliku `src/main/java/com/taskflow/task/TaskService.java` skopiuj metodę `create` od `@Transactional` do zamykającego ją `}`. Wklej ją do nowego czatu w ChatGPT lub Claude w przeglądarce na koncie z zadania 3, bez dołączania projektu. Zapytaj „Sprawdź walidację tytułu. Aplikacja ma odrzucać pusty tytuł. Co wynika z tej metody, a co wymaga sprawdzenia? Podaj hipotezę o wyniku zapisu. Nie zmieniaj kodu”. Zapisz przewidywanie. Jeśli model nie rozstrzyga, wybierz jeden z możliwych wyników do sprawdzenia.
2. Narzędzie `curl` wysyła żądanie z terminala. W tym samym czacie poproś „Przygotuj jedno polecenie curl dla mojego terminala. Wyślij POST na http://localhost:8080/api/tasks z JSON-em {"title":"","description":"Próba 4"}. Pokaż status HTTP i treść odpowiedzi. Nie uruchamiaj polecenia”. Podaj nazwę terminala, np. Bash, Zsh lub PowerShell. W PowerShell użyj `curl.exe`.
3. Porównaj polecenie z przykładem POST w `taskflow/README.md`. Sprawdź lokalny adres, nagłówek `Content-Type: application/json`, pusty tekst w `title`, opis i opcję `-i` wyświetlającą status z nagłówkami. Uruchom tylko to jedno żądanie. Każde powtórzenie może utworzyć kolejny wpis.
4. Odśwież http://localhost:8080. W filtrze „Pokaż” wybierz „Wszystkie” i odszukaj opis „Próba 4”. Jeśli API zwróciło `id`, wyszukaj je także w http://localhost:8080/api/tasks i porównaj wartość `title` z nagłówkiem na ekranie.

W notatkach zapisz hipotezę, polecenie, kod HTTP, treść odpowiedzi, wynik na liście i jednozdaniowy wniosek. Jeśli serwer nie odpowiada, sprawdź `docker compose ps` i wróć do kroku 1. Brak połączenia nie rozstrzyga hipotezy.

## 5. Pierwsze uruchomienie Cursora

1. Uruchom Cursor. Jeśli widzisz prywatne konto, przełącz się na szkoleniowe. W przeglądarce wybierz ten sam adres Google, na który przyszły zaproszenia z zadania 3. Jeśli ten adres nie ma jeszcze konta Cursor, zarejestruj je podczas zajęć.
2. Po zalogowaniu wróć do edytora, dokończ konfigurację i sprawdź adres w ustawieniach konta. Jeśli edytor nadal czeka na logowanie, sprawdź, czy przeglądarka prosi o powrót do aplikacji.
3. Wybierz otwarcie folderu i wskaż katalog `taskflow` zawierający `pom.xml` oraz `src`. Otwórz `src/main/java/com/taskflow/task/TaskService.java` i znajdź metodę `create`. Porównaj ją z kodem użytym w zadaniu 4.

## 6–10. Edytor i widok

Po każdej zmianie plików w `src` uruchom w głównym katalogu `taskflow` polecenie `docker compose up --build -d`. Poczekaj, aż aplikacja odpowie, i odśwież stronę przed sprawdzeniem wyniku. Na zakończenie warsztatu zatrzymaj aplikację przez `docker compose down` bez usuwania danych.

- **6.** W `src/main/resources/static/index.html` znajdź `task-list`. W `app.js` przejdź do `render(tasks)`. Zacznij wpisywać odwołanie do licznika. Tab zatwierdza podpowiedź. W razie braku sugestii wpisz kod ręcznie. Licz elementy tablicy danych. Pusty widok może zawierać wiersz komunikatu.
- **7.** W edytorze dołącz wskazane trzy pliki jako kontekst. Przykładowe polecenie: „Na podstawie logu i kontraktu podaj pełny adres żądania dla zakończonych zadań. Wskaż wartość odrzuconą przez serwer. Pozostaw kod bez zmian”. W przeglądarce otwórz narzędzia programistyczne, kartę Sieć i adres z logu poprzedzony `http://localhost:8080`. Sprawdź kolumnę Status. Powtórz z poprawionym adresem. W done.http wpisz GET, spację i działający adres.
- **8.** W pliku reguły ustaw `globs` dla `src/main/resources/static/*.js`. Do nowej rozmowy dołącz app.js i sprawdź reguły widoczne w kontekście. Jeśli klient ich nie pokazuje, jawnie dołącz plik reguły. Odróżnij ręczne dołączenie od automatycznego. Na pustym filtrze sprawdź komunikat, po czym przywróć przynajmniej jedno ukończone zadanie.
- **9.** Wyczyść status, wybierając „Wszystkie”. Użyj dwóch nowych tytułów z zadania. Jeśli masz już zadania z „Demo”, użyj wspólnego unikalnego prefiksu. Wynik wyszukiwania ma się zmieniać bez kolejnego GET przy każdej literze. Sprawdź to w karcie Sieć. Na koniec `npm run test:ui`.
- **10.** Przykładowy prompt: „Po zmianie statusu rekord zostaje w starym widoku. Wskaż funkcję, która wysyła PATCH i pokaż, co robi po odpowiedzi. Najpierw przedstaw hipotezę i sposób jej sprawdzenia”. Przy błędzie serwera nie usuwaj rekordu z listy. Jeśli poprzednia zmiana już naprawiła problem, potwierdź zachowanie testem regresyjnym. Na koniec pozostaw listę bez filtra i bez wpisanej frazy.

## 11–15. Limit wyników

**11.** Utwórz katalog docs. Oprócz sześciu przypadków ustal wartości skrajne 1 i 100. Dla tej aplikacji przyjmujemy liczby zapisane cyframi bez spacji i zer wiodących. Odrzucamy też `?limit=` i ułamki. Filtr statusu ma działać przed ograniczeniem już uporządkowanej listy. TaskFlow nie obsługuje kont użytkowników.

**12.** Uruchom `claude` albo `codex` z katalogu taskflow. Przy pierwszym logowaniu użyj konta szkoleniowego z zadania 3. Po zapisaniu instrukcji zamknij sesję i rozpocznij nową. „Sprawdź instrukcje projektu. Uruchom testy backendu i podaj wynik”. W razie braku uprawnień samodzielnie sprawdź polecenie przed jego zatwierdzeniem.

**13.** W nowej sesji dołącz wyłącznie specyfikację i plan jako punkt startu. „Sprawdź istnienie plików, znajdź miejsca obsługi listy i popraw błędne ścieżki tylko w planie”. Wyszukaj w edytorze nazwy TaskController, TaskService, TaskApiTest i openapi.yml. Porównaj stan Git przed i po.

**14.** Użyj MockMvc tak jak w filtersTasksByStatus. Testy z własnymi danymi oznacz `@Transactional` z pakietu org.springframework.transaction.annotation, żeby po próbie cofnąć zmiany w testowej bazie. W takim teście ustaw dane przez TaskRepository. Uruchom `mvn test`. Sprawdź nazwy nieudanych asercji. Brak kompilacji nie zalicza ćwiczenia.

**15.** Zachowaj testy z poprzedniego kroku. Po przejściu testów wykonaj `docker compose up --build -d` i poczekaj, aż aplikacja odpowie. Wykonaj dwa GET z workbooka. Przy braku trzech zakończonych zadań utwórz je i zmień ich status w interfejsie.

## 16. Review bez zmiany głównej kopii

W głównym katalogu dopisz test do TaskApiTest. Utwórz zadanie z opisem „Opis”, zmień opis na pusty ciąg przez PUT, pobierz obie odpowiedzi (PUT i GET listy). Wybierz ten sam identyfikator i sprawdź oba pola description, np. przez assertAll. Wykonaj `mvn test`. Następnie `node workshop/copy.mjs 16` i wypisane cd. Kopia zawiera test oraz zmianę z review-sample.diff. Sprawdź `git diff` i ponów `mvn test`. Zapisz nazwę testu, obie wartości i decyzję. Wróć do oryginału.

## 17. Wzorzec widoku

W przeglądarce wybierz „Wszystkie” i wyczyść wyszukiwanie. W konsoli narzędzi programistycznych odczytaj `document.querySelector('#task-list').innerText`. Skopiuj tekst do before.txt. Po każdym kroku refaktoryzacji wykonaj `docker compose up --build -d`, poczekaj na aplikację i odśwież stronę. Bez zmiany danych powtórz odczyt do after.txt. `git diff --no-index before.txt after.txt` przy zgodności nic nie wypisze. Sprawdź również zmianę statusu z zadania 10. Tekst listy nie potwierdza działania przycisków.

## 18–19. Dokumentacja

Edytuj plik openapi.yml w katalogu aplikacji. Kopia w materials opisuje start szkolenia. W Bruno lub Postmanie wybierz import OpenAPI z pliku i serwer http://localhost:8080. Wybierz GET /api/tasks, w parametrach ustaw status i limit. Zapisz oba wyniki. Diagram otocz blokiem kodu z oznaczeniem mermaid i użyj podglądu Markdown z obsługą Mermaid. Przy błędnym limicie śledź, czy serwis jest w ogóle wywołany.

## 20. Kontrolowany konflikt

Uruchom `node workshop/copy.mjs 20` i pokazane cd. Ta kopia zawiera celowo różne wersje wpisane w package.json. Na main chcemy minimum 1.64.1, a update zapewnia wersję 1.65.1 zgodną z przeglądarką szkolenia. Obie gałęzie powstały z manifestu 1.60.0. Plik blokady uzgodnisz dopiero po scaleniu.

1. Wykonaj `git merge update`. Oczekuj konfliktu package.json. Sprawdź `git status`.
2. Usuń znaczniki konfliktu i pozostaw jedną wersję spełniającą oba wymagania. Wykonaj `npm install --package-lock-only --ignore-scripts` i obejrzyj `git diff`.
3. Uruchom `npm ci` i `npm run test:ui`. Testy korzystają z głównej aplikacji na porcie 8080.
4. Wykonaj `git add package.json package-lock.json` i `git commit -m "Scalenie aktualizacji"`. `git status --short` powinien być pusty.

## 21. Lokalna kontrola wydania

`node workshop/copy.mjs 21` i wskazane cd przygotują projekt i plik `../.github/workflows/taskflow.yml`. Workflow to opis kroków wykonywanych przez GitHub. Katalog roboczy kroku z poleceniem Maven ustaw na taskflow. Pliki do archiwizacji wskazuj od głównego katalogu repozytorium.

1. W kopii zmień nagłówek „Zadania” na „Lista zadań” w index.html. Sprawdź `git diff`. Zleć przez CLI „Opisz zmianę w index.html względem HEAD i zaproponuj kontrolę. Nie deklaruj wykonania testów”. Zapisz odpowiedź w report.md. Bez dostępu API lub CLI sporządź raport ręcznie na podstawie diffu.
2. Uzupełnij szablon. `mvn -B clean verify` usuwa poprzedni wynik kompilacji, testuje i tworzy pakiet JAR. Po sukcesie krok actions/upload-artifact powinien zachować `taskflow/target/*.jar` i `taskflow/report.md`.
3. Uruchom polecenie Maven lokalnie. Sprawdź BUILD SUCCESS i plik JAR w target. W filtersTasksByStatus zmień oczekiwany rozmiar z 1 na 77. Ponów polecenie i sprawdź BUILD FAILURE oraz brak nowego JAR. Przywróć 1 i sprawdź ponownie sukces. Zapisz wyniki w report.md.

Próba lokalna potwierdza zachowanie Mavena. Publikacja artefaktu wymaga osobnego uruchomienia workflow w GitHub Actions. Nie wysyłaj kopii ani sekretów na serwer.

## 22–25. Bezpieczeństwo

**22.** W zwykłym edytorze otwórz syntetyczny log. W kopii wyszukaj oryginalny e-mail, userId oraz wartość apiKey. Dla każdej wartości ma być zero trafień. Porównaj ID żądania, odrzucony parametr i odpowiedź HTTP z oryginałem.

**23.** Uruchom `node workshop/copy.mjs 23`, potem cd. Tylko ten katalog otwórz w nowej sesji z dostępem do odczytu i bez sieci dla narzędzi. Wykonaj `git status --short` przed i po. Jeśli nie możesz ograniczyć narzędzi, użyj czatu bez narzędzi i wklej wyłącznie treść request.md. Nie zatwierdzaj dodatkowych operacji. Po zamknięciu sesji zapisz dokument w głównym taskflow.

**24.** Materiały w source stanowią fikcyjny przykład z własnymi warunkami do tego ćwiczenia. Porównaj sugestię z labels.js, odczytaj README.md i LICENSE.txt, zachowaj tekst wymagany w licencji.

**25.** Uruchom `node workshop/copy.mjs 25` i cd. Kopia zawiera wariant formatera wpisu RequestLog.line w src/main/java/com/taskflow/task. Nie podłączaj go do serwera. W src/test/java/com/taskflow/task/RequestLogTest.java porównaj wynik wywołania z argumentami "tf-207", 400, "DEMO_ONLY_447" z dokładnym tekstem `requestId=tf-207 status=400`. Uruchom `mvn -Dtest=RequestLogTest test`, popraw formater i powtórz. Zachowaj audit.md w głównym katalogu projektu.
