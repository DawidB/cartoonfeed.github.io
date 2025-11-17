# CartoonFeed - Baza Filmów Animowanych

Aplikacja React + TypeScript prezentująca top 10 najpopularniejszych filmów animowanych z darmowego Studio Ghibli API (Free Public APIs), hostowana na GitHub Pages.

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
- **Studio Ghibli API** (Free Public APIs) - źródło danych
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
│   ├── App.tsx                 # Główny komponent z logiką Studio Ghibli API
│   ├── App.css                 # Style aplikacji
│   ├── main.tsx                # Punkt wejścia
│   └── index.css               # Globalne style
├── vite.config.ts              # Konfiguracja Vite
├── package.json                # Zależności projektu
└── tsconfig.json               # Konfiguracja TypeScript
```

## 🎯 Następne kroki

1. Dodanie paginacji i obsługi większej liczby wyników
2. Filtry i sortowanie po gatunkach lub ocenach
3. Widok szczegółów filmu / modal
4. Testy jednostkowe logiki pobierania danych
5. Rozbudowana obsługa stanów błędów i skeletonów

## 📝 Licencja

Zobacz plik [LICENSE](LICENSE).
