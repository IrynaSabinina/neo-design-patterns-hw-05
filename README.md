# neo-design-patterns-hw-05

# 📂 CLI Утиліта для аналізу директорій

**Мета:** інструмент для аналізу файлової системи з використанням патернів **Facade** та **Adapter**.  
Утиліта обходить вибрану директорію, збирає статистику та формує звіт у форматі **JSON**, **CSV** або **XML**.

---

## 🚀 Можливості

- Рекурсивний обхід директорії
- Підрахунок:
  - Загальної кількості файлів
  - Кількості вкладених папок
  - Загального розміру файлів (байти)
  - Статистики за розширенням файлів
- Формування звіту у вибраному форматі
- Збереження звіту у папку `reports/` з часовою міткою в імені

---

## 🏗 Архітектура

У проекті використано **два структурних патерни**:

### 1. **Facade**

- **AnalyzerFacade** — низькорівневий фасад, координує аналіз і форматування звіту.
- **ReportManager** — високорівневий фасад, керує життєвим циклом: вибір адаптера, генерація, збереження, обробка помилок.

### 2. **Adapter**

- Єдиний інтерфейс **ReportAdapter** для всіх форматів виводу.
- Реалізації:
  - `JsonReportAdapter` — JSON
  - `CsvReportAdapter` — CSV
  - `XmlReportAdapter` — XML

---

## 📂 Структура проєкту

── DirectoryReport.ts # Інтерфейс звіту
├── DirectoryAnalyzer.ts # Аналіз директорій
├── ReportAdapter.ts # Інтерфейс адаптера
├── JsonReportAdapter.ts # Адаптер JSON
├── CsvReportAdapter.ts # Адаптер CSV
├── XmlReportAdapter.ts # Адаптер XML
├── AnalyzerFacade.ts # Низькорівневий фасад
├── ReportManager.ts # Високорівневий фасад
├── main.ts # Точка входу
├── reports/ # Папка для збереження звітів
└── README.md # Опис проєкт

---

## ⚙️ Встановлення

1. Ініціалізуйте проект:

```bash
npm init -y
```

2. Встановіть залежності:

```bash
npm install --save-dev typescript ts-node @types/node
```

3. Ініціалізуйте TypeScript:

```bash
npx tsc --init
```

4. Мінімальна конфігурація tsconfig.json:

```bash
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
    }
}
```

---

## Запуск

```bash
npx ts-node main.ts <шлях_до_директорії> <формат>
```

- <шлях*до*директорії> — папка для аналізу (за замовчуванням ".")

- <формат> — json, csv або xml (за замовчуванням json)

---

## Приклади:

```bash
# Аналіз поточної папки у JSON
npx ts-node main.ts .

# Аналіз іншої папки у XML
npx ts-node main.ts ./test-folder xml

# Аналіз іншої папки у CSV
npx ts-node main.ts ./test-folder csv
```

## Результат

Після запуску звіт буде збережено у папці reports/ з іменем:
``bash
report-2025-08-12T14-25-48-339Z.json
report-2025-08-12T14-25-48-339Z.xml
report-2025-08-12T14-25-48-339Z.csv

```

```
