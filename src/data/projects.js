export const projects = [
    {
        id: 1,
        slug: "predictiq-forecasting-system",
        title: "PredictIQ: Cloud-Based Financial Forecasting for SMEs",
        summary: "A cloud-based cash flow forecasting system for small and medium enterprises, built on the MERN stack and deployed serverlessly on AWS. Delivers OLS regression-based forecasts, automated liquidity alerts and GDPR-compliant data controls.",
        image: "predictiq.jpg",
        imageBg: "#1a1b1f",
        stack: ["React", "Node.js", "Express", "MongoDB Atlas", "AWS Amplify", "AWS Lambda", "Serverless Framework", "JStat", "JWT", "bcrypt", "Jest", "GitHub Actions"],
        github: [
            {label: "Frontend", url: "https://github.com/Zohaib-software/PredictIQ-frontend"},
            {label:"Backend", url: "https://github.com/Zohaib-software/PredictIQ-backend"}
        ],
        demo: "https://predict-iq.zgflips.com/",
        demoVideoId: "",
        documents: [
            { label: "Final Year Project Report", file: "predictiq-report.pdf" },
            { label: "Project Presentation", file: "PredictIQ_Presentation.pptx" }
        ],
        highlights: [
            "OLS regression-based 30, 60 and 90 day net cash flow forecasting",
            "Automated liquidity risk alerts triggered by threshold breaches",
            "Real-time dashboard with KPI cards, expense volatility and a correlation heatmap",
            "GDPR-compliant consent management, data export and account deletion",
            "Security across multiple layers: bcrypt password hashing, JWT authentication, YUP input validation, NoSQL injection prevention and TLS encryption",
            "Achieved under 5% MAPE on evaluation data, exceeding the 80% accuracy target",
            "Built solo across 32 sprints using a Solo Scrum methodology",
            "Test-Driven Development enforced through a GitHub Actions CI/CD pipeline that blocks deployment on failing tests",
            "Validated through Jest unit/integration testing, Postman API testing and a six-participant pilot test"
        ],
        features: [
            "OLS regression forecasting engine for cash flow prediction",
            "Automated liquidity risk alert system",
            "GDPR consent, export and deletion controls",
            "Manual transaction entry, added after pilot testing showed CSV re-upload was too slow for single entries"
        ],
        challenges: [
            "Evaluation accuracy was measured on synthetic data generated with Faker.js, since real SME financial records were not available, meaning the results are encouraging but not yet proven on real business data",
            "The forecasting model does not yet account for seasonality or autocorrelation, which limits accuracy for businesses with seasonal revenue patterns",
            "Balancing a serverless architecture with statistical computation that AWS Lambda was not originally built for",
            "One of the two optional objectives, API-level model selection and runtime benchmarking, was not completed by the project deadline"
        ],
        learnings: [
            "How to apply and evaluate a statistical forecasting model (OLS regression) against real accuracy metrics like MAPE, MAE and RMSE",
            "Running a solo Test-Driven Development workflow enforced through CI/CD",
            "Implementing layered security in a production system: password hashing, JWT auth, input validation and injection prevention",
            "Designing for GDPR compliance from the ground up rather than adding it after the fact",
            "Running and acting on pilot user testing, including making a real design change based on feedback"
        ],
        futureFeatures: [
            "Validating the model against real, anonymised SME transaction data instead of synthetic data",
            "Adding ARIMA forecasting via a Python microservice to handle seasonality, offered as a selectable alternative to the current model",
            "Multi-tenancy support so accountants and financial advisors could manage multiple client accounts"
        ],
        futureChallenges: [
            "Sourcing real SME data to validate the model under proper data protection agreements",
            "Integrating a Python-based ARIMA service into an otherwise all-JavaScript serverless stack"
        ],
        futureLearnings: [
            "Working with real, messier financial data rather than synthetic datasets",
            "Cross-language service integration within a serverless architecture"
        ]
    },
    {
        id: 2,
        slug: "music-review-platform",
        title: "Music Album Review Platform",
        summary: "A full-stack RESTful API and web platform for reviewing albums and tracks, built with Symfony and PHP. Consumes MusicBrainz, iTunes and Last.fm for metadata, artwork and audio previews.",
        image: "music-review-platform.png",
        imageBg: "#1a1a24",
        stack: ["PHP", "Symfony", "Doctrine ORM", "Twig", "FOSRestBundle", "FOSOAuthServerBundle", "JMSSerializerBundle", "NelmioApiDocBundle", "Guzzle", "OAuth 2.0"],
        github: [{ label: "GitHub Repository", url: "https://github.com/Zohaib-software/Album-reviewer" }],
        demo: "",
        demoVideoId: "https://www.loom.com/share/598ca42c7b8b488497709519cdc420a3",
        documents: [
            { label: "API Documentation & Report", file: "music-api-documentation.pdf" }
        ],
        highlights: [
            "RESTful JSON API for managing albums, tracks, genres and reviews, versioned under /api/v1",
            "OAuth 2.0 authentication with password grant and refresh token rotation, public read access and protected write access",
            "Consistent JSEND-style response envelope across every endpoint, distinguishing client errors (error) from server errors (fail)",
            "Full HTTP caching implementation: ETags, Cache-Control, conditional requests via If-None-Match and If-Modified-Since, and 304 Not Modified support",
            "Per-endpoint rate limiting: 60 requests per minute on reads, 10 per minute on writes, 10 per hour on deletes",
            "Consumes three third-party APIs: MusicBrainz for music metadata and cover art, the iTunes Search API for audio previews, and Last.fm for artist context",
            "Interactive Swagger documentation auto-generated from the codebase using NelmioApiDocBundle",
            "RFC-compliant error handling, including RFC 7231 content negotiation (406 on non-JSON Accept headers) and RFC 8288 pagination links"
        ],
        features: [
            "Album, track, genre and review CRUD with role-based permissions",
            "MusicBrainz-powered autocomplete and metadata import when creating reviews",
            "iTunes audio preview links surfaced on track pages",
            "Last.fm artist biography and related-artist context on album and track pages"
        ],
        challenges: [
            "Designing reviews as sub-resources of albums and tracks rather than a flat resource, since a review cannot exist independently of its parent",
            "Keeping response caching accurate per resource type, since reviews, albums, tracks and genres all needed different cache durations based on how often they change",
            "Integrating three separate third-party APIs (MusicBrainz, iTunes, Last.fm) with different authentication requirements and response shapes",
            "Choosing OAuth 2.0 over JWT or API keys, since JWT would need custom server-side revocation logic and API keys offer no refresh mechanism"
        ],
        learnings: [
            "Building a REST API that satisfies all of Fielding's REST constraints: uniform interface, statelessness, cacheability, client-server separation and layered system",
            "Implementing OAuth 2.0 token issuing, refreshing and revocation using FOSOAuthServerBundle",
            "Designing a consistent API response envelope (JSEND) so consumers get predictable responses regardless of endpoint",
            "Evaluating REST against alternative paradigms like GraphQL and gRPC and articulating why REST fit this use case best"
        ],
        futureFeatures: [
            "PATCH support for partial updates, since PUT currently requires every field on every update",
            "Full HATEOAS implementation linking related resources, not just a self link",
            "Search and filtering on list endpoints, such as filtering reviews by rating or genre",
            "A user-scoped reviews endpoint so consumers do not need to filter the global review feed client-side"
        ],
        futureChallenges: [
            "Adding a dedicated updatedAt timestamp to improve cache invalidation accuracy",
            "Extending HATEOAS without overcomplicating the response shape for existing consumers"
        ],
        futureLearnings: [
            "Deeper HATEOAS and hypermedia API design",
            "Query-based filtering patterns that stay compatible with HTTP caching"
        ]
    },
    {
        id: 3,
        slug: "android-chemistry-game",
        title: "Chemistry Lab",
        summary: "A single-activity Android game teaching chemistry through two modes: a structured lab-style mixing mode and a fast-paced arcade reflex mode. Built in Kotlin with no third-party libraries.",
        image: "chemistry-lab.png",
        imageBg: "#e3999f",
        stack: ["Kotlin", "Android Studio", "Navigation Component", "ConstraintLayout", "SharedPreferences"],
        github: [{ label: "GitHub Repository", url: "https://github.com/Zohaib-software/ChemistryLab" }],
        demo: "",
        demoVideoId: "XlsqFnRhiBQ",
        documents: [
            { label: "Project Report", file: "chemistry-lab-report.docx" }
        ],
        highlights: [
            "Single-activity architecture with a single NavHostFragment, using the Navigation Component for compile-time-validated navigation",
            "Two contrasting game modes: Lab Mode for deliberate experimentation, Catch Elements for time-pressured reflex-based learning",
            "Dynamic, data-driven UI generation for Lab Mode, with element buttons built programmatically from a central data source",
            "Custom real-time game loop in Catch Elements Mode using Handler and Runnable, with collision detection via bounding-box calculations",
            "Optional gyroscope input for movement control, with runtime detection of sensor availability",
            "Settings (sound, vibration, gyroscope) persisted across sessions using SharedPreferences",
            "Built entirely with Kotlin data classes and enums for type safety, no third-party libraries used",
            "Defensive coding throughout: view binding cleared in onDestroyView, sensor listeners unregistered on lifecycle transitions, guard clauses preventing UI updates on detached fragments"
        ],
        features: [
            "Lab Mode: combine chemical elements and observe reactions, order-agnostic matching so outcomes reflect real chemistry",
            "Catch Elements Mode: falling-element reflex game with level-based difficulty progression",
            "How to Play overlay with animated, tabbed instructions for both modes"
        ],
        challenges: [
            "Managing game state across pausing, resuming and interruption by quizzes or overlays without breaking scoring",
            "Implementing a real-time game loop and collision detection without any external game engine or library",
            "Balancing two very different interaction models (deliberate Lab Mode vs time-pressured Catch Elements) within one coherent app",
            "Handling Android's lifecycle-driven execution model, a significant shift from the linear execution model of desktop Java applications"
        ],
        learnings: [
            "Single-activity architecture and the Android Navigation Component",
            "Building a custom real-time game loop using Handler and Runnable",
            "Working with device sensors (gyroscope) and persisting user settings with SharedPreferences",
            "Writing defensive, lifecycle-aware Android code to prevent memory leaks and runtime crashes",
            "Applying Kotlin idioms (data classes, enums, null safety, collection operations) in a real application rather than as a Java substitute"
        ],
        futureFeatures: [
            "Persistent or remote storage for chemical reaction and quiz content, replacing the current in-memory data structures",
            "Adjustable text sizes and alternative control schemes for improved accessibility",
            "A broader range of educational content delivered dynamically rather than hardcoded"
        ],
        futureChallenges: [
            "Introducing persistent storage without disrupting the app's current simple state management",
            "Expanding accessibility support across a wider range of devices and user needs"
        ],
        futureLearnings: [
            "Local or remote data persistence patterns on Android",
            "Accessibility-focused mobile UI design"
        ]
    },
    {
        id: 4,
        slug: "ios-physics-game",
        title: "Nuclear Decay",
        summary: "A physics-based iOS game teaching Key Stage 4 radiation physics through consequence-driven gameplay. Players intercept radioactive particles using the correct shielding material before impact.",
        image: "nuclear-decay.png",
        imageBg: "#0f1424",
        stack: ["Swift", "UIKit", "SpriteKit", "CoreMotion"],
        github: [{ label: "GitHub Repository", url: "https://github.com/Zohaib-software/NuclearDecay" }],
        demo: "",
        demoVideoId: "nJLiuLom5Ec",
        documents: [
            { label: "Project Report", file: "nuclear-decay-report.pdf" }
        ],
        highlights: [
            "Teaches KS4 radiation physics (alpha, beta, gamma) by mapping each radiation type to its correct shielding material: paper, aluminium, lead",
            "Four distinct input mechanisms: swipe to start, tap to select shield, long-press with a progress ring for gamma blocking, and tilt-based shield control via CoreMotion",
            "Real physics-based particle interception using SKPhysicsContactDelegate for tilt mode collision detection",
            "CMMotionManager sampled at 60Hz with dead-zone filtering and low-pass smoothing for responsive tilt controls",
            "Between-round fact cards and a post-failure quiz redemption system reinforcing the physics content at the point of failure",
            "Centralised Theme system driving consistent colours and typography across both the UIKit and SpriteKit layers",
            "File-based score persistence via FileManager, with a leaderboard supporting period filtering and pagination",
            "Clean MVC separation despite SpriteKit's default architectural constraints, achieved through dedicated persistence, audio and settings components"
        ],
        features: [
            "Six radiation-blocking rounds per level, with particle speed and simultaneous target count increasing each round",
            "Dual control modes: manual button-based shield selection or accelerometer-driven tilt control",
            "Haptic feedback distinguishing correct blocks, completed gamma holds, and lost lives",
            "Leaderboard with period filtering, built on flat file persistence rather than a database"
        ],
        challenges: [
            "Working within SpriteKit's SKScene, which conflates node hierarchy and game lifecycle by design, requiring delegation to separate persistence, audio and settings",
            "Passing state (score, lives, round number, session flags) across every scene transition explicitly through typed initialisers rather than shared mutable state",
            "Reconciling two different collision detection approaches: SKAction completion callbacks in manual mode versus SKPhysicsContactDelegate in tilt mode",
            "Comparing the iOS build against an equivalent Android version, where SpriteKit's built-in scene graph and physics engine had no first-party Android equivalent"
        ],
        learnings: [
            "MVC architecture and delegation patterns within SpriteKit and UIKit",
            "Real-time physics and collision detection using SKPhysicsContactDelegate",
            "Accelerometer integration and signal smoothing using CMMotionManager",
            "File-based persistence with FileManager, including building a paginated, filterable leaderboard from flat text files",
            "How platform idiom (iOS vs Android) shapes architectural decisions as much as raw technical constraints do"
        ],
        futureFeatures: [
            "Weighted random particle spawning reflecting real decay probabilities, rather than a uniform random distribution",
            "Adaptive fact cards prioritising the particle types a player blocked incorrectly",
            "Unified collision detection across both control modes under SKPhysicsContactDelegate",
            "Dynamic Type and VoiceOver support for accessibility"
        ],
        futureChallenges: [
            "Refactoring button-mode collision detection onto physics-based contact without breaking existing gameplay feel",
            "Adding accessibility support without disrupting SpriteKit's fixed-size Theme-driven text rendering"
        ],
        futureLearnings: [
            "Weighted probability modelling for more scientifically accurate gameplay",
            "Accessibility APIs within SpriteKit-based games"
        ]
    },
    {
        id: 5,
        slug: "weatherwizard",
        title: "WeatherWizard",
        summary: "A JavaFX desktop app teaching KS1/KS2 weather science by dressing a character for changing conditions. Children set the weather and temperature, drag an outfit onto Bob, and learn how rain, snow and seasons actually work.",
        image: "weatherwizard.png",
        imageBg: "#8ecae6",
        stack: ["Java", "JavaFX", "Maven", "MVC"],
        github: [{ label: "GitHub Repository", url: "https://github.com/Zohaib-software/WeatherWizard" }],
        demo: "",
        demoVideoId: "https://www.loom.com/share/b66ade0b7a894a01ae4d533405955d4d",
        documents: [
            { label: "Project Report", file: "weatherwizard-report.docx" }
        ],
        highlights: [
            "Educational dressing game for KS1/KS2 science: match Bob's outfit to weather and temperature to score points",
            "MVC architecture with WeatherController coordinating a shared WeatherDataModel and a Canvas-based WeatherView",
            "Four design patterns used together: Factory Method for outfit objects, Observer for drag-and-drop outfit changes, and Singleton for weather state, image caches and season sentences",
            "Custom scene-level drag-and-drop onto a Canvas character, because outfits are drawn images rather than JavaFX nodes with built-in DND",
            "Temperature and weather are coupled: rain at or below 0°C turns to snow, and snow above 0°C reverts to the previous weather",
            "Season cycling with educational sentences and seasonal icons, plus weather-specific sound effects that stop the previous clip before playing a new one",
            "Outfit checking against temperature and precipitation rules, with dialogue feedback, a progress bar, and a guard against scoring the same combination twice",
            "Maven project targeting Java 11, launched through the JavaFX Maven plugin"
        ],
        features: [
            "Drag-and-drop hot, cold, rainy and moderate outfits onto Bob",
            "Interactive temperature slider with live label updates",
            "Sunny, rainy, cloudy and snowy weather buttons with matching icons and sounds",
            "Season cycling (Spring, Summer, Autumn, Winter) with seasonal icons and teaching sentences",
            "Check Outfit scoring with progress and character dialogue"
        ],
        challenges: [
            "Implementing drag-and-drop against Canvas-drawn outfits rather than JavaFX nodes, which meant hit-testing in scene coordinates on mouse press, drag and release",
            "Coupling temperature to precipitation so rain and snow transitions felt physically consistent without fighting the player's weather-button choices",
            "Stopping players from farming points by checking the same outfit, weather and temperature combination repeatedly",
            "Keeping image loading cheap so switching outfits did not reload assets from disk on every drop"
        ],
        learnings: [
            "Applying MVC, Factory, Singleton and Observer together in a small JavaFX application rather than as isolated textbook examples",
            "Building custom input handling on top of JavaFX's scene graph and Canvas",
            "Encoding simple domain rules (temperature thresholds, precipitation type) so the game can teach them rather than just display them",
            "Structuring a desktop Java project with Maven and the JavaFX plugin"
        ],
        futureFeatures: [
            "A wider range of weather types and outfits, including wind and mixed conditions",
            "Difficulty modes that randomise weather and temperature instead of leaving full control to the player",
            "Persisting high scores between sessions"
        ],
        futureChallenges: [
            "Moving from a single shared singleton model to a more testable, injectable state object",
            "Adding persistence without complicating the current in-memory game loop"
        ],
        futureLearnings: [
            "Automated UI testing for JavaFX drag-and-drop interactions",
            "Accessibility for a canvas-heavy educational interface"
        ]
    },
    {
        id: 6,
        slug: "ecobuddy",
        title: "EcoBuddy",
        summary: "A PHP MVC web app for discovering eco-friendly facilities on an interactive Leaflet map. Users search, browse and review listings; managers add, edit and remove facilities from an admin dashboard. Built with AJAX, JSON and SQLite.",
        image: "ecobuddy.png",
        imageBg: "#000000",
        stack: ["PHP", "SQLite", "PDO", "JavaScript", "AJAX", "Leaflet", "HTML", "CSS"],
        github: [{ label: "GitHub Repository", url: "https://github.com/Zohaib-software/EcoBuddy" }],
        demo: "",
        demoVideoId: "https://www.loom.com/share/838aa2ba6e074fa48b9ef0ff844b6fb0",
        documents: [
            { label: "Project Report", file: "ecobuddy-report.docx" }
        ],
        highlights: [
            "PHP MVC app for finding eco-friendly facilities, with a searchable Leaflet map and a paginated browse table",
            "SQLite accessed through a Singleton PDO connection and a DAO layer for facilities, categories, reviews and users",
            "Live AJAX search returning JSON, with query sanitisation, a 50-character limit, rejection of LIKE-only wildcard queries, and debounced input",
            "Pagination at five records per page on both the browse table and search results",
            "Role-based access: managers can create, edit and delete listings; logged-in users can leave review comments",
            "CSRF tokens on review submissions, HttpOnly, Secure and SameSite session cookies, prepared statements, and HTML escaping in dynamically rendered tables",
            "Leaflet markers stay linked to a sidebar facility list, so clicking a listing focuses its pin and vice versa",
            "A User DAO already implements password_verify() against hashed passwords, though the login controller still used plaintext comparison at this stage of the assignment"
        ],
        features: [
            "Interactive map of eco facilities with latitude/longitude markers",
            "Keyword and category search across the facility catalogue",
            "Paginated browse table with live AJAX updates",
            "Manager dashboard for adding, editing and deleting facilities",
            "Logged-in review comments on individual facilities"
        ],
        challenges: [
            "Keeping map markers, the sidebar list and the paginated table in sync when search results change over AJAX",
            "Enforcing manager-only routes while still letting ordinary users log in to leave reviews",
            "Sanitising search input so SQL LIKE wildcards could not be used to dump the whole catalogue",
            "Password hashing was implemented in the User DAO but not wired into the login controller, which still compared plaintext for the assignment stage"
        ],
        learnings: [
            "Structuring a PHP app as MVC with a Singleton database and DAO models rather than mixing SQL into views",
            "Using AJAX and JSON so search and pagination do not require full page reloads",
            "Layering CSRF protection, session cookie flags, prepared statements and output escaping rather than treating security as a single check",
            "Integrating Leaflet into a server-rendered PHP front end"
        ],
        futureFeatures: [
            "Switching login to password_verify() and storing only hashed passwords",
            "Per-user reviews instead of a single status comment per facility",
            "Geolocation so the map can centre on the visitor and sort facilities by distance"
        ],
        futureChallenges: [
            "Migrating from SQLite to a multi-user database if the app were deployed beyond coursework",
            "Adding facility images, which the table currently shows as a placeholder"
        ],
        futureLearnings: [
            "Proper password hashing and session regeneration on login",
            "Geospatial queries for nearby facilities"
        ]
    }
];