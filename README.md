<div align="center">

<img src="mobile/assets/images/aoun-logo.png" alt="AOUN logo" width="180" />

# AOUN | عون

**Accessibility-informed place discovery in Riyadh**  
**لك في كل مكان عون**

King Saud University · College of Computer and Information Sciences  
**CSC 343 – Systems Analysis and Design**  
Academic Software Engineering Project

[English](#english) · [العربية](#arabic) · [Architecture](#system-architecture) · [Repository](#repository-structure) · [Setup](#getting-started)

</div>

---

<a id="english"></a>

## 1. Project overview

AOUN is a bilingual mobile application designed to help people with disabilities, older adults and their companions make better-informed decisions about visiting public places in Riyadh, Saudi Arabia.

Accessibility is not a single property: a venue with a wheelchair ramp may still lack Braille signage or visual alerts. AOUN brings structured facility information, location-based discovery and community contributions into one application. Its goal is to help users evaluate a venue against their individual needs before visiting, rather than assume a single accessibility label applies to everyone.

Developed for CSC 343 at King Saud University, AOUN demonstrates requirements-driven development, system analysis and design, layered application architecture, database integrity, access control, API integration and software testing.

### Core functionality

| Capability | What the current implementation provides |
| --- | --- |
| Place discovery | Arabic and English name/category search and filters for nine accessibility facilities. |
| Place details | Address, coordinates, facility availability, accessibility classification, available photos, ratings and reviews. |
| Nearby places | Device location or manually selected location, distance-ordered results and map/list presentation. |
| Personal accounts | Registration, sign-in, email confirmation/password recovery, profile and language preferences. |
| Favorites | Account-linked saved places. |
| Ratings and reviews | Members can create, edit or delete their own rating, optional review text and up to three photos. |
| Accessibility reports | Report incorrect, missing or outdated information; follow the status and administrator response. |
| Administration | Manage places and facilities, moderate reviews, review reports and suspend/reactivate member accounts. |
| Muawin (AOUN Assistant) | Natural-language accessibility queries, facility-based recommendations and place-specific questions using Gemini and database-backed results. |

### User roles

| Role | Access |
| --- | --- |
| Guest | Discover places, view public details and reviews, and use the assistant. |
| Active member | Guest capabilities plus personal favorites, reviews, photo attachments, reports and profile management. |
| Active administrator | Manage place information, report decisions, reviews and member account status. |

The application interface supports Arabic and English. The current assistant accepts Arabic, Saudi dialects and English requests through its intent-extraction prompt; its backend reply templates are currently Arabic.

---

<a id="arabic"></a>

## ٢. نبذة عن عون

عون تطبيق جوال ثنائي اللغة يساعد الأشخاص ذوي الإعاقة وكبار السن ومرافقيهم على اتخاذ قرارات أكثر وعيًا عند زيارة الأماكن العامة في مدينة الرياض. تختلف احتياجات الإتاحة من شخص لآخر؛ فقد يحتوي المكان على منحدر مناسب للكراسي المتحركة لكنه يفتقر إلى لوحات برايل أو التنبيهات المرئية.

يجمع عون معلومات المرافق المنظمة، والبحث بالموقع، وتجارب الزوار في منصة واحدة، ليتمكن المستخدم من تقييم مدى ملاءمة المكان لاحتياجاته قبل زيارته. طُوّر المشروع ضمن مقرر **CSC 343 – Systems Analysis and Design (تحليل وتصميم النظم)** في جامعة الملك سعود، ويطبق مفاهيم تحليل المتطلبات وتصميم الأنظمة وهندسة البرمجيات وقواعد البيانات والاختبار.

### الوظائف الرئيسية

| الوظيفة | الوصف |
| --- | --- |
| البحث والاستكشاف | البحث بالاسم والفئة بالعربية والإنجليزية والتصفية وفق تسعة مرافق للإتاحة. |
| تفاصيل المكان | عرض العنوان والإحداثيات والصور المتاحة وتصنيف الإتاحة والمرافق والتقييمات. |
| الأماكن القريبة | تحديد الموقع أو اختياره يدويًا وعرض الأماكن مرتبة بالمسافة على الخريطة والقائمة. |
| الحساب الشخصي | التسجيل والدخول وتأكيد البريد واستعادة كلمة المرور وتعديل الملف الشخصي واللغة. |
| المفضلة | حفظ الأماكن وربطها بحساب العضو. |
| التقييمات والمراجعات | إنشاء وتعديل وحذف التقييم الشخصي وإرفاق نص اختياري وما يصل إلى ثلاث صور. |
| البلاغات | الإبلاغ عن المعلومات الخاطئة أو الناقصة أو القديمة ومتابعة الحالة ورد المسؤول. |
| الإدارة | إدارة الأماكن والمرافق ومراجعة البلاغات والمحتوى وتعليق الحسابات أو إعادة تفعيلها. |
| معاون (مساعد عون) | فهم طلبات المستخدم باللغة الطبيعية، واقتراح الأماكن وفق المرافق المسجلة، والإجابة عن أسئلة الإتاحة. |

يمكن للزائر استكشاف الأماكن وقراءة المعلومات العامة واستخدام المساعد، بينما يستطيع العضو النشط حفظ الأماكن والمساهمة بالتقييمات والبلاغات. ويختص المسؤول النشط بإدارة البيانات ومراجعة المحتوى. واجهة التطبيق ثنائية اللغة، أما ردود المساعد الحالية فتُبنى من قوالب عربية في الباكند.

---

<a id="system-architecture"></a>

## 3. System architecture | البنية التقنية

AOUN uses a layered client–service–data architecture with two integration paths: the mobile client uses FastAPI for public discovery, assistant requests and secure photo processing; it also accesses Supabase directly for authentication and authorized account operations. PostgreSQL enforces access rules independently of the UI.

يعتمد عون على فصل واجهة المستخدم عن منطق الخدمات وطبقة البيانات. يتصل التطبيق بخدمة FastAPI للبحث والمساعد ومعالجة الصور، ويتصل بـ Supabase مباشرةً لتنفيذ عمليات الحساب المصرح بها، مع تطبيق الصلاحيات داخل قاعدة البيانات نفسها.

```mermaid
flowchart TD
    U["Guest / Member / Admin"] --> M["React Native + Expo Router"]
    M --> S["TypeScript service layer"]
    S -->|"Places, nearby, chat, photo processing"| F["FastAPI"]
    S -->|"Session and authorized operations"| A["Supabase Auth / Data API"]
    S -->|"Authorized photo upload"| ST["Supabase Storage"]
    A --> DB[("PostgreSQL / RLS / RPC")]
    F -->|"Search and details RPC"| DB
    F -->|"Structured intent extraction"| G["Gemini API"]
    F -->|"Verification and signed URLs"| ST
    DB -.->|"Attachment and access policies"| ST
```

### Technology stack | التقنيات المستخدمة

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Presentation | React Native 0.81 · React 19 · TypeScript · Expo SDK 54 · Expo Router | Mobile/web screens, navigation, localized UI |
| Maps | Expo Location · react-native-maps · Leaflet | Location and platform-specific maps |
| Backend | Python 3.12 · FastAPI · Uvicorn · httpx · Pydantic | HTTP endpoints, validation and external service integration |
| AI | Google Gen AI SDK · Gemini | Structured natural-language intent extraction |
| Authentication | Supabase Auth | Account sessions, email flows and identity |
| Data | PostgreSQL · Supabase RPC · Row-Level Security | Relational data, classification, queries and authorization |
| Images | Supabase Storage · Pillow | Photo storage, sanitization and controlled delivery |
| Quality | Python unittest · Node test runner · TypeScript · SQL · GitHub Actions | Automated regression checks and database verification |

## 4. Accessibility logic | منطق الإتاحة

### Facility model

| ID | Facility | المرفق |
| --- | --- | --- |
| 1 | Ramps | منحدرات |
| 2 | Elevators | مصاعد |
| 3 | Accessible restrooms | دورات مياه مهيأة |
| 4 | Designated accessible parking | مواقف مخصصة |
| 5 | Accessible entrances | مداخل مهيأة |
| 6 | Tactile paving | بلاط ملموس |
| 7 | Braille signage | لوحات برايل |
| 8 | Visual alerts | تنبيهات مرئية |
| 9 | Hearing loops | حلقات سمعية |

Each recorded facility is `available`, `unavailable` or `not_applicable`; an absent record appears as an unknown status. The database calculates a place-level classification from the proportion of available facilities among applicable facilities.

تُحسب درجة الإتاحة من نسبة المرافق المتوفرة إلى المرافق المنطبقة على المكان، مع استبعاد المرافق غير المنطبقة. إذا لم تكتمل بيانات المرافق التسعة أو لم ينطبق أي مرفق، يبقى التصنيف غير محدد.

```text
Accessibility ratio = available facilities / applicable facilities

Incomplete facility records or zero applicable facilities -> unknown
Ratio >= 0.70                                          -> accessible
0 < ratio < 0.70                                       -> partially_accessible
Ratio = 0                                              -> not_accessible
```

For example, if all nine facility states are recorded, two are not applicable and five of the remaining seven are available, the ratio is 5/7 ≈ 71.4%, classified as accessible. This is an application-specific information indicator, not a certification of universal accessibility or legal compliance.

**Example / مثال:** خمسة مرافق متوفرة من سبعة مرافق منطبقة تعطي نحو 71.4%، فيُصنف المكان مهيأً وفق قواعد التطبيق، دون أن يعني ذلك ملاءمته لجميع الأشخاص.

Implementation: [place discovery migration](supabase/migrations/20261123000100_place_discovery.sql).

### Search and proximity

Search matches place names and categories in both languages and requires **all** explicitly selected facilities to be available (AND semantics). The mobile search debounces text input and cancels obsolete requests. The nearby RPC uses the Haversine formula, with a spherical Earth approximation, to sort locations by straight-line distance in kilometers; this is not driving distance or an accessible navigation route.

يستخدم البحث شرط AND بين المرافق المحددة، فلا يظهر المكان إلا إذا توفرت جميعها. وتحسب دالة الأماكن القريبة المسافة التقريبية بين الإحداثيات باستخدام Haversine، وليس مسافة الطريق أو مدى إتاحته.

## 5. Muawin | معاون (AOUN Assistant)

**Muawin (معاون)** is AOUN’s AI accessibility assistant and visual character. The scalable robot avatar appears in the floating chat button, conversation header and assistant messages. The avatar reacts to pointer hover/keyboard focus and switches to a thinking expression during an active request, or an error expression when a request fails. Motion respects the system reduced-motion preference and can be disabled inside the chat; text statuses communicate the same information independently of animation. The interface introduces Muawin in Arabic or English according to the selected app language; the existing backend continues to return Arabic reply templates.

معاون هو المساعد الذكي والشخصية البصرية لتطبيق عون. تظهر شخصيته المتجهية في زر المحادثة ورأس المحادثة وبجانب ردوده. تتفاعل مع المؤشر والتركيز وتعرض تعبير التفكير أثناء الطلب، مع دعم تقليل الحركة وحالة نصية واضحة. وتظهر رسالة الترحيب حسب لغة التطبيق.

The assistant is a database-grounded AI feature, not an unrestricted chatbot. Gemini interprets the user's request into a structured Pydantic `SearchIntent`: intent, search term, facility IDs, accessibility profile and an optional fully-accessible-only filter. The backend validates the result, then uses database RPCs and deterministic reply construction instead of asking the model to invent place information.

يستخدم مساعد عون نموذج Gemini لفهم طلب المستخدم وتحويله إلى بنية بيانات محددة، ثم يتحقق الباكند من المدخلات ويستعلم من قاعدة بيانات عون. تُبنى الردود من النتائج الفعلية، بدل توليد معلومات عن الأماكن دون مصدر.

```mermaid
flowchart TD
    Q["Natural-language question"] --> C["POST /chat"]
    C --> V["Gemini + Pydantic SearchIntent"]
    V --> I{"Intent"}
    I -->|"search"| R["Query places and rank facility matches"]
    I -->|"place_question"| D["Retrieve place and facility details"]
    I -->|"clarify"| CL["Ask for clarification"]
    I -->|"out_of_scope"| O["Return scope guidance"]
    R --> B["Database-backed reply + place cards"]
    D --> B
    B --> UI["Assistant chat UI"]
    CL --> UI
    O --> UI
```

| Profile | Recommended facility IDs |
| --- | --- |
| Mobility / wheelchair users · الإعاقة الحركية | 1, 2, 3, 4, 5 |
| Visual impairment · الإعاقة البصرية | 6, 7 |
| Hearing impairment · الإعاقة السمعية | 8, 9 |
| Older adults · كبار السن | 1, 2, 3, 4, 5 |

Explicit facility requirements remain mandatory. For a profile-based search, the backend checks recommended facilities individually, scores matching venues by the number of those facilities available, and returns up to five ranked places (ordinary searches return up to ten). For specific place questions it distinguishes available, unavailable, unknown and not-applicable facilities.

For example, “أبي كوفي فيه رامب ومواقف” maps to category `Cafe` and required IDs `[1, 4]`. Recommendations depend on recorded facility information; the assistant is not a medical advisor or a real-time accessibility guarantee.

Implementation: [assistant.py](backend/assistant.py) · [chat endpoint](backend/main.py) · [mobile assistant service](mobile/services/assistant.ts) · [chat UI](mobile/ui/ChatWindow.tsx).

## 6. Data design and security | تصميم البيانات والأمان

The following conceptual ER diagram summarizes the main domain relationships. It is not a full migration schema; see the SQL migrations for exact constraints, types and policies.

يوضح المخطط العلاقات الأساسية بين كيانات النظام، بينما تحتوي ملفات migrations على التفاصيل الدقيقة للمفاتيح والقيود والصلاحيات.

```mermaid
erDiagram
    CATEGORIES ||--o{ PLACES : classifies
    PLACES ||--o{ PLACE_FACILITIES : contains
    FACILITIES ||--o{ PLACE_FACILITIES : defines
    PROFILES ||--o{ FAVORITES : saves
    PLACES ||--o{ FAVORITES : saved_as
    PROFILES ||--o{ RATINGS : writes
    PLACES ||--o{ RATINGS : receives
    PROFILES ||--o{ REPORTS : submits
    PLACES ||--o{ REPORTS : concerns
```

### Authentication and authorization

Supabase Auth establishes identity; PostgreSQL Row-Level Security (RLS), grants and database functions enforce permitted operations. Members have ownership-based access to their contributions, while active administrators have explicitly authorized moderation operations. Public review projections expose display information without exposing private account identifiers or emails. Suspending an account restricts member actions through database-side checks, not just hidden UI buttons.

يتحقق Supabase Auth من الهوية، وتحدد سياسات RLS والقيود داخل PostgreSQL الصفوف والعمليات التي يستطيع كل مستخدم الوصول إليها. تُحمى بيانات الحساب الخاصة، ولا تعتمد صلاحيات المسؤول على الواجهة وحدها.

### Secure review-photo lifecycle

Photo handling involves both database state and object storage, which are not one atomic transaction. AOUN uses staged validation and attachment, ownership checks and cleanup to reduce inconsistent states and protect published photos.

```mermaid
sequenceDiagram
    participant M as Mobile client
    participant F as FastAPI
    participant S as Private storage
    participant D as PostgreSQL
    M->>F: Prepare image with member session
    F->>D: Confirm rating ownership
    F-->>M: Sanitized bytes, key and proof
    M->>S: Upload prepared image
    M->>F: Verify uploaded object
    F->>S: Validate stored bytes
    F->>D: Record verification
    M->>D: Attach verified image keys
    Note over M,D: Conditional update detects conflicting edits
    M->>D: Retire removed keys
    M->>S: Remove retired objects
```

The implementation limits images to 5 MiB and 12 million pixels during server-side preparation and limits a rating to three photos in the mobile workflow. Pillow validates/re-encodes images; a server-generated proof ties the prepared content to its key. Published images are served via short-lived signed URLs after verification. Conditional attachment updates, retirement guards and a cleanup worker address concurrent edits, failed requests and orphaned objects.

تُفحص الصور وتُعاد معالجتها قبل الرفع، ويُتحقق من ملكية التقييم ومطابقة الصورة قبل ربطها به. تُستخدم روابط مؤقتة للعرض، وآليات للتحقق من التعارض وتنظيف الصور غير المرتبطة عند تعثر إحدى العمليات.

Implementation: [review_photos.py](backend/review_photos.py) · [reviewPhotoWorkflow.ts](mobile/ui/reviewPhotoWorkflow.ts) · [security migration](supabase/migrations/20261125000100_review_photo_security.sql).

### Report lifecycle | دورة حياة البلاغ

```mermaid
stateDiagram-v2
    [*] --> submitted
    submitted --> under_review
    submitted --> resolved
    submitted --> rejected
    under_review --> resolved
    under_review --> rejected
    resolved --> [*]
    rejected --> [*]
```

Reports record inaccurate, missing or outdated information. Administrators may review or directly resolve/reject a submitted report; terminal decisions cannot be reopened by the normal transition logic. Members can view the decision and administrator response. The mobile submission workflow also reconciles uncertain network outcomes before allowing a new submission.

يبدأ البلاغ بحالة submitted، ثم يُراجع أو يُحل أو يُرفض. الحالتان resolved وrejected نهائيتان. يعالج التطبيق كذلك حالات عدم التأكد من نجاح الإرسال بعد انقطاع الاتصال، للتحقق من العملية قبل تكرارها.

## 7. API overview | واجهات البرمجة

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/places?q=...&facility=1&facility=2` | Search and facility filtering |
| GET | `/places/{place_id}` | Place details and public reviews |
| GET | `/nearby?latitude=...&longitude=...` | Distance-ordered places |
| POST | `/chat` | AI-assisted place discovery |
| POST | `/review-photos/{rating_id}/prepare` | Validate and prepare image |
| POST | `/review-photos/{rating_id}/verify` | Verify uploaded image |
| GET | `/review-photos/{rating_id}` | Controlled access to a published review photo |

Account, favorite, rating, report and administrative operations also use Supabase directly under database policies. FastAPI exposes interactive OpenAPI documentation at `/docs` when running locally.

تستخدم عمليات الحساب والمفضلة والتقييمات والبلاغات والإدارة واجهة Supabase وفق صلاحيات قاعدة البيانات، بينما يعرض FastAPI توثيقًا تفاعليًا لواجهاته عند تشغيله محليًا.

<a id="repository-structure"></a>

## 8. Repository structure | هيكل المستودع

The following tree groups the current tracked files by responsibility; individual screens, icons, generated lockfile entries and test cases are abbreviated for readability.

```text
AOUN-APP/
├── mobile/                         # Expo / React Native application
│   ├── app/                        # File-based routes and screens
│   │   ├── admin/                  # Places, reports, users, reviews
│   │   ├── auth/                   # Authentication callback
│   │   ├── live-places/            # Live place detail routes
│   │   ├── places/                 # Rating/report routes
│   │   ├── _layout.tsx             # Providers, router and chat bubble
│   │   ├── home.tsx, search.tsx, filters.tsx
│   │   ├── nearby.tsx, favorites.tsx, profile.tsx
│   │   └── ...                    # Account, onboarding and help screens
│   ├── auth/                       # Session and profile context
│   ├── favorites/                  # Favorite state and context
│   ├── components/                 # Shared page component
│   ├── services/                   # API and Supabase integration
│   │   ├── assistant.ts, places.ts, supabase.ts
│   │   ├── admin.ts, auth-links.ts, favorites.ts
│   │   └── reports.ts, reviews.ts, reviewPhotos.ts
│   ├── ui/                         # Reusable UI and feature workflows
│   │   ├── ChatBubble.tsx, ChatWindow.tsx
│   │   ├── PlaceSearch.tsx, PlaceDetails.tsx
│   │   ├── PlaceMap.tsx, PlaceMap.web.tsx
│   │   ├── ReviewForm.tsx, reviewPhotoWorkflow.ts
│   │   ├── reportSubmission.ts, language.ts
│   │   └── ...                    # Shared UI, validation and state helpers
│   ├── theme/                      # Color and style tokens
│   ├── assets/                     # Logo, images and SVG icons
│   ├── tests/                      # Node regression tests
│   ├── .env.example
│   ├── app.config.js, app.json
│   └── package.json, package-lock.json, tsconfig.json
├── backend/                        # Python service
│   ├── main.py                     # FastAPI endpoints
│   ├── assistant.py                # Gemini intent and database-based replies
│   ├── review_photos.py            # Image preparation, verification and signing
│   ├── photo_limits.py             # Signing limits
│   ├── review_photo_cleanup.py     # Cleanup worker
│   ├── tests/
│   ├── .env.example
│   └── requirements.txt
├── supabase/
│   ├── migrations/                 # Six ordered schema/policy migrations
│   ├── tests/                      # Discovery, accounts, admin and photo SQL
│   ├── config.toml
│   └── seed.sql                    # Development seed data
├── docs/                           # Setup, API, database, auth and team notes
├── .github/
│   ├── workflows/check.yml          # Automated team checks
│   ├── ci/                          # SQL fixtures and concurrency check
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── .gitignore
├── README.md                       # Canonical bilingual documentation
└── README.en.md                    # Compatibility link to English section
```

<a id="getting-started"></a>

## 9. Getting started | التشغيل المحلي

### Prerequisites

- Python 3.12, Node.js 22 (22.13 or newer in the 22.x series), npm and Git.
- A configured Supabase project, or Supabase CLI and Docker for local development.
- An Expo SDK 54-compatible client or emulator.
- A Gemini API key for the assistant; server-side photo secrets for the complete photo workflow.

### 1. Clone and configure the database

```bash
git clone https://github.com/gamaraljaliy/AOUN-APP.git
cd AOUN-APP
supabase start
```

For a hosted development project, follow [docs/setup.md](docs/setup.md) to link the project and apply migrations and optional development seed data. Avoid running reset commands against data you need to preserve.

### 2. Start the backend

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
# Configure .env before starting:
python -m uvicorn main:app --reload --host 0.0.0.0
```

### 3. Start the mobile client

In a second terminal, from the repository root:

```bash
cd mobile
npm ci
cp .env.example .env
# Configure .env before starting:
npm start
```

| Environment | API address for local backend |
| --- | --- |
| iOS simulator | `http://127.0.0.1:8000` |
| Android emulator | `http://10.0.2.2:8000` |
| Physical device | `http://<development-machine-LAN-IP>:8000` |

The physical device and development machine must be reachable on the same network. Configure the mobile Supabase URL to be reachable from the target device as well.

### Configuration | متغيرات البيئة

| File | Variable | Purpose |
| --- | --- | --- |
| backend/.env | `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Database API connection |
| backend/.env | `GEMINI_API_KEY`, `GEMINI_MODEL` | AI intent extraction (model configurable) |
| backend/.env | `SUPABASE_REVIEW_PHOTO_SECRET_KEY`, `REVIEW_PHOTO_VALIDATION_KEY` | Private photo verification and signing |
| backend/.env | `REVIEW_PHOTO_WEB_ORIGINS` | Optional trusted web origins for photo endpoints |
| mobile/.env | `EXPO_PUBLIC_API_URL` | FastAPI base URL |
| mobile/.env | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Client-side Supabase configuration |

Do not commit actual secrets or place privileged keys in `EXPO_PUBLIC_*` variables. See the [backend example](backend/.env.example) and [mobile example](mobile/.env.example).

للتشغيل، جهّز قاعدة Supabase، ثم اضبط متغيرات البيئة وشغّل الباكند وتطبيق Expo في نافذتين منفصلتين. احتفظ بمفاتيح Gemini والمفاتيح الخاصة بالصور في الخادم فقط، ولا ترفع ملفات الأسرار إلى GitHub.

## 10. Testing and quality assurance | الاختبار وضمان الجودة

| Scope | Evidence in repository |
| --- | --- |
| Backend | Place API and review-photo unittest suites |
| Mobile | TypeScript checks; auth links, favorites, reviews, reports and review-photo regression suites |
| Database | SQL tests for discovery, account permissions, administration and photo security |
| Concurrency | Dedicated CI script for review-photo attachment/deletion race conditions |
| Continuous integration | GitHub Actions backend tests, mobile type checking and auth tests, PostgreSQL migration/SQL tests and photo concurrency checks |

```bash
# Backend (from backend/)
python -m unittest discover -s tests

# Mobile (from mobile/)
npm run typecheck
npm run test:auth
npm run test:favorites
npm run test:reviews
npm run test:reports
npm run test:photos
```

The repository contains these checks; the current workflow runs only the mobile auth suite automatically alongside type checking, while the remaining mobile suites can be run locally. See [Team checks workflow](.github/workflows/check.yml) for the exact CI configuration. Presence of tests does not establish that a particular run passed or that production/device acceptance testing is complete.

يضم المشروع اختبارات للباكند والواجهة وقاعدة البيانات وحالات تعارض عمليات الصور. تُشغّل بعض الاختبارات آليًا عبر GitHub Actions، بينما يمكن تشغيل بقية اختبارات الواجهة محليًا. ولا يُعد وجود الاختبارات دليلًا بذاته على نجاح آخر تشغيل أو اكتمال اختبارات القبول.

## 11. Scope and limitations | النطاق والحدود

AOUN currently supports accessibility-informed discovery of recorded places in Riyadh. Facility records and user contributions may be incomplete or outdated; neither an accessibility label nor an AI suggestion guarantees a venue's suitability. Live venue conditions, accessible route navigation and formal compliance certification are outside the demonstrated implementation. Device-level screen reader, text scaling, performance and acceptance testing need separate evidence; no production deployment, audited accessibility conformance or quantitative performance results are asserted here.

يغطي عون الأماكن المسجلة في الرياض، وتعتمد دقة النتائج على البيانات المتاحة. لا يضمن التصنيف أو اقتراح المساعد الملاءمة الفعلية لكل مستخدم أو التغيرات اللحظية في المرافق. ولا يدّعي المشروع تقديم مسارات ملاحة مهيأة أو شهادة مطابقة رسمية، أو إثبات اكتمال اختبارات الأجهزة والأداء دون أدلة مستقلة.

## 12. Developer documentation | التوثيق الإضافي

| Resource | Contents |
| --- | --- |
| [Local setup](docs/setup.md) | Development environment and initial integration |
| [API contract](docs/api.md) | Original place discovery contract |
| [Database guide](docs/database.md) | Database, permissions and photo storage |
| [Authentication and administration](docs/auth-admin.md) | Account and administrator integration |
| [Mobile preview](docs/mobile-preview.md) | Earlier UI preview workflow; not the authoritative current feature list |
| [Team roadmap](docs/roadmap.md) | Earlier planning notes; not a current implementation-status report |
| [GitHub Actions](.github/workflows/check.yml) | Current CI definitions |

---

<div align="center">

**AOUN | عون**  
King Saud University · CSC 343 – Systems Analysis and Design

Designed to make accessibility information easier to discover, understand and use.

لك في كل مكان عون

</div>
