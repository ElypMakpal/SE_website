# Bolt prompt — Makpal's personal website (TSIS #01)

Copy everything below the line into Bolt.new as the FIRST prompt.
Save this exact text and Bolt's first result: the assignment (Task 4) requires them.

---

## ROLE AND GOAL

Build my personal website: a static, trilingual (Kazakh / Russian / English), responsive one-page site that I will upload to InfinityFree free hosting via File Manager/FTP.

## TECHNICAL REQUIREMENTS

- Plain **HTML5 + CSS3 + vanilla JavaScript** only. No React, no build step, no backend, no database, no npm packages. The output must work after uploading the files to the `htdocs` folder of InfinityFree.
- File structure:
  ```
  index.html
  404.html          (custom error page)
  .htaccess         (HTTPS redirect, 404, UTF-8)
  css/style.css
  js/i18n.js        (all texts in KZ / RU / EN)
  js/main.js        (language switching, menu, animations)
  images/           (latte-1.jpg … latte-6.jpg, mountains-1.jpg … mountains-3.jpg)
  README.md
  AGENTS.md
  ```
- `<meta charset="UTF-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Keep content separate from presentation: ALL visible text, button labels, alt texts, the page `<title>` and `<meta name="description">` must come from `js/i18n.js` using `data-i18n` attributes. No hard-coded text in HTML except the default fallback.
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>` with `id`s, `<footer>`, one `<h1>`, then `<h2>` per section.

## LANGUAGE SWITCHING

- Language switcher (KZ | RU | EN pill buttons) visible in the header on every screen size, including the mobile menu.
- Default language: Kazakh (`kk`). On switch: update all texts, `document.documentElement.lang` (`kk`, `ru`, `en`), the `<title>` and the meta description; mark the active button with `aria-pressed="true"`.
- Remember the choice in `localStorage` (wrapped in try/catch) and support `?lang=kk|ru|en` in the URL.
- Switching language must keep the visitor in the same section (do not scroll to top).

## DESIGN — "Strawberry Cream" palette

```css
:root {
  --bg: #F7F3EC;
  --surface: #FFFFFF;
  --strawberry-light: #FBEDEA;
  --strawberry-cream: #E9B7B0;
  --accent: #B33A4A;
  --accent-hover: #8F2C3A;
  --text: #2A1F22;
  --text-muted: #6B5A5E;
  --line: #EADFD6;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --radius-card: 14px;
}
```

- Cream background, white cards with 1px `--line` border and 14px radius, NO shadows, NO gradients. Minimalist, calm, lots of white space.
- Accent `#B33A4A` for buttons, links and the active menu item; hover `#8F2C3A`. Pale pinks (`#FBEDEA`, `#E9B7B0`) only for backgrounds and borders, never for text.
- Headings: Playfair Display; body: Inter (Google Fonts with `latin`, `cyrillic` and `cyrillic-ext` subsets so Kazakh letters ә ғ қ ң ө ұ ү һ і render correctly).
- Logo text "Makpal." with the dot in strawberry red. A small red dot also after each section heading.
- Pill-shaped buttons (border-radius 999px): primary filled red with white text, secondary outlined red.
- Soft fade-up animation when sections scroll into view (IntersectionObserver). Respect `prefers-reduced-motion: reduce` (no animations).
- Sticky header with navigation: About · Education · Courses · Projects · Hobbies · Contact. On mobile (< 768px) a hamburger menu with `aria-expanded`.
- Footer: dark chocolate background `#2A1F22`, cream text.
- Responsive: 1 column on mobile, cards in 2–3 columns on desktop. Test widths 360px, 768px, 1280px.

## ACCESSIBILITY

- All images have meaningful `alt` text in the current language.
- Visible focus styles for keyboard users (2px outline in accent color).
- Colour contrast at least WCAG AA (palette above already passes).
- "Skip to content" link at the top.
- Images use `loading="lazy"`, width/height set to avoid layout shift.
- If an image file is missing, hide the broken image gracefully (onerror) instead of showing a broken icon.

## PRIVACY RULES

- Do NOT add a phone number, home address, grades, GPA, exam scores or documents.
- No analytics, no tracking cookies, no external forms.
- Email shown as a `mailto:` link.
- Do NOT invent any facts, achievements, projects or testimonials. Use ONLY the content below. No lorem ipsum.

## SECTIONS AND CONTENT

Put every text below into `js/i18n.js` as an object `{ kk: {...}, ru: {...}, en: {...} }`.

### Page metadata

