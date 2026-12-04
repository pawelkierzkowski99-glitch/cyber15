# Cyber 15 minut

Lekcje cyber i czeskiego, quizy i codziennie odświeżane nagłówki o bezpieczeństwie. **Strona jest publiczna** - nie dodawaj tu niczego z pracy.

## Uruchomienie (komputer, ok. 10 minut)
1. Włącz MFA na GitHubie. Utwórz nowe publiczne repozytorium, np. `cyber15`.
2. Wgraj całą zawartość paczki, razem z ukrytym folderem `.github` (najprościej przez GitHub Desktop; gałąź `main`).
3. Settings -> Pages -> Source: **GitHub Actions**.
4. Actions -> "Publikacja strony" -> Run workflow.
5. Po zielonym wyniku adres strony jest w Settings -> Pages. Otwórz go w Safari -> Udostępnij -> Do ekranu początkowego.

## Dobrze wiedzieć
- Kanały RSS są w `scripts/fetch_news.py`. Jeśli któryś nie działa, strona to pokaże, a szczegóły są w logu Actions.
- GitHub wyłącza harmonogram w publicznym repozytorium po 60 dniach bez aktywności; włączysz go ponownie w zakładce Actions.
- Strona pokazuje tylko krótkie zajawki; całe artykuły są u autorów.
