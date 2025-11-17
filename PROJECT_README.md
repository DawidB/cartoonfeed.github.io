# CartoonFeed - Baza Filmów Animowanych

Aplikacja React + TypeScript wyświetlająca bazę filmów animowanych z TMDB API, hostowana na GitHub Pages.

## 🚀 Uruchomienie projektu

```bash
# Instalacja zależności
npm install

# Uruchomienie serwera deweloperskiego
npm run dev

# Budowanie projektu
npm run build

# Podgląd zbudowanej wersji
npm run preview
```

## 📦 Stack technologiczny

- **React 19** - UI framework
- **TypeScript** - typowanie
- **Vite** - narzędzie budowania
- **GitHub Pages** - hosting
- **GitHub Actions** - automatyczne wdrożenie

## 🔄 Wdrożenie

Projekt automatycznie wdraża się na GitHub Pages przy każdym push do gałęzi `main` dzięki GitHub Actions (`.github/workflows/deploy.yml`).

### Konfiguracja GitHub Pages

1. Przejdź do ustawień repozytorium (Settings)
2. W sekcji "Pages" wybierz:
   - Source: **GitHub Actions**
3. Po pierwszym push workflow automatycznie zbuduje i wdroży aplikację

## 📁 Struktura projektu

```
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── App.tsx                 # Główny komponent aplikacji
│   ├── App.css                 # Style aplikacji
│   ├── main.tsx                # Punkt wejścia
│   └── index.css               # Globalne style
├── vite.config.ts              # Konfiguracja Vite
├── package.json                # Zależności projektu
└── tsconfig.json               # Konfiguracja TypeScript
```

## 🎯 Następne kroki

1. Integracja z TMDB API
2. Implementacja siatki kart filmów
3. Dodanie paginacji
4. Filtry i sortowanie
5. Responsywny design

## 📝 Licencja

Zobacz plik [LICENSE](LICENSE).