- title
  - EN: Makpal — Information Systems student at KBTU
  - RU: Макпал — студентка «Информационных систем» КБТУ
  - KZ: Макпал — ҚБТУ «Ақпараттық жүйелер» студенті
- description
  - EN: Personal website of Makpal, a third-year Information Systems student at KBTU from Aktau: education, courses, projects, hobbies and contacts.
  - RU: Личный сайт Макпал, студентки 3 курса «Информационных систем» КБТУ из Актау: учёба, предметы, проекты, хобби и контакты.
  - KZ: Ақтаудан шыққан ҚБТУ «Ақпараттық жүйелер» мамандығының 3-курс студенті Макпалдың жеке сайты: білімі, пәндері, жобалары, хоббиі және байланыс.

### Navigation labels

| key | EN | RU | KZ |
|---|---|---|---|
| about | About | Обо мне | Мен туралы |
| education | Education | Образование | Білім |
| courses | Courses | Предметы | Пәндер |
| projects | Projects | Проекты | Жобалар |
| hobbies | Hobbies | Хобби | Хобби |
| contact | Contact | Контакты | Байланыс |
| skip | Skip to content | Перейти к содержанию | Мазмұнға өту |
| menu | Menu | Меню | Мәзір |

### 1. Hero (top of page)

- small label: IS STUDENT · KBTU · BARISTA (same in all languages)
- h1
  - EN: Hi! I'm Makpal, a future data analyst
  - RU: Сәлем! Я Макпал, будущий аналитик данных
  - KZ: Сәлем! Мен Макпалмын, болашақ деректер талдаушысымын
- short text
  - EN: Third-year KBTU student from Aktau. I love databases, latte art, books and baking.
  - RU: Студентка 3 курса КБТУ из Актау. Люблю базы данных, латте-арт, книги и выпечку.
  - KZ: Ақтаудан шыққан ҚБТУ-дың 3-курс студентімін. Деректер қорын, латте-артты, кітап пен тәтті пісіруді жақсы көремін.
- buttons: "My projects" / "Мои проекты" / "Менің жобаларым" (→ #projects) and "Contact me" / "Связаться" / "Байланысу" (→ #contact)
- right side: decorative circle in `--strawberry-cream` with a coffee cup icon (inline SVG, no external icon library).

### 2. About me (#about)

- EN: Hi! I'm Makpal, a 20-year-old third-year Information Systems student at Kazakh-British Technical University (KBTU). I'm originally from Aktau, a city on the Caspian Sea coast. I enjoy building things with code, from small games to web projects, and on this site I share what I have learned, what I've built and where I'm heading next.
- RU: Привет! Меня зовут Макпал, мне 20 лет, я студентка 3 курса специальности «Информационные системы» в Казахстанско-Британском техническом университете (КБТУ). Я родом из Актау — города на берегу Каспийского моря. Мне нравится создавать что-то с помощью кода — от небольших игр до веб-проектов. На этом сайте я рассказываю, чему научилась, что уже сделала и к чему стремлюсь дальше.
- KZ: Сәлем! Менің атым Макпал, 20 жастамын, Қазақстан-Британ техникалық университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Мен Каспий теңізінің жағалауындағы Ақтау қаласынанмын. Маған кодтың көмегімен кішкентай ойындардан бастап веб-жобаларға дейін түрлі нәрселер жасаған ұнайды. Бұл сайтта не үйренгенімді, не жасағанымды және алдағы мақсаттарымды бөлісемін.

Show the two sub-blocks below side by side as two cards on desktop (stacked on mobile).

Sub-block "Extracurricular activities" / "Внеучебная деятельность" / "Сабақтан тыс іс-әрекет":
- Item 1 — work:
  - EN: **2025 – present · Barista at Qulpynai pastry shop**, part-time alongside my studies. For a year now I have been preparing coffee drinks, serving guests and working in a fast-paced team, which taught me time management and responsibility while studying full-time.
  - RU: **2025 – н.в. · Бариста в кондитерской Qulpynai**, параллельно с учёбой. Уже год готовлю кофейные напитки, обслуживаю гостей и работаю в команде в быстром темпе — это научило меня тайм-менеджменту и ответственности при очной учёбе.
  - KZ: **2025 – қазіргі уақыт · Qulpynai кондитерлік дүкенінде бариста**, оқумен қатар. Бір жылдан бері кофе сусындарын дайындаймын, қонақтарға қызмет көрсетемін және жылдам қарқынмен командада жұмыс істеймін — бұл маған күндізгі оқумен қатар уақытты жоспарлауды және жауапкершілікті үйретті.
- Item 2 — magazine team:
  - EN: **2026 · «Үнсіз үн» magazine team** — member of the 14-person team that created a magazine about Abai; I built its interactive word game.
  - RU: **2026 · Команда журнала «Үнсіз үн»** — участница команды из 14 человек, создавшей журнал об Абае; я сделала для него интерактивную игру в слова.
  - KZ: **2026 · «Үнсіз үн» журналының командасы** — Абай туралы журнал жасаған 14 адамдық команданың мүшесімін; журналға интерактивті сөз ойынын жасадым.

Sub-block "Achievements" / "Достижения" / "Жетістіктер":
- EN:
  - 2nd place, City Olympiad in Kazakh Language (6th grade, Aktau).
  - Turkish language: at Bilim-Innovation Lyceum I prepared for the Turkish language olympiad and took part in international online competitions.
- RU:
  - 2 место на городской олимпиаде по казахскому языку (6 класс, Актау).
  - Турецкий язык: в Билим-инновационном лицее готовилась к олимпиаде по турецкому языку и участвовала в международных онлайн-соревнованиях.
- KZ:
  - Қазақ тілі пәнінен қалалық олимпиаданың 2-орны (6-сынып, Ақтау).
  - Түрік тілі: Білім-инновация лицейінде түрік тілі олимпиадасына дайындалып, халықаралық онлайн жарыстарға қатыстым.

### 3. Education (#education) — vertical timeline, newest first

- EN:
  - **2024 – present** · Kazakh-British Technical University (KBTU), Almaty — Bachelor's in Information Systems, 3rd year. Admitted in 2024 based on Unified National Testing (UNT) results.
  - **2019 – 2024** · Bilim-Innovation Lyceum No. 3 for Gifted Girls, Atyrau.
  - **2013 – 2019** · Gymnasium No. 13, Aktau.
- RU:
  - **2024 – н.в.** · Казахстанско-Британский технический университет (КБТУ), Алматы — бакалавриат, «Информационные системы», 3 курс. Поступила в 2024 году по результатам ЕНТ.
  - **2019 – 2024** · Билим-инновационный лицей №3 для одарённых девочек, Атырау.
  - **2013 – 2019** · Гимназия №13, Актау.
- KZ:
  - **2024 – қазіргі уақыт** · Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы — бакалавриат, «Ақпараттық жүйелер», 3-курс. 2024 жылы ҰБТ нәтижесі бойынша түстім.
  - **2019 – 2024** · Дарынды қыздарға арналған №3 Білім-инновация лицейі, Атырау.
  - **2013 – 2019** · №13 гимназия, Ақтау.

Plans sub-block "Future plans" / "Планы на будущее" / "Болашақ жоспарлар":
- EN: I want to build my career in working with data. I plan to deepen my knowledge of databases and SQL and learn data analysis tools — Python, Excel and data visualisation — to become a data analyst or database specialist. My goal is to help companies make better decisions based on data. After my bachelor's degree, I want to keep learning and grow professionally in this field.
- RU: Я хочу строить карьеру в работе с данными. Планирую углубить знания в базах данных и SQL, освоить инструменты анализа данных — Python, Excel и визуализацию, — чтобы стать аналитиком данных или специалистом по базам данных. Моя цель — помогать компаниям принимать решения на основе данных. После бакалавриата хочу продолжать учиться и развиваться в этой сфере.
- KZ: Мен деректермен жұмыс саласында мансап құрғым келеді. Деректер қоры мен SQL бойынша білімімді тереңдетіп, деректерді талдау құралдарын — Python, Excel және визуализацияны меңгеріп, деректер талдаушысы немесе деректер қоры маманы болуды жоспарлаймын. Менің мақсатым — компанияларға деректерге негізделген шешім қабылдауға көмектесу. Бакалавриаттан кейін осы салада оқуды жалғастырып, кәсіби тұрғыда дамығым келеді.

### 4. Completed courses (#courses)

Section intro:
- EN: Selected courses I have completed at KBTU.
- RU: Избранные предметы, которые я прошла в КБТУ.
- KZ: ҚБТУ-да оқыған таңдаулы пәндерім.

Three groups as card grids. Group titles: "Programming and development" / "Программирование и разработка" / "Бағдарламалау және әзірлеу"; "Mathematics" / "Математика" / "Математика"; "Languages and humanities" / "Языки и гуманитарные предметы" / "Тілдер және гуманитарлық пәндер". Each card: course name + description in the current language. Do NOT show grades.

**Programming and development**

1. Programming Principles I · Принципы программирования I · Бағдарламалау негіздері I
   - EN: My first programming course, taught in C++. I learned variables, data types, conditions, loops, functions and arrays, and practised turning a problem into a step-by-step algorithm. This course gave me the foundation for all later programming subjects.
   - RU: Мой первый курс программирования на языке C++. Изучила переменные, типы данных, условия, циклы, функции и массивы, научилась превращать задачу в пошаговый алгоритм. Этот курс стал основой для всех следующих предметов по программированию.
   - KZ: C++ тілінде өткен алғашқы бағдарламалау курсым. Айнымалыларды, деректер типтерін, шарттарды, циклдерді, функциялар мен массивтерді үйрендім, есепті қадамдық алгоритмге айналдыруды меңгердім. Бұл курс кейінгі барлық бағдарламалау пәндерінің негізі болды.
2. Programming Principles II · Принципы программирования II · Бағдарламалау негіздері II
   - EN: Programming in Python: lists, dictionaries, strings, functions and working with files. In the second part of the course I used the Pygame library to build simple 2D games, working with graphics, keyboard input and the game loop.
   - RU: Программирование на Python: списки, словари, строки, функции и работа с файлами. Во второй части курса с помощью библиотеки Pygame создавала простые 2D-игры — работала с графикой, обработкой нажатий клавиш и игровым циклом.
   - KZ: Python тілінде бағдарламалау: тізімдер, сөздіктер, жолдар, функциялар және файлдармен жұмыс. Курстың екінші бөлігінде Pygame кітапханасы арқылы қарапайым 2D ойындар жасадым — графикамен, пернетақта оқиғаларымен және ойын циклімен жұмыс істедім.
3. Object-Oriented Programming and Design · Объектно-ориентированное программирование и дизайн · Объектіге бағытталған бағдарламалау және жобалау
   - EN: Object-oriented programming in Java using the Eclipse IDE. I worked with classes and objects, encapsulation, inheritance, polymorphism and interfaces, and learned to design a program as a set of connected classes instead of one long piece of code.
   - RU: Объектно-ориентированное программирование на Java в среде Eclipse. Работала с классами и объектами, инкапсуляцией, наследованием, полиморфизмом и интерфейсами. Научилась проектировать программу как набор связанных классов, а не как один длинный код.
   - KZ: Eclipse ортасында Java тілінде объектіге бағытталған бағдарламалау. Кластар мен объектілермен, инкапсуляция, мұрагерлік, полиморфизм және интерфейстермен жұмыс істедім. Бағдарламаны бір ұзын код емес, өзара байланысты кластар жиынтығы ретінде жобалауды үйрендім.
4. Algorithms and Data Structures · Алгоритмы и структуры данных · Алгоритмдер және деректер құрылымдары
   - EN: Implemented classic algorithms and data structures in C++ and Python: sorting and searching algorithms, stacks, queues, trees and graphs. I learned to compare solutions by their time complexity and choose the most efficient one for a task.
   - RU: Реализовывала классические алгоритмы и структуры данных на C++ и Python: сортировки, поиск, стеки, очереди, деревья и графы. Научилась сравнивать решения по сложности и выбирать наиболее эффективное для задачи.
   - KZ: C++ және Python тілдерінде классикалық алгоритмдер мен деректер құрылымдарын жүзеге асырдым: сұрыптау, іздеу, стек, кезек, ағаштар мен графтар. Шешімдерді күрделілігі бойынша салыстырып, есепке ең тиімдісін таңдауды үйрендім.
5. Databases · Базы данных · Деректер қоры
   - EN: Worked with PostgreSQL: designed tables and relationships between them, and wrote SQL queries to create, read, update and delete data, including JOINs and grouping. I also learned the basics of normalisation to keep data consistent.
   - RU: Работала с PostgreSQL: проектировала таблицы и связи между ними, писала SQL-запросы для создания, чтения, изменения и удаления данных, включая JOIN и группировку. Изучила основы нормализации, чтобы данные оставались согласованными.
   - KZ: PostgreSQL-мен жұмыс істедім: кестелер мен олардың арасындағы байланыстарды жобаладым, деректерді құру, оқу, өзгерту және жою үшін SQL сұраныстарын жаздым, соның ішінде JOIN және топтастыру. Деректердің тұтастығын сақтау үшін нормализация негіздерін үйрендім.
6. Computer Systems Architecture · Архитектура компьютерных систем · Компьютерлік жүйелер архитектурасы
   - EN: Studied how a computer works inside: the processor, memory, storage and input/output devices, and how they interact when a program runs. This helped me understand what happens "under the hood" of the code I write.
   - RU: Изучала внутреннее устройство компьютера: процессор, память, накопители, устройства ввода-вывода и то, как они взаимодействуют во время работы программы. Это помогло понять, что происходит «под капотом» кода, который я пишу.
   - KZ: Компьютердің ішкі құрылымын зерттедім: процессор, жад, сақтау құрылғылары, енгізу-шығару құрылғылары және бағдарлама орындалған кезде олардың өзара әрекеттесуі. Бұл менің жазған кодымның «ішінде» не болатынын түсінуге көмектесті.
7. AI: Fundamentals and Applications (Huawei AI) · Искусственный интеллект: основы и применение (на базе Huawei AI) · Жасанды интеллект: негіздері және қолданылуы (Huawei AI негізінде)
   - EN: An introduction to artificial intelligence based on the Huawei AI programme. I learned the main ideas of machine learning, how models are trained on data, the basics of neural networks and where AI is used in real life.
   - RU: Введение в искусственный интеллект на базе программы Huawei AI. Изучила основные идеи машинного обучения, то, как модели обучаются на данных, основы нейронных сетей и примеры применения ИИ в реальной жизни.
   - KZ: Huawei AI бағдарламасы негізіндегі жасанды интеллектке кіріспе. Машиналық оқытудың негізгі идеяларын, модельдердің деректер арқылы қалай үйретілетінін, нейрондық желілердің негіздерін және ЖИ-дің нақты өмірде қолданылуын үйрендім.

**Mathematics**

8. Calculus 1 & 2 · Исчисление 1 и 2 · Математикалық талдау 1 және 2
   - EN: A two-part course in higher mathematics: limits, derivatives, integrals and trigonometric functions. I solved problems by hand and learned how these tools describe change, area and motion.
   - RU: Двухсеместровый курс высшей математики: пределы, производные, интегралы и тригонометрические функции. Решала задачи вручную и поняла, как эти инструменты описывают изменение, площадь и движение.
   - KZ: Екі семестрлік жоғары математика курсы: шектер, туындылар, интегралдар және тригонометриялық функциялар. Есептерді қолмен шығардым және бұл құралдардың өзгерісті, ауданды және қозғалысты қалай сипаттайтынын түсіндім.
9. Linear Algebra for Engineers · Линейная алгебра для инженеров · Инженерлерге арналған сызықтық алгебра
   - EN: Mostly focused on matrices: addition and multiplication, determinants, inverse matrices and solving systems of linear equations. Linear algebra is also the mathematical basis of computer graphics and machine learning.
   - RU: В основном работа с матрицами: сложение и умножение, определители, обратные матрицы и решение систем линейных уравнений. Линейная алгебра — математическая основа компьютерной графики и машинного обучения.
   - KZ: Негізінен матрицалармен жұмыс: қосу және көбейту, анықтауыштар, кері матрицалар және сызықтық теңдеулер жүйесін шешу. Сызықтық алгебра — компьютерлік графика мен машиналық оқытудың математикалық негізі.
10. Discrete Structures · Дискретные структуры · Дискретті құрылымдар
    - EN: The mathematics behind computer science: types of trees and graphs, their properties and formulas. I learned to solve graph and tree problems by hand, which later helped me in Algorithms and Data Structures.
    - RU: Математика, на которой строится информатика: виды деревьев и графов, их свойства и формулы. Научилась решать задачи на графы и деревья вручную — это потом помогло на курсе алгоритмов и структур данных.
    - KZ: Информатиканың математикалық негізі: ағаштар мен графтардың түрлері, қасиеттері және формулалары. Графтар мен ағаштарға арналған есептерді қолмен шығаруды үйрендім — бұл кейін алгоритмдер курсында көмектесті.
11. Statistics · Статистика · Статистика
    - EN: Practical statistics in Excel: calculating mean, variance and other measures with formulas, building tables and charts, and testing hypotheses using p-values. I learned how to draw conclusions from data instead of guessing.
    - RU: Практическая статистика в Excel: расчёт среднего, дисперсии и других показателей через формулы, построение таблиц и графиков, проверка гипотез с помощью p-value. Научилась делать выводы на основе данных, а не на глаз.
    - KZ: Excel-дегі практикалық статистика: формулалар арқылы орташа мәнді, дисперсияны және басқа көрсеткіштерді есептеу, кестелер мен диаграммалар құру, p-мәні арқылы гипотезаларды тексеру. Болжамға емес, деректерге сүйеніп қорытынды жасауды үйрендім.

**Languages and humanities** (simple chips, names only)

- Professional Kazakh (C2) · Профессиональный казахский язык (C2) · Кәсіби қазақ тілі (C2)
- English · Английский язык · Ағылшын тілі
- Russian · Русский язык · Орыс тілі
- History of Kazakhstan · История Казахстана · Қазақстан тарихы
- Socio-political knowledge module · Модуль социально-политических знаний · Әлеуметтік-саяси білім модулі

### 5. Projects (#projects) — cards

1. **Kesh — event ticket booking platform**
   Meta line: EN "Fundamentals of Information Systems · team project · fall 2026" / RU "Основы информационных систем · командный проект · осень 2026" / KZ "Ақпараттық жүйелер негіздері · командалық жоба · 2026 күз"
   - EN: Kesh is a web platform where users can browse upcoming events — concerts, performances and other evenings out — and book tickets online. As a team we built a fully working website and deployed it on Vercel. Features: an event catalogue with descriptions, dates, images and prices; venue pages with addresses and 2GIS map links; online booking with data stored in a database; and ticket transfer — if a buyer cannot attend, they can pass the ticket to another person, who receives it by email.
     **My role:** I filled the event catalogue and images, added venue addresses with 2GIS links, set up ticket pricing and kept the database up to date, and implemented the ticket transfer feature with email notification.
   - RU: Kesh — веб-платформа, где пользователи могут посмотреть ближайшие мероприятия — концерты, выступления и другие вечера — и забронировать билеты онлайн. Мы командой создали полностью рабочий сайт и опубликовали его на Vercel. Функции: каталог мероприятий с описанием, датами, фото и ценами; страницы площадок с адресами и ссылками на 2GIS; онлайн-бронирование с хранением данных в базе данных; передача билета — если покупатель не может прийти, он может переоформить билет на другого человека, и тот получит его на email.
     **Моя роль:** заполнила каталог мероприятий и изображения, добавила адреса площадок со ссылками на 2GIS, настроила цены на билеты и обновляла базу данных, реализовала передачу билета с уведомлением по email.
   - KZ: Kesh — пайдаланушылар алдағы іс-шараларды — концерттер, қойылымдар және басқа кештерді — қарап, билетті онлайн брондай алатын веб-платформа. Командамен толық жұмыс істейтін сайт жасап, оны Vercel-де жарияладық. Мүмкіндіктері: сипаттамасы, күні, суреттері және бағасы бар іс-шаралар каталогы; мекенжайы мен 2GIS сілтемесі бар өткізу орындарының беттері; деректер қорында сақталатын онлайн брондау; билетті беру — сатып алушы бара алмаса, билетті басқа адамға қайта рәсімдейді, ал ол билетті email арқылы алады.
     **Менің рөлім:** іс-шаралар каталогы мен суреттерді толтырдым, 2GIS сілтемелері бар мекенжайларды қостым, билет бағаларын белгілеп, деректер қорын жаңартып отырдым, email хабарламасы бар билетті беру функциясын жасадым.
   - Links (open in new tab with `rel="noopener noreferrer"`): Website → https://kesh-ruddy.vercel.app · GitHub → https://github.com/ayozzzn/ticket-booking-system

2. **«Үнсіз үн» — magazine about Abai**
   Meta line: EN "Abai Studies · team of 14 · fall 2026" / RU "Абаеведение · команда из 14 человек · осень 2026" / KZ "Абайтану · 14 адамнан тұратын команда · 2026 күз"
   - EN: A magazine about the life and legacy of Abai Kunanbayuly, created by a team of 14 students and successfully defended at the end of the course. For the magazine, I built an interactive word game about Abai on the vibe-coding platform Bolt.
   - RU: Журнал о жизни и наследии Абая Кунанбаева, созданный командой из 14 студентов и успешно защищённый на курсе. Для журнала я сделала интерактивную игру в слова об Абае на вайб-кодинг платформе Bolt.
   - KZ: Абай Құнанбайұлының өмірі мен мұрасы туралы 14 студенттен тұратын командамен жасалған және курста сәтті қорғалған журнал. Журнал үшін Bolt вайб-кодинг платформасында Абай туралы интерактивті сөз ойынын жасадым.
   - Link: Play the game / Играть / Ойнау → https://abai-alemi-word-game-f1rh.bolt.host

3. **To-do list web application**
   Meta line: EN "Web Development · team project" / RU "Веб-разработка · командный проект" / KZ "Веб-әзірлеу · командалық жоба"
   - EN: A team web application for managing daily tasks: users can add, complete and delete tasks. It was my first experience of building a website together with a team, and we successfully defended it.
   - RU: Командное веб-приложение для планирования дел: можно добавлять, отмечать выполненными и удалять задачи. Это был мой первый опыт создания сайта в команде, проект успешно защищён.
   - KZ: Күнделікті тапсырмаларды жоспарлауға арналған командалық веб-қосымша: тапсырмаларды қосуға, орындалды деп белгілеуге және жоюға болады. Бұл командамен сайт жасаудағы алғашқы тәжірибем болды, жоба сәтті қорғалды.

### 6. Hobbies (#hobbies)

1. **Latte art** · Латте-арт · Латте-арт
   - EN: I love making coffee and drawing latte art in milk foam. Each cup is a small creative challenge that needs patience, precision and practice.
   - RU: Я люблю готовить кофе и рисовать латте-арт на молочной пене. Каждая чашка — маленький творческий вызов, который требует терпения, точности и практики.
   - KZ: Кофе дайындап, сүт көбігіне латте-арт салғанды жақсы көремін. Әр кесе — шыдамдылықты, дәлдікті және тәжірибені қажет ететін кішкентай шығармашылық сынақ.
   - Gallery caption: "Here are some of my favourite latte art designs ☕" / "Вот некоторые из моих любимых рисунков ☕" / "Міне, менің ең сүйікті латте-арт суреттерім ☕"
   - Gallery: 6 images `images/latte-1.jpg` … `images/latte-6.jpg`, 3 columns on desktop, 2 on mobile, rounded 14px, square crop (object-fit: cover), background `--strawberry-light`. Alt: "Latte art drawn by Makpal" / "Латте-арт, нарисованный Макпал" / "Макпал салған латте-арт". Click opens a simple accessible lightbox (Esc closes, focus returns).

2. **Hiking in the mountains** · Походы в горы · Тауға шығу
   - EN: I love going to the mountains: fresh air, quiet and beautiful views help me rest after studying and work. I have already been to Karakungei, Terra Glade and Big Almaty Lake (BAO).
   - RU: Я люблю ходить в горы: свежий воздух, тишина и красивые виды помогают отдохнуть после учёбы и работы. Я уже побывала на Каракунгее, поляне Терра и Большом Алматинском озере (БАО).
   - KZ: Тауға шыққанды жақсы көремін: таза ауа, тыныштық және әдемі көріністер оқу мен жұмыстан кейін демалуға көмектеседі. Қаракүнгейде, Терра алаңқайында және Үлкен Алматы көлінде (БАО) болдым.
   - Gallery caption: "A few moments from my hikes 🏔️" / "Несколько моментов из моих походов 🏔️" / "Тауға шыққан сәттерімнің бірнешесі 🏔️"
   - Gallery: 3 images `images/mountains-1.jpg` … `mountains-3.jpg`, same style as latte gallery, with captions:
     - Karakungei / Каракунгей / Қаракүнгей
     - Terra Glade / Поляна Терра / Терра алаңқайы
     - Big Almaty Lake / Большое Алматинское озеро / Үлкен Алматы көлі

3. **Learning new things** · Учиться новому · Жаңа нәрсе үйрену
   - EN: My job as a barista constantly teaches me something new — from coffee-making techniques to working with people — and I enjoy that kind of everyday learning.
   - RU: Работа бариста постоянно учит меня чему-то новому — от техник приготовления кофе до общения с людьми, — и мне нравится учиться каждый день.
   - KZ: Бариста жұмысы маған кофе дайындау әдістерінен бастап адамдармен қарым-қатынасқа дейін үнемі жаңа нәрсе үйретеді, күн сайын үйренгенді ұнатамын.

4. **Reading** · Чтение · Кітап оқу
   - EN: I love the novels of Khaled Hosseini — my favourite is *A Thousand Splendid Suns*. I also enjoy books based on real events.
   - RU: Люблю романы Халеда Хоссейни — самый любимый «Тысяча сияющих солнц». Также люблю книги, основанные на реальных событиях.
   - KZ: Халед Хосейнидің романдарын жақсы көремін — ең сүйіктім «Мың жарқыраған күн». Сондай-ақ нақты оқиғаларға негізделген кітаптарды оқығанды ұнатамын.

5. **Films** · Фильмы · Фильмдер
   - EN: I like watching films based on true stories — real people's experiences inspire me and help me see the world differently. My favourite is *Ayla: The Daughter of War*.
   - RU: Люблю смотреть фильмы, основанные на реальных историях, — опыт реальных людей вдохновляет меня и помогает по-новому смотреть на мир. Мой любимый фильм — «Айла: Дочь войны».
   - KZ: Нақты оқиғаларға негізделген фильмдерді көргенді ұнатамын — шынайы адамдардың тағдыры мені шабыттандырып, әлемге басқаша қарауға көмектеседі. Ең сүйікті фильмім — «Айла: соғыс қызы».

6. **Baking** · Выпечка · Тәтті пісіру
   - EN: In my free time I love making sweets — cakes, pastries and other desserts.
   - RU: В свободное время люблю готовить сладости — торты, выпечку и другие десерты.
   - KZ: Бос уақытымда тәттілер дайындағанды жақсы көремін — торттар, тоқаштар және басқа десерттер.

Show hobbies 3–6 as small cards with simple inline SVG icons (lightbulb, book, film, cake).

### 7. Contact (#contact)

- Heading: "Contact me" / "Свяжитесь со мной" / "Менімен байланысыңыз"
- Text:
  - EN: Feel free to write to me about studies, projects or collaboration.
  - RU: Пишите мне по вопросам учёбы, проектов или сотрудничества.
  - KZ: Оқу, жобалар немесе ынтымақтастық бойынша жаза беріңіз.
- Links (buttons with icons):
  - Email → `mailto:yellipovva@gmail.com`
  - Telegram → https://t.me/mmaqpal (@mmaqpal)
  - GitHub → https://github.com/ElypMakpal
- Privacy statement (small text under contacts):
  - EN: This site contains only information I chose to share publicly. It does not collect personal data or use tracking cookies.
  - RU: На этом сайте только та информация, которой я решила поделиться публично. Сайт не собирает персональные данные и не использует отслеживающие cookie.
  - KZ: Бұл сайтта мен көпшілікке ашық бөлісуді таңдаған ақпарат қана бар. Сайт жеке деректерді жинамайды және бақылау cookie файлдарын қолданбайды.

### Footer

- "© 2026 Makpal" + email and Telegram in `--strawberry-cream` color.
- EN "Built with Bolt.new as a Software Engineering project at KBTU" / RU "Создано в Bolt.new как проект по Software Engineering в КБТУ" / KZ "ҚБТУ-дағы Software Engineering жобасы ретінде Bolt.new-те жасалған"

## 404 PAGE AND .htaccess

- `404.html` in the same Strawberry Cream style (same header logo, fonts and colours), using the saved language from localStorage (default Kazakh), with its own `lang` attribute and `<title>`:
  - Heading: EN "Page not found" / RU "Страница не найдена" / KZ "Бет табылмады"
  - Text: EN "The page you are looking for does not exist or has been moved." / RU "Страница, которую вы ищете, не существует или была перемещена." / KZ "Сіз іздеген бет жоқ немесе басқа жерге көшірілген."
  - Button: EN "Back to home" / RU "На главную" / KZ "Басты бетке оралу" → `/`
  - Small KZ | RU | EN switcher on this page too.
- `.htaccess` (InfinityFree uses Apache):
  ```
  AddDefaultCharset UTF-8
  ErrorDocument 404 /404.html
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  ```

## README.md and AGENTS.md

- **README.md**: project description, file structure, how to run locally (open index.html or `python -m http.server`), how to deploy to InfinityFree (upload contents to `htdocs` via File Manager or FTP), how to add/edit translations in `js/i18n.js`, credits/licenses (Playfair Display and Inter — SIL Open Font License; all photos — by Makpal).
- **AGENTS.md**: instructions for AI agents — scope (static trilingual personal site), commands (none, no build), conventions (all texts only in i18n.js with keys for kk/ru/en; semantic HTML; CSS variables; no frameworks; no tracking; no phone/address/grades), acceptance criteria (every text exists in 3 languages, language switch works on all sections, lang attribute updates, responsive at 360/768/1280px, no console errors, all images have alt).

## FINAL CHECK BEFORE YOU FINISH

- Every key in `i18n.js` exists in all three languages (kk, ru, en).
- No placeholder text, no lorem ipsum, no invented facts.
- No console errors; the page works when opened directly from the file system and from a web server.
- Required content present: intro + language selector, education (KBTU, major, schools), courses, achievements, extracurricular activities, hobbies, projects, future plans, contacts + privacy statement.
- 404.html and .htaccess exist; 404 page is translated in all three languages.
