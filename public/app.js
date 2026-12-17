const LOCALES = ["az", "en", "ru", "tr"];
const PLATFORMS = ["PC", "Android", "iOS", "PS1", "PS2", "PS3", "PS4", "PS5"];
const MAX_IMAGE_UPLOAD_BYTES = 4 * 1024 * 1024;
const initialLocale = LOCALES.includes(location.pathname.split("/").filter(Boolean)[0])
  ? location.pathname.split("/").filter(Boolean)[0]
  : "az";
document.documentElement.lang = initialLocale;
const PLATFORM_ART = {
  PC: "/images/platforms/pc.jpeg",
  Android: "/images/platforms/android.jpeg",
  iOS: "/images/platforms/ios.jpeg",
  PS1: "/images/platforms/ps1.jpeg",
  PS2: "/images/platforms/ps2.jpeg",
  PS3: "/images/platforms/ps3.jpeg",
  PS4: "/images/platforms/ps4.jpeg",
  PS5: "/images/platforms/ps5.jpeg"
};
window.Tawk_API = window.Tawk_API || {};
window.Tawk_API.autoStart = true;
window.Tawk_API.customStyle = { zIndex: 900 };
window.__oyuntapOpenChat = false;
window.Tawk_API.onLoad = function () {
  setTawkLocale(initialLocale);
  if (window.__oyuntapOpenChat) {
    window.__oyuntapOpenChat = false;
    window.Tawk_API.start({ showWidget: true });
  }
};
window.Tawk_LoadStart = new Date();
const tawkScript = document.createElement("script");
tawkScript.async = true;
tawkScript.src = "https://embed.tawk.to/6b21970952c90443ef8c3f7a/1k9tjbvse";
tawkScript.charset = "UTF-8";
tawkScript.setAttribute("crossorigin", "*");
document.head.append(tawkScript);

const PLATFORM_META = {
  PC: "▣", Android: "◉", iOS: "◌",
  PS1: "◈", PS2: "◈", PS3: "◈", PS4: "◈", PS5: "◈"
};
const I18N = {
  az: {
    navHome: "Ana səhifə", navPc: "PC", navAndroid: "Android", navIos: "iOS", navPlaystation: "PlayStation", navEditorial: "Jurnal",
    languageLabel: "Dil", footerNav: "Aşağı menyu", breadcrumb: "Naviqasiya yolu", loading: "Yüklənir",
    introSubtitle: "OYUN DÜNYANI KƏŞF ET",
    homeSummary: "Oyun kataloqunu gözdən keçir, platformanı seç, oyunçu rəylərini və bələdçiləri oxu.",
    heroContext: "Oyun kataloqu, platforma seçimi, oyunçu rəyləri və bələdçilər — hamısı bir yerdə.",
    chatWithUs: "Canlı dəstək", coverAlt: "oyununun üz qabığı",
    previous: "Əvvəlki", next: "Növbəti", previousSlide: "Əvvəlki banner", nextSlide: "Növbəti banner", slide: "Banner",
    search: "Oyun axtar", searchPlaceholder: "Ad, platforma və ya janr axtar...",
    viewGame: "Oyuna bax", explore: "Kəşf et", newReleases: "YENİ ƏLAVƏ OLUNANLAR",
    popular: "POPULYAR OYUNLAR", pcGames: "PC OYUNLARI", androidGames: "ANDROID OYUNLARI",
    iosGames: "iOS OYUNLARI", playstationGames: "PLAYSTATION OYUNLARI", viewAll: "Hamısına bax",
    platforms: "Platformalar", allGames: "Bütün oyunlar", results: "Axtarış nəticələri",
    noResults: "Bu axtarışa uyğun oyun tapılmadı.", emptySearchHint: "Axtarış sözünü və ya seçilmiş filtrləri dəyişin.", clearFilters: "Axtarış və filtrləri sıfırla", sort: "Sırala", sortPopular: "Populyar",
    sortName: "Ada görə", sortNewest: "Ən yenilər", sortRating: "Ən yüksək reytinq", filterPlatform: "Bütün platformalar",
    filterGenre: "Bütün janrlar", about: "Haqqımızda", contact: "Əlaqə", privacy: "Məxfilik",
    terms: "İstifadə şərtləri", dmca: "DMCA / Müəllif hüquqları", cookies: "Kuki siyasəti", admin: "Admin", copyright: "Oyun dünyan, bir klik uzaqda.",
    genre: "Janr", selectGenre: "Janr seçin", fileSize: "Oyun ölçüsü", versionLabel: "Versiya", imagePreviewError: "Şəkil açıla bilmədi. Linki yoxlayın.", releaseDate: "Buraxılış tarixi", screenshots: "Ekran görüntüləri", gameMedia: "Oyun videosu və şəkillər",
    requirements: "Sistem tələbləri", download: "Yükləmə", downloadButton: "Yüklə", noDownloads: "Yükləmə linkləri hələ əlavə edilməyib.",
    reportBrokenLink: "Link işləmir?", confirmLinkReport: "Bu yükləmə linkinin işləmədiyini bildirmək istəyirsiniz?",
    reportSent: "Bildiriş göndərildi. Təşəkkür edirik.", reportAlreadySent: "Bu link barədə açıq bildiriş artıq göndərilib.",
    reportSubmitted: "Bildirildi", reportResolved: "Bildiriş həll edildi.",
    noLinkReports: "Açıq bildiriş yoxdur.", loadingLinkReports: "Bildirişlər yüklənir.",
    resolveReport: "Həll edildi", refreshLinkReports: "Yenilə",
    noDescription: "Bu oyun üçün qısa təsvir mövcud deyil.", notFound: "Oyun tapılmadı.",
    searchCount: "oyun tapıldı", playNow: "Kəşf etməyə başla", scrollHint: "Dünyanı kəşf et",
    menu: "Menyu", signIn: "Adminə giriş", emailLabel: "Admin Gmail ünvanı", passwordLabel: "Şifrə",
    signInButton: "Daxil ol", adminEmailHint: "Yalnız əvvəlcədən təyin edilmiş admin e-poçtu ilə giriş mümkündür.",
    adminTitle: "Nəzarət mərkəzi", games: "Oyunlar", banners: "Bannerlər",
    homepage: "Ana səhifə", linkReports: "Link bildirişləri", reviews: "Müştəri rəyləri", siteSettings: "Sayt ayarları", signOut: "Çıxış",
    addGame: "Oyun əlavə et", editGame: "Oyunu redaktə et", title: "Ad", slug: "URL adı",
    platformsLabel: "Platformalar", genreLabel: "Janr", year: "İl", release: "Buraxılış tarixi",
    cover: "Örtük şəkli URL-i", hero: "Banner şəkli URL-i", developerLabel: "Tərtibatçı", publisherLabel: "Naşir", screenshotsLabel: "Ekran görüntüləri (hər sətirdə URL)",
    trailer: "Video URL-i (YouTube, MP4 və ya WebM)", requirementsLabel: "Sistem tələbləri", minimumRequirements: "Minimum tələblər", recommendedRequirements: "Tövsiyə olunan tələblər",
    downloadsLabel: "Yükləmə linkləri (hər sətirdə bir URL)",
    featuredLabel: "Seçilmiş oyun", save: "Yadda saxla", cancel: "Ləğv et", delete: "Sil",
    noGamesAdmin: "Hələ oyun yoxdur.", descriptionFor: "Qısa təsvir", gameOverview: "Ətraflı ümumi baxış", gameplayDetails: "Oyun prosesi və xüsusiyyətlər", installationDetails: "Platforma və quraşdırma", faqDetails: "Sual | cavab formatında FAQ (hər sətirdə bir)", addBanner: "Banner əlavə et",
    bannerTitle: "Banner başlığı", bannerImage: "Banner şəkli URL-i", bannerDescription: "Banner təsviri",
    featuredGame: "Seçilmiş oyun", order: "Sıra", visible: "Görünsün", sectionOrder: "Bölmə sırası",
    logo: "Sayt loqosu", saved: "Yadda saxlanıldı.", confirmDelete: "Bu elementi silmək istəyirsiniz?",
    rating: "Reytinq", stars: "ulduz", reviewsCount: "rəy", noRatings: "Hələ reytinq yoxdur",
    leaveReview: "Rəy yaz", ratingPrompt: "Ulduz reytinqi seçin", ratingRequired: "Davam etmək üçün 1–5 ulduz seçin.",
    reviewName: "Adınız", reviewText: "Rəyiniz", submitReview: "Rəyi göndər",
    reviewModerationNote: "Rəyiniz admin yoxladıqdan sonra dərc olunacaq. Təsdiqləndikdə adınız hamıya görünəcək.",
    noReviews: "Hələ təsdiqlənmiş rəy yoxdur.", loadingReviews: "Rəylər yüklənir.",
    reviewLoadError: "Rəylər yüklənmədi. Səhifəni yeniləyin.", reviewSent: "Rəyiniz yoxlamaya göndərildi.",
    adminReply: "Admin cavabı", adminReviewProfile: "Rəy cavabı profili",
    adminReviewName: "Admin adı", adminReviewAvatar: "Admin profil şəklinin URL-i",
    reviewStatusPending: "Gözləyir", reviewStatusApproved: "Təsdiqlənib", reviewStatusRejected: "Rədd edilib",
    approveReview: "Yayımla", pendingReview: "Gözləməyə qaytar", rejectReview: "Rədd et",
    deleteReview: "Rəyi sil", saveReply: "Cavabı yadda saxla", replyPlaceholder: "Rəyə cavabınızı yazın...",
    noReviewsAdmin: "Rəy yoxdur.", refreshReviews: "Yenilə",
    reviewUpdated: "Rəy yeniləndi.", reviewDeleted: "Rəy silindi.",
    upload: "Şəkil yüklə", uploadHint: "JPG, PNG, WebP və ya AVIF · 4 MB-a qədər",
    imageTooLarge: "Şəkil 4 MB-dan böyük ola bilməz.",
    share: "Paylaş", copied: "Link kopyalandı", loadingError: "Məlumat yüklənmədi. Səhifəni yeniləyin.",
    sectionNoGames: "Bu platformada hələ oyun yoxdur.", mobileMenuClose: "Menyunu bağla",
    aboutText: "OyunTap oyunları kəşf etmək və platformalar üzrə kolleksiyaları nəzərdən keçirmək üçün yaradılmış oyun mağazasıdır.",
    contactText: "Əlaqə məlumatları sayt administratoru tərəfindən əlavə edildikdə burada görünəcək.",
    privacyText: "Oyun kataloqu və sayt ayarları Supabase-də saxlanılır. Admin girişi e-poçt və şifrə ilə, HttpOnly sessiya kukisi vasitəsilə qorunur. Tawk.to söhbətindən istifadə etdikdə mesajlarınız və texniki məlumatlarınız Tawk.to-nun məxfilik siyasətinə uyğun emal oluna bilər.",
    termsText: "OyunTap oyun kataloqu və admin tərəfindən əlavə edilmiş xarici yükləmə keçidlərini təqdim edir. Keçidlərin məzmunu və mövcudluğu müvafiq xidmətlərin məsuliyyətindədir.",
    contactEmail: "Əlaqə e-poçtu", instagramLink: "Instagram linki", tiktokLink: "TikTok linki", telegramLink: "Telegram linki"
  },
  en: {
    navHome: "Home", navPc: "PC", navAndroid: "Android", navIos: "iOS", navPlaystation: "PlayStation", navEditorial: "Journal",
    languageLabel: "Language", footerNav: "Footer navigation", breadcrumb: "Breadcrumb", loading: "Loading",
    introSubtitle: "DISCOVER YOUR NEXT GAME",
    homeSummary: "Browse the game catalog, choose a platform, and explore player reviews and guides.",
    heroContext: "Browse the game catalog, choose a platform, and read player reviews and guides.",
    chatWithUs: "Live support", coverAlt: "game cover art",
    previous: "Previous", next: "Next", previousSlide: "Previous banner", nextSlide: "Next banner", slide: "Slide",
    search: "Search games", searchPlaceholder: "Search by title, platform, or genre...",
    viewGame: "View game", explore: "Explore", newReleases: "NEW RELEASES",
    popular: "POPULAR GAMES", pcGames: "PC GAMES", androidGames: "ANDROID GAMES",
    iosGames: "iOS GAMES", playstationGames: "PLAYSTATION GAMES", viewAll: "View all",
    platforms: "Platforms", allGames: "All games", results: "Search results",
    noResults: "No games match this search.", emptySearchHint: "Try changing your search term or selected filters.", clearFilters: "Clear search and filters", sort: "Sort by", sortPopular: "Popular",
    sortName: "Name", sortNewest: "Newest", sortRating: "Highest rated", filterPlatform: "All platforms",
    filterGenre: "All genres", about: "About", contact: "Contact", privacy: "Privacy",
    terms: "Terms of service", dmca: "DMCA / Copyright", cookies: "Cookie policy", admin: "Admin", copyright: "Your next world is one click away.",
    genre: "Genre", selectGenre: "Choose a genre", fileSize: "Game size", versionLabel: "Version", imagePreviewError: "Image could not be opened. Check the URL.", releaseDate: "Release date", screenshots: "Screenshots", gameMedia: "Gameplay & screenshots",
    requirements: "System requirements", download: "Downloads", downloadButton: "Download", noDownloads: "No download links have been added yet.",
    reportBrokenLink: "Link not working?", confirmLinkReport: "Report that this download link is not working?",
    reportSent: "Report sent. Thank you.", reportAlreadySent: "An open report already exists for this link.",
    reportSubmitted: "Reported", reportResolved: "Report marked as resolved.",
    noLinkReports: "There are no open reports.", loadingLinkReports: "Loading reports.",
    resolveReport: "Resolve", refreshLinkReports: "Refresh",
    noDescription: "A short description is not available yet.", notFound: "Game not found.",
    searchCount: "games found", playNow: "Start exploring", scrollHint: "Discover your next world",
    menu: "Menu", signIn: "Admin sign in", emailLabel: "Admin Gmail address", passwordLabel: "Password",
    signInButton: "Sign in", adminEmailHint: "Only the configured admin email can access this panel.",
    adminTitle: "Control center", games: "Games", banners: "Banners",
    homepage: "Homepage", siteSettings: "Site settings", linkReports: "Link reports", reviews: "Customer reviews", signOut: "Sign out",
    addGame: "Add game", editGame: "Edit game", title: "Title", slug: "URL slug",
    platformsLabel: "Platforms", genreLabel: "Genre", year: "Year", release: "Release date",
    cover: "Cover image URL", hero: "Banner image URL", developerLabel: "Developer", publisherLabel: "Publisher", screenshotsLabel: "Screenshots (one URL per line)",
    trailer: "Video URL (YouTube, MP4, or WebM)", requirementsLabel: "System requirements", minimumRequirements: "Minimum requirements", recommendedRequirements: "Recommended requirements",
    downloadsLabel: "Download links (one URL per line)",
    featuredLabel: "Featured game", save: "Save changes", cancel: "Cancel", delete: "Delete",
    noGamesAdmin: "No games yet.", descriptionFor: "Short description", gameOverview: "Detailed overview", gameplayDetails: "Gameplay and features", installationDetails: "Platform and installation", faqDetails: "FAQs as Question | Answer (one per line)", addBanner: "Add banner",
    bannerTitle: "Banner title", bannerImage: "Banner image URL", bannerDescription: "Banner description",
    featuredGame: "Featured game", order: "Order", visible: "Visible", sectionOrder: "Section order",
    logo: "Site logo", saved: "Changes saved.", confirmDelete: "Delete this item?",
    rating: "Rating", stars: "stars", reviewsCount: "reviews", noRatings: "Not rated yet",
    leaveReview: "Write a review", ratingPrompt: "Choose a star rating", ratingRequired: "Choose 1–5 stars to continue.",
    reviewName: "Your name", reviewText: "Your review", submitReview: "Submit review",
    reviewModerationNote: "Your review will be published after admin approval. Your name will be public if approved.",
    noReviews: "No approved reviews yet.", loadingReviews: "Loading reviews.",
    reviewLoadError: "Reviews could not be loaded. Refresh the page.", reviewSent: "Your review was sent for approval.",
    adminReply: "Admin reply", adminReviewProfile: "Review reply profile",
    adminReviewName: "Admin display name", adminReviewAvatar: "Admin profile image URL",
    reviewStatusPending: "Pending", reviewStatusApproved: "Approved", reviewStatusRejected: "Rejected",
    approveReview: "Publish", pendingReview: "Return to pending", rejectReview: "Reject",
    deleteReview: "Delete review", saveReply: "Save reply", replyPlaceholder: "Write a reply to this review...",
    noReviewsAdmin: "No reviews found.", refreshReviews: "Refresh",
    reviewUpdated: "Review updated.", reviewDeleted: "Review deleted.",
    upload: "Upload image", uploadHint: "JPG, PNG, WebP, or AVIF · up to 4 MB",
    imageTooLarge: "The image must be 4 MB or smaller.",
    share: "Share", copied: "Link copied", loadingError: "Couldn't load the store. Refresh the page.",
    sectionNoGames: "No games on this platform yet.", mobileMenuClose: "Close menu",
    aboutText: "OyunTap is a game store built to help players discover games and browse collections across platforms.",
    contactText: "Contact details will appear here when the site administrator adds them.",
    privacyText: "The game catalog and site settings are stored in Supabase. Admin sign-in uses an email and password with an HttpOnly session cookie. If you use the Tawk.to chat, Tawk.to may process your messages and technical data under its privacy policy.",
    termsText: "OyunTap provides a game catalog and external download links supplied by the administrator. Link content and availability are managed by the respective services.",
    contactEmail: "Contact email", instagramLink: "Instagram link", tiktokLink: "TikTok link", telegramLink: "Telegram link"
  },
  ru: {
    navHome: "Главная", navPc: "ПК", navAndroid: "Android", navIos: "iOS", navPlaystation: "PlayStation", navEditorial: "Журнал",
    languageLabel: "Язык", footerNav: "Навигация в подвале", breadcrumb: "Навигация", loading: "Загрузка",
    introSubtitle: "ОТКРОЙ СЛЕДУЮЩУЮ ИГРУ",
    homeSummary: "Изучайте каталог игр, выбирайте платформу и читайте отзывы игроков и гайды.",
    heroContext: "Каталог игр, выбор платформы, отзывы игроков и гайды — всё в одном месте.",
    chatWithUs: "Поддержка", coverAlt: "обложка игры",
    previous: "Предыдущий", next: "Следующий", previousSlide: "Предыдущий баннер", nextSlide: "Следующий баннер", slide: "Слайд",
    search: "Поиск игр", searchPlaceholder: "Название, платформа или жанр...",
    viewGame: "Об игре", explore: "Открыть", newReleases: "НОВЫЕ ИГРЫ",
    popular: "ПОПУЛЯРНЫЕ ИГРЫ", pcGames: "ИГРЫ ДЛЯ ПК", androidGames: "ИГРЫ ДЛЯ ANDROID",
    iosGames: "ИГРЫ ДЛЯ iOS", playstationGames: "ИГРЫ PLAYSTATION", viewAll: "Все игры",
    platforms: "Платформы", allGames: "Все игры", results: "Результаты поиска",
    noResults: "По этому запросу игр не найдено.", emptySearchHint: "Измените поисковый запрос или выбранные фильтры.", clearFilters: "Сбросить поиск и фильтры", sort: "Сортировка", sortPopular: "Популярные",
    sortName: "По названию", sortNewest: "Сначала новые", sortRating: "Сначала с высоким рейтингом", filterPlatform: "Все платформы",
    filterGenre: "Все жанры", about: "О нас", contact: "Контакты", privacy: "Конфиденциальность",
    terms: "Условия использования", dmca: "DMCA / Авторские права", cookies: "Политика cookie", admin: "Админ", copyright: "Твой новый мир — в одном клике.",
    genre: "Жанр", selectGenre: "Выберите жанр", fileSize: "Размер игры", versionLabel: "Версия", imagePreviewError: "Не удалось открыть изображение. Проверьте ссылку.", releaseDate: "Дата выхода", screenshots: "Скриншоты", gameMedia: "Видео и изображения игры",
    requirements: "Системные требования", download: "Загрузка", downloadButton: "Скачать", noDownloads: "Ссылки для загрузки пока не добавлены.",
    reportBrokenLink: "Ссылка не работает?", confirmLinkReport: "Сообщить, что эта ссылка для загрузки не работает?",
    reportSent: "Жалоба отправлена. Спасибо.", reportAlreadySent: "Для этой ссылки уже есть открытая жалоба.",
    reportSubmitted: "Отправлено", reportResolved: "Жалоба отмечена как решённая.",
    noLinkReports: "Открытых жалоб нет.", loadingLinkReports: "Загрузка жалоб.",
    resolveReport: "Решено", refreshLinkReports: "Обновить",
    noDescription: "Краткое описание пока недоступно.", notFound: "Игра не найдена.",
    searchCount: "игр найдено", playNow: "Начать поиск", scrollHint: "Открой новый мир",
    menu: "Меню", signIn: "Вход администратора", emailLabel: "Gmail администратора", passwordLabel: "Пароль",
    signInButton: "Войти", adminEmailHint: "Доступ разрешён только с настроенного адреса администратора.",
    adminTitle: "Панель управления", games: "Игры", banners: "Баннеры",
    homepage: "Главная", siteSettings: "Настройки сайта", linkReports: "Жалобы на ссылки", reviews: "Отзывы клиентов", signOut: "Выйти",
    addGame: "Добавить игру", editGame: "Редактировать игру", title: "Название", slug: "URL",
    platformsLabel: "Платформы", genreLabel: "Жанр", year: "Год", release: "Дата выхода",
    cover: "URL обложки", hero: "URL баннера", developerLabel: "Разработчик", publisherLabel: "Издатель", screenshotsLabel: "Скриншоты (по одной ссылке в строке)",
    trailer: "Ссылка на видео (YouTube, MP4 или WebM)", requirementsLabel: "Системные требования", minimumRequirements: "Минимальные требования", recommendedRequirements: "Рекомендуемые требования",
    downloadsLabel: "Ссылки для загрузки (по одной ссылке в строке)",
    featuredLabel: "Рекомендуемая игра", save: "Сохранить", cancel: "Отмена", delete: "Удалить",
    noGamesAdmin: "Игр пока нет.", descriptionFor: "Краткое описание", gameOverview: "Подробный обзор", gameplayDetails: "Игровой процесс и особенности", installationDetails: "Платформы и установка", faqDetails: "Вопрос | ответ (по одному на строку)", addBanner: "Добавить баннер",
    bannerTitle: "Заголовок баннера", bannerImage: "URL изображения баннера", bannerDescription: "Описание баннера",
    featuredGame: "Рекомендуемая игра", order: "Порядок", visible: "Показывать", sectionOrder: "Порядок разделов",
    logo: "Логотип сайта", saved: "Изменения сохранены.", confirmDelete: "Удалить этот элемент?",
    rating: "Рейтинг", stars: "звёзд", reviewsCount: "отзывов", noRatings: "Пока нет оценок",
    leaveReview: "Оставить отзыв", ratingPrompt: "Выберите оценку", ratingRequired: "Выберите от 1 до 5 звёзд.",
    reviewName: "Ваше имя", reviewText: "Ваш отзыв", submitReview: "Отправить отзыв",
    reviewModerationNote: "Отзыв появится после проверки администратором. После публикации имя будет видно всем.",
    noReviews: "Пока нет одобренных отзывов.", loadingReviews: "Загрузка отзывов.",
    reviewLoadError: "Не удалось загрузить отзывы. Обновите страницу.", reviewSent: "Отзыв отправлен на проверку.",
    adminReply: "Ответ администратора", adminReviewProfile: "Профиль для ответов на отзывы",
    adminReviewName: "Имя администратора", adminReviewAvatar: "URL фото профиля администратора",
    reviewStatusPending: "На проверке", reviewStatusApproved: "Одобрен", reviewStatusRejected: "Отклонён",
    approveReview: "Опубликовать", pendingReview: "Вернуть на проверку", rejectReview: "Отклонить",
    deleteReview: "Удалить отзыв", saveReply: "Сохранить ответ", replyPlaceholder: "Напишите ответ на отзыв...",
    noReviewsAdmin: "Отзывы не найдены.", refreshReviews: "Обновить",
    reviewUpdated: "Отзыв обновлён.", reviewDeleted: "Отзыв удалён.",
    upload: "Загрузить изображение", uploadHint: "JPG, PNG, WebP или AVIF · до 4 МБ",
    imageTooLarge: "Размер изображения не должен превышать 4 МБ.",
    share: "Поделиться", copied: "Ссылка скопирована", loadingError: "Не удалось загрузить каталог. Обновите страницу.",
    sectionNoGames: "На этой платформе пока нет игр.", mobileMenuClose: "Закрыть меню",
    aboutText: "OyunTap — игровой магазин для поиска игр и просмотра коллекций на разных платформах.",
    contactText: "Контактные данные появятся здесь, когда администратор сайта добавит их.",
    privacyText: "Каталог игр и настройки сайта хранятся в Supabase. Для входа администратора используются электронная почта и пароль, а также HttpOnly cookie сессии. При использовании чата Tawk.to сервис может обрабатывать сообщения и технические данные в соответствии со своей политикой конфиденциальности.",
    termsText: "OyunTap предоставляет каталог игр и внешние ссылки для загрузки, добавленные администратором. Содержимое и доступность ссылок контролируются соответствующими сервисами.",
    contactEmail: "Контактная почта", instagramLink: "Ссылка Instagram", tiktokLink: "Ссылка TikTok", telegramLink: "Ссылка Telegram"
  },
  tr: {
    navHome: "Ana sayfa", navPc: "PC", navAndroid: "Android", navIos: "iOS", navPlaystation: "PlayStation", navEditorial: "Dergi",
    languageLabel: "Dil", footerNav: "Alt menü", breadcrumb: "Sayfa yolu", loading: "Yükleniyor",
    introSubtitle: "YENİ OYUNUNU KEŞFET",
    homeSummary: "Oyun kataloğunu incele, platformunu seç, oyuncu yorumlarını ve rehberleri oku.",
    heroContext: "Oyun kataloğu, platform seçimi, oyuncu yorumları ve rehberler — hepsi bir arada.",
    chatWithUs: "Canlı destek", coverAlt: "oyun kapak görseli",
    previous: "Önceki", next: "Sonraki", previousSlide: "Önceki banner", nextSlide: "Sonraki banner", slide: "Slayt",
    search: "Oyun ara", searchPlaceholder: "Ad, platform veya türe göre ara...",
    viewGame: "Oyuna göz at", explore: "Keşfet", newReleases: "YENİ EKLENENLER",
    popular: "POPÜLER OYUNLAR", pcGames: "PC OYUNLARI", androidGames: "ANDROID OYUNLARI",
    iosGames: "iOS OYUNLARI", playstationGames: "PLAYSTATION OYUNLARI", viewAll: "Tümünü gör",
    platforms: "Platformlar", allGames: "Tüm oyunlar", results: "Arama sonuçları",
    noResults: "Bu aramayla eşleşen oyun bulunamadı.", emptySearchHint: "Arama terimini veya seçili filtreleri değiştirmeyi deneyin.", clearFilters: "Aramayı ve filtreleri temizle", sort: "Sırala", sortPopular: "Popüler",
    sortName: "Ada göre", sortNewest: "En yeniler", sortRating: "En yüksek puan", filterPlatform: "Tüm platformlar",
    filterGenre: "Tüm türler", about: "Hakkımızda", contact: "İletişim", privacy: "Gizlilik",
    terms: "Kullanım koşulları", dmca: "DMCA / Telif hakkı", cookies: "Çerez politikası", admin: "Yönetici", copyright: "Yeni dünyan bir tık uzağında.",
    genre: "Tür", selectGenre: "Tür seçin", fileSize: "Oyun boyutu", versionLabel: "Sürüm", imagePreviewError: "Görsel açılamadı. Bağlantıyı kontrol edin.", releaseDate: "Çıkış tarihi", screenshots: "Ekran görüntüleri", gameMedia: "Oyun videosu ve görseller",
    requirements: "Sistem gereksinimleri", download: "İndir", downloadButton: "İndir", noDownloads: "Henüz indirme bağlantısı eklenmedi.",
    reportBrokenLink: "Bağlantı çalışmıyor mu?", confirmLinkReport: "Bu indirme bağlantısının çalışmadığını bildirmek istiyor musunuz?",
    reportSent: "Bildirim gönderildi. Teşekkürler.", reportAlreadySent: "Bu bağlantı için zaten açık bir bildirim var.",
    reportSubmitted: "Bildirildi", reportResolved: "Bildirim çözüldü olarak işaretlendi.",
    noLinkReports: "Açık bildirim yok.", loadingLinkReports: "Bildirimler yükleniyor.",
    resolveReport: "Çözüldü", refreshLinkReports: "Yenile",
    noDescription: "Henüz kısa bir açıklama yok.", notFound: "Oyun bulunamadı.",
    searchCount: "oyun bulundu", playNow: "Keşfetmeye başla", scrollHint: "Yeni dünyanı keşfet",
    menu: "Menü", signIn: "Yönetici girişi", emailLabel: "Yönetici Gmail adresi", passwordLabel: "Şifre",
    signInButton: "Giriş yap", adminEmailHint: "Panele yalnızca yapılandırılmış yönetici e-postası erişebilir.",
    adminTitle: "Yönetim merkezi", games: "Oyunlar", banners: "Bannerlar",
    homepage: "Ana sayfa", siteSettings: "Site ayarları", linkReports: "Bağlantı bildirimleri", reviews: "Müşteri yorumları", signOut: "Çıkış yap",
    addGame: "Oyun ekle", editGame: "Oyunu düzenle", title: "Ad", slug: "URL adı",
    platformsLabel: "Platformlar", genreLabel: "Tür", year: "Yıl", release: "Çıkış tarihi",
    cover: "Kapak görseli URL'si", hero: "Banner görseli URL'si", developerLabel: "Geliştirici", publisherLabel: "Yayıncı", screenshotsLabel: "Ekran görüntüleri (her satıra bir URL)",
    trailer: "Video URL'si (YouTube, MP4 veya WebM)", requirementsLabel: "Sistem gereksinimleri", minimumRequirements: "Minimum gereksinimler", recommendedRequirements: "Önerilen gereksinimler",
    downloadsLabel: "İndirme bağlantıları (her satıra bir URL)",
    featuredLabel: "Öne çıkan oyun", save: "Kaydet", cancel: "İptal", delete: "Sil",
    noGamesAdmin: "Henüz oyun yok.", descriptionFor: "Kısa açıklama", gameOverview: "Ayrıntılı genel bakış", gameplayDetails: "Oynanış ve özellikler", installationDetails: "Platform ve kurulum", faqDetails: "Soru | cevap biçiminde SSS (her satıra bir)", addBanner: "Banner ekle",
    bannerTitle: "Banner başlığı", bannerImage: "Banner görseli URL'si", bannerDescription: "Banner açıklaması",
    featuredGame: "Öne çıkan oyun", order: "Sıra", visible: "Görünür", sectionOrder: "Bölüm sırası",
    logo: "Site logosu", saved: "Değişiklikler kaydedildi.", confirmDelete: "Bu öğe silinsin mi?",
    rating: "Puan", stars: "yıldız", reviewsCount: "yorum", noRatings: "Henüz puan yok",
    leaveReview: "Yorum yaz", ratingPrompt: "Yıldız puanı seçin", ratingRequired: "Devam etmek için 1–5 yıldız seçin.",
    reviewName: "Adınız", reviewText: "Yorumunuz", submitReview: "Yorumu gönder",
    reviewModerationNote: "Yorumunuz yönetici onayından sonra yayımlanır. Onaylanırsa adınız herkese görünür.",
    noReviews: "Henüz onaylanmış yorum yok.", loadingReviews: "Yorumlar yükleniyor.",
    reviewLoadError: "Yorumlar yüklenemedi. Sayfayı yenileyin.", reviewSent: "Yorumunuz onaya gönderildi.",
    adminReply: "Yönetici yanıtı", adminReviewProfile: "Yorum yanıtı profili",
    adminReviewName: "Yönetici adı", adminReviewAvatar: "Yönetici profil görseli URL'si",
    reviewStatusPending: "Bekliyor", reviewStatusApproved: "Onaylandı", reviewStatusRejected: "Reddedildi",
    approveReview: "Yayımla", pendingReview: "Beklemeye al", rejectReview: "Reddet",
    deleteReview: "Yorumu sil", saveReply: "Yanıtı kaydet", replyPlaceholder: "Bu yoruma yanıt yazın...",
    noReviewsAdmin: "Yorum bulunamadı.", refreshReviews: "Yenile",
    reviewUpdated: "Yorum güncellendi.", reviewDeleted: "Yorum silindi.",
    upload: "Görsel yükle", uploadHint: "JPG, PNG, WebP veya AVIF · en fazla 4 MB",
    imageTooLarge: "Görsel 4 MB'tan büyük olamaz.",
    share: "Paylaş", copied: "Bağlantı kopyalandı", loadingError: "Mağaza yüklenemedi. Sayfayı yenileyin.",
    sectionNoGames: "Bu platformda henüz oyun yok.", mobileMenuClose: "Menüyü kapat",
    aboutText: "OyunTap, oyuncuların oyunları keşfetmesi ve platformlara göre koleksiyonlara göz atması için tasarlanmış bir oyun mağazasıdır.",
    contactText: "İletişim bilgileri site yöneticisi tarafından eklendiğinde burada görünecektir.",
    privacyText: "Oyun kataloğu ve site ayarları Supabase'de saklanır. Yönetici girişi e-posta ve şifre ile, HttpOnly oturum çerezi kullanılarak korunur. Tawk.to sohbetini kullandığınızda mesajlarınız ve teknik verileriniz Tawk.to'nun gizlilik politikasına göre işlenebilir.",
    termsText: "OyunTap, oyun kataloğu ve yönetici tarafından eklenen harici indirme bağlantılarını sunar. Bağlantıların içeriği ve kullanılabilirliği ilgili hizmetler tarafından yönetilir.",
    contactEmail: "İletişim e-postası", instagramLink: "Instagram bağlantısı", tiktokLink: "TikTok bağlantısı", telegramLink: "Telegram bağlantısı"
  }
};
const API_ERRORS = {
  "This email is not authorized for admin access.": ["Bu e-poçtun admin panelinə girişi yoxdur.", "This email is not authorized for admin access.", "Этому адресу не разрешён доступ к панели администратора.", "Bu e-postanın yönetici paneline erişim izni yok."],
  "Enter a valid password.": ["Düzgün şifrə daxil edin.", "Enter a valid password.", "Введите корректный пароль.", "Geçerli bir şifre girin."],
  "Email or password is incorrect.": ["E-poçt və ya şifrə yanlışdır.", "Email or password is incorrect.", "Неверная почта или пароль.", "E-posta veya şifre yanlış."],
  "Could not verify your login. Try again later.": ["Giriş yoxlanmadı. Bir az sonra yenidən cəhd edin.", "Could not verify your login. Try again later.", "Не удалось проверить вход. Попробуйте позже.", "Giriş doğrulanamadı. Daha sonra tekrar deneyin."],
  "Video must be a YouTube URL or an HTTPS MP4, WebM, or M4V URL.": ["Video YouTube linki və ya HTTPS MP4, WebM, M4V linki olmalıdır.", "Video must be a YouTube URL or an HTTPS MP4, WebM, or M4V URL.", "Укажите ссылку YouTube или HTTPS-ссылку на MP4, WebM или M4V.", "Video, YouTube veya HTTPS MP4, WebM ya da M4V bağlantısı olmalıdır."],
  "Sign in to continue.": ["Davam etmək üçün daxil olun.", "Sign in to continue.", "Войдите, чтобы продолжить.", "Devam etmek için giriş yapın."],
  "Your session has expired. Sign in again.": ["Sessiyanız bitib. Yenidən daxil olun.", "Your session has expired. Sign in again.", "Сеанс истёк. Войдите снова.", "Oturumunuz sona erdi. Tekrar giriş yapın."],
  "The security token is missing or expired. Sign in again.": ["Təhlükəsizlik tokeni yoxdur və ya vaxtı bitib. Yenidən daxil olun.", "The security token is missing or expired. Sign in again.", "Токен безопасности отсутствует или истёк. Войдите снова.", "Güvenlik belirteci eksik veya süresi dolmuş. Tekrar giriş yapın."],
  "Too many attempts. Try again in a few minutes.": ["Çox sayda cəhd oldu. Bir neçə dəqiqə sonra yenidən sınayın.", "Too many attempts. Try again in a few minutes.", "Слишком много попыток. Попробуйте через несколько минут.", "Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin."],
  "A game title is required.": ["Oyun adı tələb olunur.", "A game title is required.", "Укажите название игры.", "Oyun adı gerekli."],
  "Select at least one valid platform.": ["Ən azı bir düzgün platforma seçin.", "Select at least one valid platform.", "Выберите хотя бы одну допустимую платформу.", "En az bir geçerli platform seçin."],
  "Each download link must be a valid HTTP(S) URL.": ["Hər yükləmə linki düzgün HTTP(S) URL olmalıdır.", "Each download link must be a valid HTTP(S) URL.", "Каждая ссылка для загрузки должна быть корректным HTTP(S) URL.", "Her indirme bağlantısı geçerli bir HTTP(S) URL olmalıdır."],
  "Add a valid URL for every screenshot.": ["Hər ekran görüntüsü üçün düzgün URL daxil edin.", "Add a valid URL for every screenshot.", "Укажите корректный URL для каждого скриншота.", "Her ekran görüntüsü için geçerli bir URL girin."],
  "Add a valid cover image URL or upload an image.": ["Düzgün üz qabığı URL-i daxil edin və ya şəkil yükləyin.", "Add a valid cover image URL or upload an image.", "Укажите корректный URL обложки или загрузите изображение.", "Geçerli bir kapak görseli URL'si ekleyin veya görsel yükleyin."],
  "Add a valid banner image URL or upload an image.": ["Düzgün banner şəkli URL-i daxil edin və ya şəkil yükləyin.", "Add a valid banner image URL or upload an image.", "Укажите корректный URL баннера или загрузите изображение.", "Geçerli bir banner görseli URL'si ekleyin veya görsel yükleyin."],
  "Trailer must be a YouTube URL.": ["Treyler üçün YouTube URL-i daxil edin.", "Trailer must be a YouTube URL.", "Укажите ссылку на трейлер YouTube.", "Fragman için YouTube URL'si girin."],
  "That URL name is already in use.": ["Bu URL adı artıq istifadə olunur.", "That URL name is already in use.", "Это URL-имя уже занято.", "Bu URL adı zaten kullanılıyor."],
  "Banner title and a valid image are required.": ["Banner başlığı və düzgün şəkil tələb olunur.", "Banner title and a valid image are required.", "Укажите заголовок баннера и корректное изображение.", "Banner başlığı ve geçerli bir görsel gerekli."],
  "Choose an existing featured game.": ["Mövcud seçilmiş oyunu seçin.", "Choose an existing featured game.", "Выберите существующую игру для баннера.", "Mevcut öne çıkan oyunu seçin."],
  "Provide a valid game and download link.": ["Düzgün oyun və yükləmə linki daxil edin.", "Provide a valid game and download link.", "Укажите корректную игру и ссылку для загрузки.", "Geçerli bir oyun ve indirme bağlantısı girin."],
  "That download link is no longer available.": ["Bu yükləmə linki artıq mövcud deyil.", "That download link is no longer available.", "Эта ссылка для загрузки больше недоступна.", "Bu indirme bağlantısı artık mevcut değil."],
  "Too many link reports. Try again in a few minutes.": ["Çox sayda bildiriş göndərildi. Bir neçə dəqiqə sonra yenidən cəhd edin.", "Too many link reports. Try again in a few minutes.", "Слишком много жалоб. Повторите попытку через несколько минут.", "Çok fazla bildirim gönderildi. Birkaç dakika sonra tekrar deneyin."],
  "Enter a name, a rating, and a review of 10 to 1500 characters.": ["Ad, ulduz reytinqi və 10–1500 simvolluq rəy daxil edin.", "Enter a name, a rating, and a review of 10 to 1500 characters.", "Укажите имя, оценку и отзыв длиной от 10 до 1500 символов.", "Ad, yıldız puanı ve 10–1500 karakterlik bir yorum girin."],
  "Too many reviews. Try again in a few minutes.": ["Çox sayda rəy göndərildi. Bir neçə dəqiqə sonra yenidən cəhd edin.", "Too many reviews. Try again in a few minutes.", "Слишком много отзывов. Попробуйте через несколько минут.", "Çok fazla yorum gönderildi. Birkaç dakika sonra tekrar deneyin."],
  "Set an admin display name before replying.": ["Cavab yazmazdan əvvəl admin adını təyin edin.", "Set an admin display name before replying.", "Перед ответом укажите имя администратора.", "Yanıt vermeden önce yönetici adını belirleyin."],
  "Choose a valid review status.": ["Düzgün rəy statusu seçin.", "Choose a valid review status.", "Выберите корректный статус отзыва.", "Geçerli bir yorum durumu seçin."],
  "The admin reply must be 1500 characters or fewer.": ["Admin cavabı 1500 simvoldan çox ola bilməz.", "The admin reply must be 1500 characters or fewer.", "Ответ администратора не должен превышать 1500 символов.", "Yönetici yanıtı 1500 karakteri aşamaz."],
  "Admin display name must be 60 characters or fewer.": ["Admin adı 60 simvoldan çox ola bilməz.", "Admin display name must be 60 characters or fewer.", "Имя администратора не должно превышать 60 символов.", "Yönetici adı 60 karakteri aşamaz."],
  "Admin avatar must be a valid HTTPS image URL.": ["Admin şəkli düzgün HTTPS URL olmalıdır.", "Admin avatar must be a valid HTTPS image URL.", "Укажите корректный HTTPS URL изображения администратора.", "Yönetici görseli geçerli bir HTTPS URL'si olmalıdır."],
  "Choose a review update.": ["Rəy üçün əməliyyat seçin.", "Choose a review update.", "Выберите действие для отзыва.", "Yorum için bir işlem seçin."],
  "Review not found.": ["Rəy tapılmadı.", "Review not found.", "Отзыв не найден.", "Yorum bulunamadı."],
  "Link report not found.": ["Link bildirişi tapılmadı.", "Link report not found.", "Жалоба на ссылку не найдена.", "Bağlantı bildirimi bulunamadı."],
  "Enter a valid contact email address.": ["Düzgün əlaqə e-poçtu daxil edin.", "Enter a valid contact email address.", "Укажите корректный адрес электронной почты.", "Geçerli bir iletişim e-posta adresi girin."],
  "Each social link must include a label and an HTTPS URL.": ["Hər sosial linkdə ad və HTTPS URL olmalıdır.", "Each social link must include a label and an HTTPS URL.", "В каждой ссылке на соцсеть укажите название и HTTPS URL.", "Her sosyal bağlantıda bir ad ve HTTPS URL bulunmalıdır."],
  "Upload a JPG, PNG, WebP, or AVIF image.": ["JPG, PNG, WebP və ya AVIF şəkli yükləyin.", "Upload a JPG, PNG, WebP, or AVIF image.", "Загрузите изображение JPG, PNG, WebP или AVIF.", "JPG, PNG, WebP veya AVIF görsel yükleyin."],
  "Choose an image to upload.": ["Yükləmək üçün şəkil seçin.", "Choose an image to upload.", "Выберите изображение для загрузки.", "Yüklemek için bir görsel seçin."],
  "File too large": ["Fayl ölçüsü çox böyükdür.", "File too large.", "Файл слишком большой.", "Dosya çok büyük."],
  "Game not found.": ["Oyun tapılmadı.", "Game not found.", "Игра не найдена.", "Oyun bulunamadı."],
  "Banner not found.": ["Banner tapılmadı.", "Banner not found.", "Баннер не найден.", "Banner bulunamadı."],
  "Something went wrong. Please try again.": ["Xəta baş verdi. Yenidən cəhd edin.", "Something went wrong. Please try again.", "Произошла ошибка. Попробуйте ещё раз.", "Bir hata oluştu. Lütfen tekrar deneyin."]
};

const LEGAL_COPY = {
  az: {
    about: ["OyunTap oyunları platforma görə kəşf etmək və kataloq məlumatlarını nəzərdən keçirmək üçün yaradılmış müstəqil oyun portalıdır.", [
      ["Redaksiya prinsipləri", "Ad, janr, platforma, tarix və media məlumatları kataloq qeydlərindən götürülür. Məlumat təsdiqlənməyibsə, onu fakt kimi uydurmuruq; çatışmayan məlumat administrator tərəfindən əlavə olunmalıdır."],
      ["Platformalar", "Kataloqda PC, Android, iOS və PlayStation nəsilləri üçün oyunlar ola bilər. Siyahı dəyişir və boş platforma səhifələri indekslənmir."],
      ["Yükləmə keçidləri", "Xarici yükləmə keçidlərini administrator əlavə edir. Keçidin məzmunu və mövcudluğu müvafiq xidmətin məsuliyyətindədir."]
    ]],
    contact: ["Kataloq, sayt, əlçatanlıq və ya müəllif hüquqları barədə müraciət üçün formadan istifadə edin. Form cihazınızın e-poçt tətbiqində məktub hazırlayır; mesaj serverimizə göndərilmir.", [
      ["Müəllif hüquqları", "Müraciətdə müvafiq səhifənin dəqiq URL-ini, hüquq sahibini və iddianı yoxlamaq üçün məlumatları göstərin."]
    ]],
    privacy: ["Bu siyasət OyunTap istifadə edilərkən məlumatların emalını və reklam, yaddaş və əlaqə xidmətlərinin rolunu izah edir.", [
      ["Məlumatların emalı", "Oyun kataloqu, sayt ayarları, yükləmə linki bildirişləri və göndərilən rəylər Supabase-də saxlanılır. Rəylərdə ad, 1–5 ulduz, mətn və tarix olur; admin təsdiqindən sonra rəy və ad ictimai görünür. IP ünvanı sorğu tezliyini məhdudlaşdırmaq üçün emal edilir, rəy cədvəlində saxlanmır. Admin girişi qorunan sessiya kukilərindən istifadə edir. Əlaqə forması məktubu yalnız cihazınızın e-poçt tətbiqində hazırlayır."],
      ["Üçüncü tərəf təchizatçılar", "Sayt Supabase, canlı söhbət üçün Tawk.to, treylerlər üçün YouTube və AdSense aktiv olduqda Google reklam xidmətlərindən istifadə edə bilər. Bu provayderlər IP ünvanı, cihaz məlumatı, kukilər və istifadə hadisələrini öz məxfilik siyasətlərinə uyğun emal edə bilər."],
      ["Google AdSense və DoubleClick DART kukiləri", "Google daxil olmaqla üçüncü tərəf təchizatçılar əvvəlki ziyarətlərə əsasən reklam göstərmək üçün kukilərdən istifadə edə bilər. Google reklam kukiləri, o cümlədən DoubleClick DART kukiləri fərdiləşdirilmiş reklam üçün istifadə oluna bilər. Fərdiləşdirilmiş reklamları Google Ads Settings səhifəsindən söndürə, kukiləri brauzerinizdə idarə edə bilərsiniz."],
      ["Seçimlər və əlaqə", "Reklam və kuki seçimləri regiona görə dəyişə bilər. Fərdiləşdirilmiş reklamları aktiv etməzdən əvvəl tətbiq olunan razılıq idarəetməsini, tələb olunan hallarda Google tərəfindən sertifikatlaşdırılmış CMP-ni qurun. Məxfilik sualları üçün Əlaqə səhifəsindəki ünvana yazın."]
    ]],
    terms: ["OyunTap oyun siyahılarını, media materiallarını və administrator tərəfindən əlavə edilmiş xarici keçidləri məlumatlandırma və kataloq məqsədilə təqdim edir.", [
      ["Məlumat və rəylər", "Təsvirlər ümumi məlumat xarakteri daşıyır. Qiymət, mövcudluq, platforma uyğunluğu və sistem tələbləri dəyişə bilər; rəsmi mənbədən yoxlayın. İstifadəçi rəyləri admin yoxlamasından sonra dərc edilir; OyunTap siyahıdakı oyunların naşiri və ya istehsalçısı olduğunu iddia etmir."],
      ["Əmtəə nişanları və müəllif hüquqları", "Oyun adları, loqolar, ekran görüntüləri və digər materiallar hüquq sahiblərinə məxsusdur. Onlar yalnız oyunu tanımaq və məlumat vermək üçün istifadə olunur; rəsmi tərəfdaşlıq nəzərdə tutulmur."],
      ["Xarici keçidlər", "Xarici saytlar OyunTap tərəfindən idarə edilmir. Ünvanı yoxlayın və həmin xidmətin qaydalarına əməl edin."],
      ["DMCA və silinmə müraciətləri", "Müəllif hüququ pozuntusu barədə müraciətdə dəqiq səhifə URL-ini, hüquq sübutunu və əlaqə məlumatınızı təqdim edin. Təsdiqlənmiş müraciətlər araşdırılacaq."]
    ]],
    dmca: ["OyunTap müəllif hüquqlarına hörmət edir. Kataloqdakı materialın hüquqlarınızı pozduğunu düşünürsünüzsə, araşdırılması üçün bildiriş göndərin.", [
      ["Bildirişə daxil edin", "Əlaqə məlumatınızı, hüquq sahibini və ya onun səlahiyyətli nümayəndəsi olduğunuzu, qorunan əsərin təsvirini, mübahisəli materialın OyunTap-dakı dəqiq URL-ini və müraciətinizin düzgünlüyünə dair bəyanatı əlavə edin."],
      ["Araşdırma prosesi", "Müraciət yoxlanıldıqdan sonra zəruri tədbir görülə bilər; əlavə məlumat istənilə bilər. Yanlış və ya natamam müraciətlər araşdırmanı gecikdirə bilər. Bu səhifə hüquqi məsləhət deyil və rəsmi DMCA agenti təyin edildiyini bildirmir."]
    ]],
    "cookie-policy": ["Bu səhifə OyunTap və qoşulu üçüncü tərəf xidmətlərində kuki və oxşar yaddaş texnologiyalarının mümkün istifadəsini izah edir.", [
      ["Zəruri kukilər", "Admin sessiyası kimi qorunan funksiyalar üçün brauzer kukilərindən istifadə oluna bilər. Bu kukilər giriş və təhlükəsizlik funksiyalarını dəstəkləyir."],
      ["Üçüncü tərəf kukiləri", "Tawk.to söhbəti, YouTube videoları və AdSense aktiv olduqda Google xidmətləri kuki və oxşar texnologiyalardan istifadə edə bilər. Bu texnologiyalar yalnız müvafiq funksiyalar yüklənəndə işləyə bilər və həmin provayderlərin siyasətlərinə tabedir."],
      ["Seçimlərin idarəsi", "Kukiləri brauzer ayarlarından yoxlaya və silə bilərsiniz; bəzi funksiyalar bundan təsirlənə bilər. Reklam kukiləri və razılıq tələbləri regiona görə dəyişir. Fərdiləşdirilmiş reklamları aktiv etməzdən əvvəl tətbiq olunan razılıq idarəetməsini qurun."]
    ]]
  },
  en: {
    about: ["OyunTap is an independent game portal for discovering titles by platform and reviewing catalog information.", [
      ["Editorial standards", "Titles, genres, platforms, dates, and media come from catalog records. We do not invent facts when information is missing; the administrator must supply additional details."],
      ["Platforms", "The catalog may include PC, Android, iOS, and PlayStation generations. Listings change, and empty platform pages are not indexed."],
      ["Download links", "External download links are added by the administrator. Their content and availability are managed by the linked service."]
    ]],
    contact: ["Use this form for catalog, website, accessibility, or copyright questions. It prepares an email in your device's email app; the message is not sent to or stored by this site.", [
      ["Copyright requests", "Include the exact page URL, the rights holder, and enough information to review the claim."]
    ]],
    privacy: ["This policy explains data processing on OyunTap and the role of advertising, storage, and communication services.", [
      ["Data processing", "The game catalog, site settings, download-link reports, and submitted reviews are stored in Supabase. Reviews contain a display name, 1–5 star rating, text, and date; the review and name become public only after admin approval. The server processes request IP addresses for rate limiting but does not store them in review rows. Admin access uses protected session cookies. The contact form only prepares a message in your email app."],
      ["Third-party vendors", "The site may use Supabase, Tawk.to for live chat, YouTube for trailers, and Google advertising services when AdSense is enabled. These providers may process IP addresses, device data, cookies, and usage events under their own privacy policies."],
      ["Google AdSense and DoubleClick DART cookies", "Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this and other websites. Google advertising cookies, including DoubleClick DART cookies, may be used for personalized advertising. You can opt out of personalized advertising in Google Ads Settings and manage cookies in your browser."],
      ["Choices and contact", "Advertising and cookie controls may vary by region. Before enabling personalized ads, configure the consent management platform required for your visitors' regions, including a Google-certified CMP where required. For privacy questions, use the contact details on the Contact page."]
    ]],
    terms: ["OyunTap provides game listings, media, and administrator-supplied external links for informational and catalog purposes.", [
      ["Information and reviews", "Descriptions are informational. Prices, availability, compatibility, and requirements can change; verify them with an official source. User reviews are published only after admin moderation. OyunTap does not claim to publish or develop listed games."],
      ["Trademarks and copyright", "Game names, logos, screenshots, and other materials belong to their respective rights holders. They are used to identify games and provide information; no official affiliation is implied."],
      ["External links", "External websites are not operated by OyunTap. Check destinations and follow the linked service's terms."],
      ["DMCA and takedown requests", "Include the exact page URL, proof of rights, and contact details in a copyright notice. Verified notices will be reviewed."]
    ]],
    dmca: ["OyunTap respects copyright. If you believe material in the catalog infringes your rights, send a notice so the claim can be reviewed.", [
      ["Include in your notice", "Provide your contact details, identify the rights holder or your authority to represent them, describe the protected work, list the exact OyunTap URL of the disputed material, and include a statement that your notice is accurate."],
      ["Review process", "After review, appropriate action may be taken and additional information may be requested. Incomplete or inaccurate notices can delay review. This page is informational, is not legal advice, and does not claim that a formal DMCA agent has been designated."]
    ]],
    "cookie-policy": ["This page explains how OyunTap and connected third-party services may use cookies and similar storage technologies.", [
      ["Essential cookies", "Browser cookies may support protected features such as administrator sessions and related security functions."],
      ["Third-party cookies", "Tawk.to chat, YouTube videos, and Google services when AdSense is enabled may use cookies or similar technologies. These may run when the related feature loads and are governed by the providers' own policies."],
      ["Managing your choices", "You can review or delete cookies in your browser settings; some features may be affected. Advertising cookies and consent requirements vary by region. Configure the consent management required for your visitors before enabling personalized ads."]
    ]]
  },
  ru: {
    about: ["OyunTap — независимый игровой портал для поиска игр по платформам и просмотра сведений каталога.", [
      ["Редакционные принципы", "Названия, жанры, платформы, даты и медиа берутся из каталога. Если данных нет, мы не выдаём догадки за факты; дополнительную информацию добавляет администратор."],
      ["Платформы", "Каталог может включать PC, Android, iOS и разные поколения PlayStation. Список меняется; пустые страницы платформ не индексируются."],
      ["Ссылки для загрузки", "Внешние ссылки добавляет администратор. За их содержимое и доступность отвечает соответствующий сервис."]
    ]],
    contact: ["Используйте форму по вопросам каталога, сайта, доступности или авторских прав. Она подготовит письмо в почтовом приложении устройства; сайт не получает и не хранит сообщение.", [
      ["Авторские права", "Укажите точный URL страницы, правообладателя и сведения для рассмотрения обращения."]
    ]],
    privacy: ["Политика описывает обработку данных в OyunTap и роль рекламных, хостинговых и коммуникационных сервисов.", [
      ["Обработка данных", "Каталог игр, настройки сайта, жалобы на ссылки для загрузки и отправленные отзывы хранятся в Supabase. Отзыв содержит имя, оценку от 1 до 5 звёзд, текст и дату; отзыв и имя становятся общедоступными только после одобрения администратора. Сервер обрабатывает IP-адреса запросов для ограничения частоты, но не сохраняет их в строках отзывов. Для входа администратора используются защищённые сессионные cookie. Форма контактов только готовит письмо в вашем приложении."],
      ["Сторонние поставщики", "Сайт может использовать Supabase, Tawk.to для чата, YouTube для трейлеров и рекламу Google при включённом AdSense. Поставщики могут обрабатывать IP-адрес, данные устройства, cookie и события использования по своим политикам."],
      ["Google AdSense и cookie DoubleClick DART", "Сторонние поставщики, включая Google, могут использовать cookie для рекламы на основе предыдущих посещений этого и других сайтов. Рекламные cookie Google, включая DoubleClick DART, могут применяться для персонализированной рекламы. Отключить её можно в Google Ads Settings; cookie также можно настроить в браузере."],
      ["Выбор и связь", "Настройки рекламы и cookie зависят от региона. Перед включением персонализированной рекламы настройте обязательное для посетителей управление согласием, включая сертифицированную Google CMP, если она требуется. По вопросам конфиденциальности используйте страницу Контакты."]
    ]],
    terms: ["OyunTap предоставляет каталог игр, медиа и внешние ссылки администратора в информационных целях.", [
      ["Информация и обзоры", "Описания носят информационный характер. Цены, доступность, совместимость и требования могут меняться; проверяйте их у официального источника. Отзывы пользователей публикуются только после проверки администратором. OyunTap не заявляет, что издаёт или разрабатывает игры."],
      ["Товарные знаки и авторские права", "Названия, логотипы, скриншоты и другие материалы принадлежат правообладателям и используются для идентификации игр; официальная связь не подразумевается."],
      ["Внешние ссылки", "Внешние сайты не контролируются OyunTap. Проверяйте адрес и соблюдайте правила соответствующего сервиса."],
      ["DMCA и удаление материалов", "Укажите URL страницы, подтверждение прав и контакты. Проверенные обращения по авторским правам будут рассмотрены."]
    ]],
    dmca: ["OyunTap уважает авторские права. Если вы считаете, что материал каталога нарушает ваши права, отправьте уведомление для проверки.", [
      ["Что указать", "Укажите контактные данные, правообладателя или полномочия представлять его, описание защищённого произведения, точный URL спорного материала на OyunTap и подтверждение достоверности обращения."],
      ["Рассмотрение", "После проверки могут быть приняты необходимые меры и запрошены дополнительные сведения. Неполные или недостоверные обращения могут задержать проверку. Эта страница носит информационный характер, не является юридической консультацией и не заявляет о назначении официального агента DMCA."]
    ]],
    "cookie-policy": ["На этой странице описано возможное использование cookie и похожих технологий OyunTap и подключёнными сторонними сервисами.", [
      ["Необходимые cookie", "Cookie браузера могут поддерживать защищённые функции, например сессии администратора и связанные с ними меры безопасности."],
      ["Сторонние cookie", "Чат Tawk.to, видео YouTube и сервисы Google при включённом AdSense могут использовать cookie или похожие технологии. Они могут работать при загрузке соответствующей функции и регулируются политиками поставщиков."],
      ["Управление настройками", "Cookie можно просматривать и удалять в настройках браузера; некоторые функции могут работать иначе. Рекламные cookie и требования согласия зависят от региона. Настройте необходимое управление согласием до включения персонализированной рекламы."]
    ]]
  },
  tr: {
    about: ["OyunTap, oyunları platforma göre keşfetmek ve katalog bilgilerini incelemek için bağımsız bir oyun portalıdır.", [
      ["Yayın ilkeleri", "Ad, tür, platform, tarih ve medya bilgileri katalog kayıtlarından alınır. Eksik bilgiler hakkında tahmin üretmeyiz; ayrıntıları yönetici eklemelidir."],
      ["Platformlar", "Katalogda PC, Android, iOS ve farklı PlayStation nesilleri bulunabilir. Liste değişir; boş platform sayfaları dizine eklenmez."],
      ["İndirme bağlantıları", "Harici bağlantıları yönetici ekler. İçerik ve kullanılabilirlik ilgili hizmetin sorumluluğundadır."]
    ]],
    contact: ["Katalog, web sitesi, erişilebilirlik veya telif hakkı için formu kullanın. Form cihazınızın e-posta uygulamasında bir ileti hazırlar; bu site mesajı almaz veya saklamaz.", [
      ["Telif hakkı başvuruları", "İnceleme için tam sayfa URL'sini, hak sahibini ve gerekli bilgileri ekleyin."]
    ]],
    privacy: ["Bu politika, OyunTap üzerindeki veri işleme ve reklam, depolama ve iletişim hizmetlerinin rolünü açıklar.", [
      ["Veri işleme", "Oyun kataloğu, site ayarları, indirme bağlantısı bildirimleri ve gönderilen yorumlar Supabase'de saklanır. Yorumlarda görünen ad, 1–5 yıldız puanı, metin ve tarih bulunur; yorum ve ad yalnızca yönetici onayından sonra herkese açılır. Sunucu, istek sıklığını sınırlamak için IP adreslerini işler ancak yorum kayıtlarında saklamaz. Yönetici girişi korumalı oturum çerezleri kullanır. İletişim formu yalnızca e-posta uygulamanızda ileti hazırlar."],
      ["Üçüncü taraf sağlayıcılar", "Site Supabase'i, canlı sohbet için Tawk.to'yu, fragmanlar için YouTube'u ve AdSense etkinse Google reklam hizmetlerini kullanabilir. Bu sağlayıcılar IP, cihaz bilgisi, çerez ve kullanım olaylarını kendi politikalarına göre işleyebilir."],
      ["Google AdSense ve DoubleClick DART çerezleri", "Google dahil üçüncü taraflar, bu ve diğer sitelerdeki önceki ziyaretlere göre reklam sunmak için çerez kullanabilir. DoubleClick DART dahil Google reklam çerezleri kişiselleştirilmiş reklamlar için kullanılabilir. Kişiselleştirilmiş reklamları Google Ads Settings üzerinden kapatabilir, çerezleri tarayıcınızdan yönetebilirsiniz."],
      ["Tercihler ve iletişim", "Reklam ve çerez kontrolleri bölgeye göre değişebilir. Kişiselleştirilmiş reklamları açmadan önce ziyaretçilerinizin bölgelerinde gereken izin yönetimini, gerekli yerlerde Google sertifikalı CMP'yi yapılandırın. Gizlilik soruları için İletişim sayfasını kullanın."]
    ]],
    terms: ["OyunTap, oyun listelerini, medyayı ve yönetici tarafından eklenen harici bağlantıları bilgilendirme amacıyla sunar.", [
      ["Bilgi ve incelemeler", "Açıklamalar bilgilendirme amaçlıdır. Fiyat, kullanılabilirlik, uyumluluk ve gereksinimler değişebilir; resmi kaynaktan doğrulayın. Kullanıcı yorumları yalnızca yönetici incelemesinden sonra yayımlanır. OyunTap oyunların yayıncısı veya geliştiricisi olduğunu iddia etmez."],
      ["Ticari markalar ve telif hakkı", "Oyun adları, logolar, ekran görüntüleri ve diğer materyaller hak sahiplerine aittir ve oyunları tanımlamak için kullanılır; resmi bağlılık ima edilmez."],
      ["Harici bağlantılar", "Harici siteler OyunTap tarafından yönetilmez. Adresi kontrol edin ve ilgili hizmetin koşullarına uyun."],
      ["DMCA ve kaldırma talepleri", "Telif hakkı bildiriminizde tam URL'yi, hak sahipliği kanıtını ve iletişim bilgilerini belirtin. Doğrulanan bildirimler incelenecektir."]
    ]],
    dmca: ["OyunTap telif haklarına saygı duyar. Katalogdaki bir içeriğin haklarınızı ihlal ettiğini düşünüyorsanız inceleme için bildirim gönderin.", [
      ["Bildirimde bulunması gerekenler", "İletişim bilgilerinizi, hak sahibini veya onu temsil etme yetkinizi, korunan eserin açıklamasını, itiraz edilen içeriğin OyunTap üzerindeki tam URL'sini ve bildirimin doğruluğuna ilişkin beyanınızı ekleyin."],
      ["İnceleme süreci", "İncelemenin ardından gerekli işlem yapılabilir ve ek bilgi istenebilir. Eksik veya yanlış bildirimler süreci geciktirebilir. Bu sayfa bilgilendirme amaçlıdır, hukuki tavsiye değildir ve resmi bir DMCA temsilcisi atandığını iddia etmez."]
    ]],
    "cookie-policy": ["Bu sayfa, OyunTap ve bağlı üçüncü taraf hizmetlerin çerezleri ve benzer depolama teknolojilerini nasıl kullanabileceğini açıklar.", [
      ["Gerekli çerezler", "Yönetici oturumları ve ilgili güvenlik işlevleri gibi korumalı özellikler için tarayıcı çerezleri kullanılabilir."],
      ["Üçüncü taraf çerezleri", "Tawk.to sohbeti, YouTube videoları ve AdSense etkin olduğunda Google hizmetleri çerez veya benzer teknolojiler kullanabilir. İlgili özellik yüklendiğinde çalışabilir ve sağlayıcıların kendi politikalarına tabidir."],
      ["Tercihleri yönetme", "Çerezleri tarayıcı ayarlarınızdan inceleyip silebilirsiniz; bazı özellikler etkilenebilir. Reklam çerezleri ve izin gereklilikleri bölgeye göre değişir. Kişiselleştirilmiş reklamları açmadan önce ziyaretçiler için gereken izin yönetimini yapılandırın."]
    ]]
  }
};
const GAME_CONTENT_LABELS = {
  az: { overview: "Oyuna ümumi baxış", gameplay: "Oyun məlumatları", installation: "Platforma və quraşdırma", faq: "Tez-tez verilən suallar", unavailable: "Məlumat təqdim edilməyib.", supported: "Bu oyun dəstəklənən platformalarda mövcuddur.", downloadable: "Yükləmə keçidləri administrator tərəfindən əlavə olunarsa, bu səhifədə göstərilir.", qPlatforms: "Oyun hansı platformalarda mövcuddur?", qRequirements: "Sistem tələbləri hansılardır?", qDownload: "Yükləmə keçidi mövcuddur?" },
  en: { overview: "Game overview", gameplay: "Gameplay and game information", installation: "Platforms and installation", faq: "Frequently asked questions", unavailable: "This information has not been provided.", supported: "This game is listed for the supported platforms shown above.", downloadable: "Administrator-provided download links appear on this page when available.", qPlatforms: "Which platforms is this game available on?", qRequirements: "What are the system requirements?", qDownload: "Is a download link available?" },
  ru: { overview: "Об игре", gameplay: "Игровая информация", installation: "Платформы и установка", faq: "Часто задаваемые вопросы", unavailable: "Эта информация не предоставлена.", supported: "Игра указана для перечисленных выше платформ.", downloadable: "Ссылки на загрузку, добавленные администратором, отображаются на этой странице.", qPlatforms: "На каких платформах доступна игра?", qRequirements: "Каковы системные требования?", qDownload: "Доступна ли ссылка для загрузки?" },
  tr: { overview: "Oyun hakkında", gameplay: "Oyun bilgileri", installation: "Platformlar ve kurulum", faq: "Sık sorulan sorular", unavailable: "Bu bilgi sağlanmamıştır.", supported: "Oyun yukarıda listelenen platformlar için sunulmuştur.", downloadable: "Yönetici tarafından eklenen indirme bağlantıları bu sayfada gösterilir.", qPlatforms: "Oyun hangi platformlarda mevcut?", qRequirements: "Sistem gereksinimleri nelerdir?", qDownload: "İndirme bağlantısı mevcut mu?" }
};
const CONTACT_FORM_LABELS = {
  az: { name: "Adınız", email: "E-poçtunuz", subject: "Mövzu", message: "Mesaj", send: "E-poçtla göndər", sent: "E-poçt tətbiqi açılır.", required: "Bütün sahələri doldurun.", emailMissing: "Birbaşa əlaqə e-poçtu hələ təyin edilməyib. Admin panelində əlaqə e-poçtunu qeyd edin." },
  en: { name: "Your name", email: "Your email", subject: "Subject", message: "Message", send: "Open email", sent: "Your email app is opening.", required: "Complete every field.", emailMissing: "A direct contact email has not been configured. Add one in the admin settings." },
  ru: { name: "Ваше имя", email: "Ваш email", subject: "Тема", message: "Сообщение", send: "Открыть почту", sent: "Открывается почтовое приложение.", required: "Заполните все поля.", emailMissing: "Адрес для связи не настроен. Добавьте его в настройках администратора." },
  tr: { name: "Adınız", email: "E-posta adresiniz", subject: "Konu", message: "Mesaj", send: "E-postayı aç", sent: "E-posta uygulamanız açılıyor.", required: "Tüm alanları doldurun.", emailMissing: "Doğrudan iletişim e-postası ayarlanmamış. Yönetici ayarlarına ekleyin." }
};

const SECTION_LABELS = {
  "new-releases": "newReleases", popular: "popular", pc: "pcGames",
  android: "androidGames", ios: "iosGames", playstation: "playstationGames"
};
const PLATFORM_SECTION = { pc: "PC", android: "Android", ios: "iOS" };
const PLATFORM_ROUTE = Object.fromEntries([
  ...PLATFORMS.map((platform) => [platform.toLowerCase(), platform]),
  ["playstation", "PlayStation"]
]);
const state = {
  locale: localeFromPath(), data: null, route: null, activePlatform: "all",
  query: "", genre: "all", sort: "popular", currentBanner: 0,
  mediaSlug: "", mediaIndex: 0,
  reviewCache: {},
  admin: { csrf: "", tab: "games", editGame: null, email: "", linkReports: null, linkReportsError: "", reviews: null, reviewsError: "" }, notice: ""
};
const app = document.querySelector("#app");
let sliderTimer;
let searchTimer;

function localeFromPath() {
  const first = location.pathname.split("/").filter(Boolean)[0];
  return LOCALES.includes(first) ? first : "az";
}
function t(key) { return I18N[state.locale]?.[key] || I18N.en[key] || key; }
const GENRE_LABELS = {
  Action: { az: "Fəaliyyət", en: "Action", ru: "Экшен", tr: "Aksiyon" },
  "Action Adventure": { az: "Fəaliyyət-macəra", en: "Action adventure", ru: "Приключенческий экшен", tr: "Aksiyon-macera" },
  "Action RPG": { az: "Fəaliyyət RPG-si", en: "Action RPG", ru: "Экшен-RPG", tr: "Aksiyon RPG" },
  Adventure: { az: "Macəra", en: "Adventure", ru: "Приключения", tr: "Macera" },
  Casual: { az: "Sadə oyun", en: "Casual", ru: "Казуальная игра", tr: "Gündelik" },
  Fighting: { az: "Döyüş", en: "Fighting", ru: "Файтинг", tr: "Dövüş" },
  Horror: { az: "Qorxu", en: "Horror", ru: "Ужасы", tr: "Korku" },
  "Open World": { az: "Açıq dünya", en: "Open world", ru: "Открытый мир", tr: "Açık dünya" },
  Platformer: { az: "Platformer", en: "Platformer", ru: "Платформер", tr: "Platform" },
  Puzzle: { az: "Tapmaca", en: "Puzzle", ru: "Головоломка", tr: "Bulmaca" },
  Racing: { az: "Yarış", en: "Racing", ru: "Гонки", tr: "Yarış" },
  Roguelike: { az: "Roguelike", en: "Roguelike", ru: "Рогалик", tr: "Roguelike" },
  RPG: { az: "RPG", en: "RPG", ru: "RPG", tr: "RPG" },
  Shooter: { az: "Atışma", en: "Shooter", ru: "Шутер", tr: "Nişancı" },
  Simulation: { az: "Simulyasiya", en: "Simulation", ru: "Симулятор", tr: "Simülasyon" },
  Sports: { az: "İdman", en: "Sports", ru: "Спорт", tr: "Spor" },
  Strategy: { az: "Strategiya", en: "Strategy", ru: "Стратегия", tr: "Strateji" },
  Metroidvania: { az: "Metroidvania", en: "Metroidvania", ru: "Метроидвания", tr: "Metroidvania" }
};
function localizedGenre(genre) { return GENRE_LABELS[genre]?.[state.locale] || genre; }
function gameMetadata(game) {
  const metadata = game?.descriptions?._metadata;
  return metadata && typeof metadata === "object" ? metadata : {};
}
const IMAGE_ALT = {
  az: {
    logo: (name) => `${name} oyun platformasının loqosu`,
    cover: (title) => `${title} oyununun üz qabığı`,
    banner: (title) => `${title} oyunu üçün təqdimat banneri`,
    detail: (title) => `${title} oyununun əsas təsviri`,
    platform: (name) => `${name} platformasının nişanı`,
    screenshot: (title, index) => `${title} oyunundan ${index}-ci ekran görüntüsü`,
    trailer: (title) => `${title} treylerinin üz qabığı`,
    preview: (title, kind) => `${title} — ${kind} şəkil önizləməsi`
  },
  en: {
    logo: (name) => `${name} gaming platform logo`,
    cover: (title) => `${title} game cover`,
    banner: (title) => `${title} featured game banner`,
    detail: (title) => `${title} game artwork`,
    platform: (name) => `${name} platform icon`,
    screenshot: (title, index) => `${title} gameplay screenshot ${index}`,
    trailer: (title) => `${title} trailer thumbnail`,
    preview: (title, kind) => `${title} ${kind} image preview`
  },
  ru: {
    logo: (name) => `Логотип игровой платформы ${name}`,
    cover: (title) => `Обложка игры ${title}`,
    banner: (title) => `Баннер игры ${title}`,
    detail: (title) => `Изображение игры ${title}`,
    platform: (name) => `Значок платформы ${name}`,
    screenshot: (title, index) => `Скриншот игры ${title}, ${index}`,
    trailer: (title) => `Обложка трейлера ${title}`,
    preview: (title, kind) => `${title} — предпросмотр изображения: ${kind}`
  },
  tr: {
    logo: (name) => `${name} oyun platformu logosu`,
    cover: (title) => `${title} oyun kapak görseli`,
    banner: (title) => `${title} öne çıkan oyun bannerı`,
    detail: (title) => `${title} oyun görseli`,
    platform: (name) => `${name} platform simgesi`,
    screenshot: (title, index) => `${title} oyunundan ekran görüntüsü ${index}`,
    trailer: (title) => `${title} fragman küçük görseli`,
    preview: (title, kind) => `${title} ${kind} görsel önizlemesi`
  }
};
function localizedImageAlt(kind, ...values) {
  return (IMAGE_ALT[state.locale] || IMAGE_ALT.en)[kind](...values);
}
function localizedPlatform(platform) {
  if (platform === "PC" || platform === "Android" || platform === "iOS") return platform;
  return /^PS[1-5]$/.test(platform) ? `${t("navPlaystation")} ${platform.slice(2)}` : platform;
}
function setTawkLocale(locale) {
  if (typeof window.Tawk_API?.setAttributes !== "function") return;
  window.Tawk_API.setAttributes({ "site-language": locale }, (error) => {
    if (error) console.error("Could not set Tawk.to visitor language:", error);
  });
}
function gameMetaDescription(title, platforms, description, genre, locale) {
  const suffix = {
    az: "Ekran görüntüləri, sistem tələbləri və yükləmə məlumatları.",
    en: "Screenshots, system requirements, download details, and game overview.",
    ru: "Скриншоты, системные требования и сведения о загрузке.",
    tr: "Ekran görüntüleri, sistem gereksinimleri ve indirme bilgileri."
  }[locale];
  const padding = {
    az: "Oyun məlumatları.",
    en: "Game details.",
    ru: "Описание игры.",
    tr: "Oyun bilgileri."
  }[locale];
  const prefix = `${title} (${platforms.join(", ")}): `;
  const tail = ` ${genre}. ${suffix} ${padding}`;
  const completionWords = {
    az: ["Ətraflı", "məlumat"],
    en: ["More", "details"],
    ru: ["Подробнее", "об игре"],
    tr: ["Daha", "fazla"]
  }[locale];
  let summary = String(description || "").replace(/\s+/g, " ").trim();
  let result = `${prefix}${summary}${tail}`;
  if (result.length > 160) {
    const maxSummaryLength = Math.max(0, 160 - prefix.length - tail.length);
    const summaryStart = summary.slice(0, maxSummaryLength);
    const wordBoundary = summaryStart.lastIndexOf(" ");
    summary = wordBoundary > 0 ? summaryStart.slice(0, wordBoundary) : summaryStart;
    result = `${prefix}${summary}${tail}`;
  }
  for (const word of completionWords) {
    if (result.length >= 150) break;
    if (result.length + word.length + 1 <= 160) result = `${result} ${word}`;
  }
  return result.length > 160 ? result.slice(0, 160) : result;
}
function localizedError(message) {
  const translations = API_ERRORS[message];
  return translations?.[LOCALES.indexOf(state.locale)] || message;
}
function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function localizedText(game, field = "descriptions") {
  const content = game?.[field];
  if (!content || typeof content !== "object") return "";
  return content[state.locale] || "";
}
function routeFor(path) { return `/${state.locale}${path === "/" ? "" : path}`; }
function platformPath(platform) { return `/platform/${platform === "PlayStation" ? "playstation" : platform.toLowerCase()}`; }
function navigate(path, options = {}) {
  const full = routeFor(path);
  if (options.replace) history.replaceState({}, "", full);
  else history.pushState({}, "", full);
  renderRoute();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function routeInfo() {
  const parts = location.pathname.split("/").filter(Boolean);
  const routeParts = LOCALES.includes(parts[0]) ? parts.slice(1) : parts;
  if (routeParts[0] === "game" && routeParts[1]) return { page: "game", slug: routeParts[1] };
  if (routeParts[0] === "platform" && routeParts[1] && PLATFORM_ROUTE[routeParts[1]]) return { page: "platform", slug: routeParts[1], platform: PLATFORM_ROUTE[routeParts[1]] };
  if (routeParts[0] === "search") return { page: "search" };
  if (routeParts[0] === "news") return { page: "news" };
  if (routeParts[0] === "admin") return { page: "admin" };
  if (["about", "contact", "privacy", "privacy-policy", "terms", "dmca", "cookie-policy"].includes(routeParts[0])) {
    return { page: "info", slug: routeParts[0] === "privacy" ? "privacy-policy" : routeParts[0] };
  }
  if (!routeParts.length) return { page: "home" };
  return { page: "notFound" };
}
function setSeo(title, description, image, path, structuredData = null) {
  const cleanDescription = String(description || "").replace(/\s+/g, " ").trim().slice(0, 160);
  const canonicalUrl = `${location.origin}${routeFor(path)}`;
  const imageUrl = new URL(image || "/images/oyuntap-logo.png", location.origin).href;
  document.title = title.includes("OyunTap") ? title : `${title} | OyunTap`;
  document.documentElement.lang = state.locale;
  document.querySelector('meta[name="description"]').content = cleanDescription;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = cleanDescription;
  document.querySelector('meta[property="og:image"]').content = imageUrl;
  document.querySelector('meta[property="og:url"]').content = canonicalUrl;
  document.querySelector('meta[name="twitter:title"]').content = document.title;
  document.querySelector('meta[name="twitter:description"]').content = cleanDescription;
  document.querySelector('meta[name="twitter:image"]').content = imageUrl;
  document.querySelector('link[rel="canonical"]').href = canonicalUrl;
  let robots = document.querySelector('meta[name="robots"]');
  if (state.route?.page === "admin" || state.route?.page === "search" || state.route?.page === "notFound") {
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.append(robots);
    }
    robots.content = state.route.page === "admin" ? "noindex,nofollow" : "noindex,follow";
  } else {
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.append(robots);
    }
    robots.content = "index,follow,max-image-preview:large";
  }
  document.querySelector('meta[property="og:type"]').content = "website";
  document.querySelector('meta[name="twitter:card"]').content = "summary_large_image";
  document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => script.remove());
  if (structuredData) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.pageStructuredData = "";
    script.textContent = JSON.stringify(structuredData);
    document.head.append(script);
  }
  let alternates = document.querySelectorAll('link[rel="alternate"][hreflang]');
  alternates.forEach((element) => element.remove());
  LOCALES.forEach((locale) => {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = locale;
    const canonicalPath = path === "/privacy" ? "/privacy-policy" : path;
    link.href = `${location.origin}/${locale}${canonicalPath === "/" ? "" : canonicalPath}`;
    document.head.append(link);
  });
  const defaultLanguage = document.createElement("link");
  defaultLanguage.rel = "alternate";
  defaultLanguage.hreflang = "x-default";
  defaultLanguage.href = `${location.origin}/az${path === "/" ? "" : path}`;
  document.head.append(defaultLanguage);
}
function adSlot(name) {
  if (!document.querySelector('meta[name="adsense-publisher-id"]')?.content) return "";
  const labels = { az: "Reklam", en: "Advertisement", ru: "Реклама", tr: "Reklam" };
  return `<aside class="ad-slot ad-slot-${esc(name)}" aria-label="${labels[state.locale]}"><span>${labels[state.locale]}</span></aside>`;
}
async function api(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  if (options.method && options.method !== "GET" && state.admin.csrf) headers["X-CSRF-Token"] = state.admin.csrf;
  const response = await fetch(url, { ...options, headers, credentials: "same-origin" });
  const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status}).`);
  return data;
}
function notify(message, type = "success") {
  state.notice = message;
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 3200);
}
function icon(name) {
  const paths = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.7 6.8-4.4m-6.8 7 6.8 4.4"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
}
function socialIcon(name) {
  const paths = {
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.6" r=".7" fill="currentColor" stroke="none"/>',
    tiktok: '<path fill="currentColor" stroke="none" d="M19.7 8.2a7.1 7.1 0 0 1-4.1-1.8v8.1a5.3 5.3 0 1 1-4.6-5.2v3.1a2.2 2.2 0 1 0 1.6 2.1V3.5h3a4.2 4.2 0 0 0 4.1 4.1z"/>',
    telegram: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
}
function socialNetwork(label) {
  const value = String(label || "").toLowerCase().replace(/[\s_-]/g, "");
  return ["instagram", "tiktok", "telegram"].includes(value) ? value : "";
}
function brand(logo = state.data?.logo || "OyunTap") {
  const safeLogo = esc(logo);
  return `<a class="brand" href="${routeFor("/")}" data-route="/" aria-label="${safeLogo}">
    <img class="brand-logo" src="/images/oyuntap-logo.png" alt="${esc(localizedImageAlt("logo", logo))}" width="112" height="90">
  </a>`;
}
function languageSelect() {
  return `<label class="language-wrap" aria-label="${esc(t("languageLabel"))}">
    <span class="language-globe">◎</span>
    <select class="language-select" data-language aria-label="${esc(t("languageLabel"))}">
      ${LOCALES.map((locale) => `<option value="${locale}" ${locale === state.locale ? "selected" : ""}>${locale.toUpperCase()}</option>`).join("")}
    </select>
  </label>`;
}
function header() {
  return `<header class="site-header">
    <div class="header-inner">
      ${brand()}
      <button class="mobile-menu-toggle icon-button" data-menu-toggle aria-label="${esc(t("menu"))}">${icon("menu")}</button>
      <nav class="main-nav" data-main-nav aria-label="${esc(t("menu"))}">
        <a href="${routeFor("/")}" data-route="/" class="${state.route.page === "home" ? "nav-active" : ""}">${esc(t("navHome"))}</a>
        ${["PC", "Android", "iOS"].map((platform) => `<a href="${routeFor(platformPath(platform))}" data-route="${platformPath(platform)}" class="${state.route.page === "platform" && state.route.platform === platform ? "nav-active" : ""}">${esc(platform === "PC" ? t("navPc") : platform === "Android" ? t("navAndroid") : t("navIos"))}</a>`).join("")}
        <a href="${routeFor(platformPath("PlayStation"))}" data-route="${platformPath("PlayStation")}" class="${state.route.page === "platform" && state.route.platform === "PlayStation" ? "nav-active" : ""}">${esc(t("navPlaystation"))}</a>
        <a href="${routeFor("/news")}" data-route="/news" class="${state.route.page === "news" ? "nav-active" : ""}">${esc(t("navEditorial"))}</a>
      </nav>
      <div class="header-actions">
        <button class="icon-button search-toggle" data-search-toggle aria-label="${esc(t("search"))}">${icon("search")}</button>
        ${languageSelect()}
      </div>
    </div>
    <form class="header-search" data-header-search>
      <input type="search" name="q" placeholder="${esc(t("searchPlaceholder"))}" aria-label="${esc(t("search"))}" aria-controls="header-search-suggestions" aria-expanded="false" autocomplete="off">
      <button class="button button-primary" type="submit">${icon("search")}<span>${esc(t("search"))}</span></button>
      <div class="search-suggestions" id="header-search-suggestions" data-search-suggestions hidden></div>
    </form>
  </header>`;
}
function footer() {
  const year = new Date().getFullYear();
  const socialLinks = state.data.socialLinks || [];
  const platformLinks = socialLinks.filter((link) => socialNetwork(link.label));
  const otherLinks = socialLinks.filter((link) => !socialNetwork(link.label));
  const socialIcons = platformLinks.map((link) => {
    const network = socialNetwork(link.label);
    return `<a class="social-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(link.label)}" title="${esc(link.label)}">${socialIcon(network)}</a>`;
  }).join("");
  return `<footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        ${brand()}
        ${socialIcons ? `<div class="footer-socials">${socialIcons}</div>` : ""}
        <p>${esc(t("copyright"))}</p>
      </div>
      <nav class="footer-links" aria-label="${esc(t("footerNav"))}">
        <a href="${routeFor("/about")}" data-route="/about">${esc(t("about"))}</a>
        <a href="${routeFor("/contact")}" data-route="/contact">${esc(t("contact"))}</a>
        <a href="${routeFor("/privacy-policy")}" data-route="/privacy-policy">${esc(t("privacy"))}</a>
        <a href="${routeFor("/terms")}" data-route="/terms">${esc(t("terms"))}</a>
        <a href="${routeFor("/dmca")}" data-route="/dmca">${esc(t("dmca"))}</a>
        <a href="${routeFor("/cookie-policy")}" data-route="/cookie-policy">${esc(t("cookies"))}</a>
        ${otherLinks.map((link) => `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join("")}
        <button class="footer-chat-launcher" type="button" data-open-chat>${esc(t("chatWithUs"))}</button>
      </nav>
      <div class="footer-bottom"><span>© ${year} OyunTap</span><span>${esc(t("copyright"))}</span></div>
    </div>
  </footer>`;
}
function platformIcon(platform) {
  const symbol = PLATFORM_META[platform] || "◈";
  const name = localizedPlatform(platform);
  return `<span class="platform-symbol" title="${esc(name)}" aria-label="${esc(name)}">${symbol}</span>`;
}
function ratingStars(value) {
  const filled = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return `<span class="rating-stars" aria-hidden="true">${"★".repeat(filled)}${"☆".repeat(5 - filled)}</span>`;
}
function compareGameRatings(a, b) {
  return Number(Number(b.ratingCount) > 0) - Number(Number(a.ratingCount) > 0)
    || Number(b.ratingAverage || 0) - Number(a.ratingAverage || 0)
    || Number(b.ratingCount || 0) - Number(a.ratingCount || 0)
    || Number(b.featured) - Number(a.featured);
}
function compareReleaseDate(a, b) {
  return (b.release_date || "").localeCompare(a.release_date || "")
    || a.title.localeCompare(b.title, state.locale);
}
function playstationGeneration(game) {
  return Math.max(0, ...(game.platforms || [])
    .filter((platform) => /^PS[1-5]$/.test(platform))
    .map((platform) => Number(platform.slice(2))));
}
function gameCard(game, index = 0) {
  const path = `/game/${encodeURIComponent(game.slug)}`;
  const download = game.downloads?.[0];
  const ratingCount = Number(game.ratingCount || 0);
  const ratingAverage = Number(game.ratingAverage || 0);
  const metadata = gameMetadata(game);
  const quickDetails = [
    metadata.fileSize ? `${t("fileSize")}: ${metadata.fileSize}` : "",
    metadata.version ? `${t("versionLabel")}: ${metadata.version}` : ""
  ].filter(Boolean);
  return `<article class="game-card reveal" style="--card-delay:${Math.min(index, 6) * 55}ms">
    <a class="game-cover" href="${routeFor(path)}" data-route="${path}" aria-label="${esc(t("viewGame"))}: ${esc(game.title)}">
      <img src="${esc(game.cover)}" alt="${esc(localizedImageAlt("cover", game.title))}" width="600" height="800" loading="lazy" decoding="async">
      <span class="cover-shade"></span>
      <span class="card-platform">${(game.platforms || []).slice(0, 3).map(platformIcon).join("")}</span>
      <span class="card-hover"><span>${esc(t("viewGame"))} ${icon("arrow")}</span></span>
    </a>
    <div class="game-card-info">
      <a class="game-card-title" href="${routeFor(path)}" data-route="${path}">${esc(game.title)}</a>
      <div class="game-card-meta"><span>${esc(localizedGenre(game.genre))}</span><span>${esc(String(game.year || ""))}</span></div>
      ${ratingCount ? `<div class="game-card-rating" aria-label="${esc(t("rating"))}: ${ratingAverage.toFixed(1)} / 5, ${ratingCount} ${esc(t("reviewsCount"))}">${ratingStars(ratingAverage)}<span>${ratingAverage.toFixed(1)} · ${ratingCount}</span></div>` : ""}
      ${quickDetails.length ? `<div class="game-card-specs">${quickDetails.map((detail) => `<span>${esc(detail)}</span>`).join("")}</div>` : ""}
      ${download?.url ? `<a class="card-download" href="${esc(download.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("downloadButton"))} ${esc(game.title)}">${icon("download")}<span>${esc(t("downloadButton"))}</span></a>` : ""}
    </div>
  </article>`;
}
function gameDownloadOption(game, download, index) {
  return `<div class="download-link-option">
    <a class="button ${index === 0 ? "button-primary" : "button-secondary"} download-button" href="${esc(download.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("downloadButton"))}: ${esc(game.title)}">
      ${icon("download")}<span>${esc(t("downloadButton"))}</span>${download.label || download.platform ? `<small>${esc([download.label, download.platform].filter(Boolean).join(" · "))}</small>` : ""}
    </a>
    <button class="link-report-button" type="button" data-report-download data-game-slug="${esc(game.slug)}" data-download-url="${esc(download.url)}" aria-label="${esc(t("reportBrokenLink"))}: ${esc(game.title)}">${esc(t("reportBrokenLink"))}</button>
  </div>`;
}
function youtubeVideoId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const id = host === "youtu.be"
      ? url.pathname.split("/").filter(Boolean)[0]
      : host === "youtube.com" || host === "youtube-nocookie.com"
        ? url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1]
        : "";
    return id && /^[\w-]{11}$/.test(id) ? id : "";
  } catch {
    return "";
  }
}
function carousel(id, games) {
  if (!games.length) return `<div class="empty-inline">${esc(t("sectionNoGames"))}</div>`;
  return `<div class="carousel-wrap">
    <button class="carousel-arrow carousel-prev" data-carousel-prev="${id}" aria-label="${esc(t("previousSlide"))}">${icon("left")}</button>
    <div class="game-grid game-carousel" data-carousel="${id}">${games.map(gameCard).join("")}</div>
    <button class="carousel-arrow carousel-next" data-carousel-next="${id}" aria-label="${esc(t("nextSlide"))}">${icon("right")}</button>
  </div>`;
}
function sectionGames(section) {
  const games = state.data.games;
  if (section.id === "new-releases") return [...games].sort(compareReleaseDate).slice(0, 10);
  if (section.id === "popular") return [...games].sort((a, b) => compareGameRatings(a, b) || a.title.localeCompare(b.title, state.locale)).slice(0, 10);
  if (section.id === "playstation") {
    return games.filter((game) => playstationGeneration(game) > 0)
      .sort((a, b) => playstationGeneration(b) - playstationGeneration(a) || compareReleaseDate(a, b)).slice(0, 10);
  }
  return games.filter((game) => game.platforms.includes(PLATFORM_SECTION[section.id]))
    .sort(compareReleaseDate).slice(0, 10);
}
function sectionView(section) {
  const games = sectionGames(section);
  const key = SECTION_LABELS[section.id];
  const viewAllPath = PLATFORM_SECTION[section.id]
    ? platformPath(PLATFORM_SECTION[section.id])
    : section.id === "playstation" ? platformPath("PlayStation")
      : section.id === "new-releases" ? "/search?sort=newest" : "/search";
  if (!games.length) return "";
  return `<section class="collection-section">
    <div class="section-heading">
      <div><span class="section-kicker">OyunTap / ${esc(String(section.sort_order + 1).padStart(2, "0"))}</span>
        <h2>${esc(t(key))}</h2></div>
      <a class="text-link" href="${routeFor(viewAllPath)}" data-route="${viewAllPath}">
        ${esc(t("viewAll"))} ${icon("arrow")}
      </a>
    </div>
    ${carousel(section.id, games)}
  </section>`;
}
const EDITORIAL_CONTENT = {
  az: {
    title: "Xəbərlər, bələdçilər və icmallar",
    intro: "Oyun seçimini asanlaşdıran kataloq qeydləri, praktik məsləhətlər və oyunçu rəylərini anlamaq üçün qısa icmallar.",
    items: [
      { type: "Kataloq xəbəri", title: "Oyun kataloqunda nələrə baxmalı?", excerpt: "Platforma, janr, buraxılış ili və mövcud məlumatları yoxlayaraq axtarışa başla.", body: "OyunTap kataloqu oyunları platforma və janr üzrə nəzərdən keçirməyə kömək edir. Oyunun səhifəsində təqdim edilən buraxılış ili, ekran görüntüləri və digər məlumatlar seçim etməzdən əvvəl faydalı kontekst yaradır. Əlavə məlumat verilməyibsə, onu təxmin etmək əvəzinə boş saxlamaq daha doğrudur." },
      { type: "Bələdçi", title: "Oyun seçərkən platformanı əvvəlcədən müəyyən et", excerpt: "PC, Android, iOS və PlayStation siyahıları arasında keçid edərək uyğun oyunları daralt.", body: "Əvvəlcə istifadə etdiyin platformanı seç, sonra janr və buraxılış tarixinə görə kataloqa bax. Platforma filtri uyğun olmayan nəticələri azaldır. PC oyunları üçün sistem tələblərini, mobil oyunlar üçün isə göstərilən versiya və ölçü məlumatlarını yükləməzdən əvvəl nəzərdən keçir." },
      { type: "İcmal", title: "Ulduz reytinqini necə oxumalı?", excerpt: "Orta bal ümumi mənzərə verir; rəylər isə oyunçuların təcrübəsini izah edir.", body: "Reytinqi oyunun yeganə keyfiyyət ölçüsü kimi qəbul etmə. Səs sayına və rəylərin məzmununa da bax: az sayda qiymətləndirmə ümumi fikri tam əks etdirməyə bilər. OyunTap-da rəylər dərc edilməzdən əvvəl yoxlanılır və oyunçuların təcrübəsini bölüşməsinə imkan verir." }
    ]
  },
  en: {
    title: "News, guides, and reviews",
    intro: "Catalog notes, practical tips, and short explainers to help you choose a game with confidence.",
    items: [
      { type: "Catalog news", title: "What to check in a game listing", excerpt: "Start with the platform, genre, release year, and the details available for each game.", body: "The OyunTap catalog helps you browse games by platform and genre. A game's release year, screenshots, and other listed details add useful context before you decide. When information has not been supplied, leaving it unknown is better than guessing." },
      { type: "Guide", title: "Choose your platform before browsing", excerpt: "Move between PC, Android, iOS, and PlayStation collections to narrow your options.", body: "Start with the platform you use, then browse by genre and release date. Platform filters reduce unrelated results. Check PC system requirements, and review any listed version or file-size information for mobile games before downloading." },
      { type: "Review", title: "How to read a star rating", excerpt: "A score gives a quick overview; written reviews add the players' perspective.", body: "Treat a rating as one signal, not the only measure of a game's quality. Consider the number of ratings and read the comments: a small sample may not reflect a broad consensus. OyunTap reviews are moderated before publication so players can share their experience." }
    ]
  },
  ru: {
    title: "Новости, гайды и обзоры",
    intro: "Заметки о каталоге, практические советы и короткие обзоры, которые помогут выбрать игру.",
    items: [
      { type: "Новости каталога", title: "На что смотреть в карточке игры", excerpt: "Начните с платформы, жанра, года выпуска и доступных сведений.", body: "Каталог OyunTap помогает просматривать игры по платформам и жанрам. Год выпуска, скриншоты и другие указанные сведения дают полезный контекст перед выбором. Если информация не предоставлена, лучше оставить её неизвестной, а не угадывать." },
      { type: "Гайд", title: "Сначала выберите платформу", excerpt: "Переключайтесь между PC, Android, iOS и PlayStation, чтобы сузить список.", body: "Сначала выберите платформу, которой пользуетесь, затем просматривайте игры по жанру и дате выхода. Фильтр платформы уменьшает число неподходящих результатов. Перед загрузкой проверьте системные требования PC-игр, а также указанную версию и размер мобильных игр." },
      { type: "Обзор", title: "Как понимать звёздный рейтинг", excerpt: "Оценка помогает быстро сориентироваться, а отзывы раскрывают опыт игроков.", body: "Не считайте рейтинг единственным показателем качества игры. Учитывайте количество оценок и читайте отзывы: небольшая выборка может не отражать общее мнение. Отзывы на OyunTap проверяются перед публикацией, чтобы игроки могли поделиться своим опытом." }
    ]
  },
  tr: {
    title: "Haberler, rehberler ve incelemeler",
    intro: "Oyun seçimini kolaylaştıran katalog notları, pratik ipuçları ve kısa değerlendirmeler.",
    items: [
      { type: "Katalog haberi", title: "Oyun sayfasında nelere bakmalı?", excerpt: "Platform, tür, çıkış yılı ve mevcut oyun bilgileriyle başlayın.", body: "OyunTap kataloğu oyunları platform ve türe göre incelemenize yardımcı olur. Çıkış yılı, ekran görüntüleri ve listelenen diğer bilgiler seçimden önce fikir verir. Bilgi eklenmemişse tahmin etmek yerine bilinmiyor olarak bırakmak daha doğrudur." },
      { type: "Rehber", title: "Önce platformunuzu seçin", excerpt: "PC, Android, iOS ve PlayStation koleksiyonları arasında geçiş yaparak seçenekleri daraltın.", body: "Önce kullandığınız platformu seçin, ardından tür ve çıkış tarihine göre göz atın. Platform filtresi ilgisiz sonuçları azaltır. İndirmeden önce PC oyunlarının sistem gereksinimlerini, mobil oyunlarda ise belirtilen sürüm ve dosya boyutunu kontrol edin." },
      { type: "İnceleme", title: "Yıldız puanı nasıl okunur?", excerpt: "Puan genel bir fikir verir; yazılı yorumlar oyuncu deneyimini açıklar.", body: "Puanı oyunun kalitesini belirleyen tek ölçüt olarak görmeyin. Puan sayısını dikkate alın ve yorumları okuyun: az sayıda değerlendirme genel görüşü yansıtmayabilir. OyunTap yorumları yayımlanmadan önce incelenir ve oyuncuların deneyimlerini paylaşmasına yardımcı olur." }
    ]
  }
};
function editorialPreview() {
  const content = EDITORIAL_CONTENT[state.locale] || EDITORIAL_CONTENT.en;
  return `<section class="editorial-preview" aria-labelledby="editorial-preview-title">
    <div class="section-heading">
      <div><span class="section-kicker">OyunTap / ${esc(t("navEditorial"))}</span><h2 id="editorial-preview-title">${esc(content.title)}</h2></div>
      <a class="text-link" href="${routeFor("/news")}" data-route="/news">${esc(t("viewAll"))} ${icon("arrow")}</a>
    </div>
    <div class="editorial-grid">${content.items.map((item) => `<article class="editorial-card">
      <span class="editorial-tag">${esc(item.type)}</span><h3>${esc(item.title)}</h3><p>${esc(item.excerpt)}</p>
      <a href="${routeFor("/news")}" data-route="/news" aria-label="${esc(t("navEditorial"))}: ${esc(item.title)}">${esc(t("viewAll"))} ${icon("arrow")}</a>
    </article>`).join("")}</div>
  </section>`;
}
function editorialPage() {
  const content = EDITORIAL_CONTENT[state.locale] || EDITORIAL_CONTENT.en;
  setSeo(`${content.title} | OyunTap`, content.intro, "", "/news");
  return `<main class="content-shell editorial-page">
    <header class="editorial-page-heading"><span class="section-kicker">OyunTap / ${esc(t("navEditorial"))}</span><h1>${esc(content.title)}</h1><p>${esc(content.intro)}</p></header>
    <div class="editorial-grid editorial-articles">${content.items.map((item) => `<article class="editorial-card editorial-article">
      <span class="editorial-tag">${esc(item.type)}</span><h2>${esc(item.title)}</h2><p class="editorial-excerpt">${esc(item.excerpt)}</p><p>${esc(item.body)}</p>
    </article>`).join("")}</div>
  </main>`;
}
function heroSlider() {
  const banners = state.data.banners;
  if (!banners.length) return `<section class="hero hero-empty"><div class="hero-empty-content"><span class="eyebrow">${esc(t("scrollHint"))}</span><h1>${esc(state.data.logo)}<br><span>${esc(t("playNow"))}</span></h1><p class="hero-context">${esc(t("heroContext"))}</p><a class="button button-primary" href="${routeFor("/search")}" data-route="/search">${esc(t("explore"))} ${icon("arrow")}</a></div></section>`;
  const banner = banners[state.currentBanner % banners.length];
  const linkedGame = state.data.games.find((game) => game.id === banner.game_id);
  const localizedBannerDescription = localizedText(banner, "descriptions")
    || (state.locale === "az" ? "" : banner.description);
  const description = localizedBannerDescription || (linkedGame && localizedText(linkedGame)) || t("scrollHint");
  const route = linkedGame ? `/game/${encodeURIComponent(linkedGame.slug)}` : "/search";
  return `<section class="hero" aria-roledescription="carousel">
    ${banners.map((item, index) => `<img class="hero-image ${index === state.currentBanner ? "hero-image-active" : ""}" src="${esc(item.image)}" alt="${esc(localizedImageAlt("banner", item.title))}" width="1600" height="900" ${index === state.currentBanner ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">`).join("")}
    <div class="hero-scrim"></div>
    <div class="hero-content">
      <span class="eyebrow"><span class="live-dot"></span>${esc(t("explore"))} <span class="eyebrow-separator">/</span> ${esc(linkedGame?.platforms?.join(" · ") || "OyunTap")}</span>
      <h1>${esc(banner.title)}</h1>
      <p>${esc(description)}</p>
      <p class="hero-context">${esc(t("heroContext"))}</p>
      <div class="hero-actions"><a class="button button-primary" href="${routeFor(route)}" data-route="${route}">${esc(t("viewGame"))} ${icon("arrow")}</a>
        ${linkedGame ? `<span class="hero-genre">${esc(localizedGenre(linkedGame.genre))} <i></i> ${esc(String(linkedGame.year || ""))}</span>` : ""}
      </div>
    </div>
    <div class="hero-controls">
      <button class="icon-button hero-arrow" data-slide="-1" aria-label="${esc(t("previousSlide"))}">${icon("left")}</button>
      <div class="hero-dots">${banners.map((_, index) => `<button class="hero-dot ${index === state.currentBanner ? "dot-active" : ""}" data-slide-to="${index}" aria-label="${esc(t("slide"))} ${index + 1}"></button>`).join("")}</div>
      <button class="icon-button hero-arrow" data-slide="1" aria-label="${esc(t("nextSlide"))}">${icon("right")}</button>
    </div>
    <div class="hero-count"><span>${String(state.currentBanner + 1).padStart(2, "0")}</span><i></i>${String(banners.length).padStart(2, "0")}</div>
  </section>`;
}
function platformNav() {
  return `<section class="platform-strip">
    <div class="platform-strip-heading"><span class="section-kicker">${esc(t("platforms"))}</span><span class="platform-scroll-hint">${esc(t("allGames"))} <span>↘</span></span></div>
    <div class="platform-list">
      ${PLATFORMS.map((platform) => `<a class="platform-tile ${state.activePlatform === platform ? "platform-active" : ""}" href="${routeFor(platformPath(platform))}" data-route="${platformPath(platform)}">
        <img class="platform-tile-image" src="${PLATFORM_ART[platform]}" alt="${esc(localizedImageAlt("platform", localizedPlatform(platform)))}" width="72" height="72" loading="lazy" decoding="async">
        <span>${esc(platform)}</span>
      </a>`).join("")}
    </div>
  </section>`;
}
function homePage() {
  const sections = state.data.sections.filter((section) => section.visible);
  setSeo(state.locale === "az" ? "Yeni oyununu kəşf et" : state.locale === "ru" ? "Найди свою следующую игру" : state.locale === "tr" ? "Sıradaki oyununu keşfet" : "Discover your next game", t("homeSummary"), state.data.banners[0]?.image, "/");
  return `<main class="page-main home-page">
    ${heroSlider()}
    <div class="content-shell">
      ${platformNav()}
      <div class="collections">${sections.map(sectionView).join("")}</div>
      ${editorialPreview()}
    </div>
  </main>`;
}
function gameReviewSection(game) {
  const count = Number(game.ratingCount || 0);
  const average = Number(game.ratingAverage || 0);
  return `<section class="detail-section game-reviews" aria-labelledby="game-reviews-heading">
    <div class="detail-section-heading">
      <div><span class="section-kicker">03 / OyunTap</span><h2 id="game-reviews-heading">${esc(t("reviews"))}</h2></div>
      <div class="rating-summary">${count
        ? `${ratingStars(average)}<strong>${average.toFixed(1)}</strong><span>${count} ${esc(t("reviewsCount"))}</span>`
        : `<span>${esc(t("noRatings"))}</span>`}</div>
    </div>
    <p class="review-moderation-note">${esc(t("reviewModerationNote"))}</p>
    <div class="public-review-list" data-game-review-list>${esc(t("loadingReviews"))}</div>
    <form class="review-form" data-review-form data-game-slug="${esc(game.slug)}">
      <h3>${esc(t("leaveReview"))}</h3>
      <label>${esc(t("reviewName"))}<input name="display_name" minlength="2" maxlength="40" autocomplete="name" required></label>
      <fieldset class="review-rating-field"><legend>${esc(t("ratingPrompt"))}</legend>
        <input type="hidden" name="rating" value="0" data-review-rating>
        <div class="review-rating-buttons" role="group" aria-label="${esc(t("ratingPrompt"))}">
          ${[1, 2, 3, 4, 5].map((rating) => `<button type="button" class="review-rating-button" data-review-rating-button="${rating}" aria-label="${rating}/5" aria-pressed="false">★</button>`).join("")}
        </div>
      </fieldset>
      <label>${esc(t("reviewText"))}<textarea name="body" minlength="10" maxlength="1500" rows="4" required></textarea></label>
      <button class="button button-primary" type="submit">${esc(t("submitReview"))}</button>
    </form>
  </section>`;
}
function publicReviewListMarkup(reviews) {
  if (!reviews.length) return `<p class="empty-inline">${esc(t("noReviews"))}</p>`;
  return reviews.map((review) => {
    const date = new Date(review.created_at);
    const timestamp = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(state.locale);
    return `<article class="public-review">
      <div class="public-review-heading">
        <div><strong>${esc(review.display_name)}</strong>${timestamp ? `<time datetime="${esc(review.created_at)}">${esc(timestamp)}</time>` : ""}</div>
        <span class="review-score">${ratingStars(review.rating)}<b>${Number(review.rating)}/5</b></span>
      </div>
      <p class="public-review-body">${esc(review.body)}</p>
      ${review.admin_reply ? `<div class="admin-review-reply">
        <div class="review-reply-author">${review.admin_reply_avatar
          ? `<img src="${esc(review.admin_reply_avatar)}" alt="" width="34" height="34" loading="lazy" decoding="async">`
          : `<span class="review-avatar-fallback">${esc(String(review.admin_reply_name || "A").slice(0, 1).toUpperCase())}</span>`}
          <strong>${esc(review.admin_reply_name)}</strong><span>${esc(t("adminReply"))}</span></div>
        <p>${esc(review.admin_reply)}</p>
      </div>` : ""}
    </article>`;
  }).join("");
}
async function loadGameReviews(game) {
  const list = document.querySelector("[data-game-review-list]");
  if (!list || state.route?.page !== "game" || state.route.slug !== game.slug) return;
  const cached = state.reviewCache[game.slug];
  if (Array.isArray(cached)) {
    list.innerHTML = publicReviewListMarkup(cached);
    return;
  }
  try {
    const reviews = await api(`/api/game/${encodeURIComponent(game.slug)}/reviews`);
    if (!Array.isArray(reviews)) throw new Error("Review response is invalid.");
    if (state.route?.page !== "game" || state.route.slug !== game.slug) return;
    state.reviewCache[game.slug] = reviews;
    list.innerHTML = publicReviewListMarkup(reviews);
  } catch (error) {
    console.error("Could not load game reviews:", error);
    if (state.route?.page === "game" && state.route.slug === game.slug) {
      list.innerHTML = `<p class="form-error" role="alert">${esc(t("reviewLoadError"))}</p>`;
    }
  }
}
function gamePage(game) {
  if (!game) {
    setSeo(t("notFound"), t("notFound"), "", `/game/${state.route.slug}`);
    return `<main class="content-shell not-found"><span class="eyebrow">404 / ${esc(t("notFound"))}</span><h1>${esc(t("notFound"))}</h1><a class="button button-primary" href="${routeFor("/")}" data-route="/">${esc(t("navHome"))}</a></main>`;
  }
  const path = `/game/${encodeURIComponent(game.slug)}`;
  const description = localizedText(game) || t("noDescription");
  const platforms = Array.isArray(game.platforms) ? game.platforms : [];
  const downloads = Array.isArray(game.downloads) ? game.downloads : [];
  const copy = GAME_CONTENT_LABELS[state.locale] || GAME_CONTENT_LABELS.en;
  const sectionContent = game.descriptions?._sections?.[state.locale] || {};
  const gameMetadata = game.descriptions?._metadata || {};
  const minimumRequirements = gameMetadata.minimumRequirements || game.requirements || "";
  const recommendedRequirements = gameMetadata.recommendedRequirements || "";
  const requirementsText = [minimumRequirements, recommendedRequirements].filter(Boolean).join(" · ");
  const localizedTitle = state.locale === "az"
    ? `${game.title} (${platforms.join(", ")}) – Oyun məlumatı və sistem tələbləri | OyunTap`
    : state.locale === "ru"
      ? `${game.title} (${platforms.join(", ")}) — описание и требования | OyunTap`
      : state.locale === "tr"
        ? `${game.title} (${platforms.join(", ")}) – Oyun bilgileri ve sistem gereksinimleri | OyunTap`
        : `${game.title} (${platforms.join(", ")}) – Gameplay, System Requirements & Details | OyunTap`;
  const metaDescription = gameMetaDescription(game.title, platforms, description, localizedGenre(game.genre), state.locale);
  const defaultFaqItems = [
    [copy.qPlatforms, platforms.join(", ") || copy.unavailable],
    [copy.qRequirements, requirementsText || copy.unavailable],
    [copy.qDownload, downloads.length ? copy.downloadable : t("noDownloads")]
  ];
  const faqItems = [
    ...(Array.isArray(sectionContent.faqs) ? sectionContent.faqs.map((faq) => [faq.question, faq.answer]) : []),
    ...defaultFaqItems
  ].slice(0, 10);
  const canonicalUrl = `${location.origin}${routeFor(path)}`;
  const imageUrls = [...new Set([game.hero, game.cover, ...(game.screenshots || [])].filter(Boolean))];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name: game.title,
        description,
        image: imageUrls.map((image) => new URL(image, location.origin).href),
        genre: game.genre,
        gamePlatform: platforms,
        operatingSystem: platforms.join(", "),
        applicationCategory: "Game",
        datePublished: game.release_date || undefined,
        ...(gameMetadata.developer ? { author: { "@type": "Organization", name: gameMetadata.developer } } : {}),
        ...(gameMetadata.publisher ? { publisher: { "@type": "Organization", name: gameMetadata.publisher } } : {}),
        ...(Number(game.ratingCount) > 0 ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(game.ratingAverage),
            ratingCount: Number(game.ratingCount),
            bestRating: 5,
            worstRating: 1
          }
        } : {}),
        url: canonicalUrl
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "OyunTap", item: `${location.origin}${routeFor("/")}` },
          { "@type": "ListItem", position: 2, name: platforms[0] || game.genre, item: `${location.origin}${routeFor(platformPath(platforms[0] || "PC"))}` },
          { "@type": "ListItem", position: 3, name: game.title, item: canonicalUrl }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map(([question, answer]) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      }
    ]
  };
  setSeo(localizedTitle, metaDescription, game.hero || game.cover, path, structuredData);
  if (state.mediaSlug !== game.slug) {
    state.mediaSlug = game.slug;
    state.mediaIndex = 0;
  }
  const trailerUrl = game.trailer || "";
  const trailerId = youtubeVideoId(trailerUrl);
  const media = [
    ...(trailerId ? [{ type: "youtube", url: trailerUrl, id: trailerId }] : trailerUrl ? [{ type: "video", url: trailerUrl }] : []),
    ...[...new Set([game.cover, ...(game.screenshots || [])])].map((url) => ({ type: "image", url }))
  ];
  state.mediaIndex = Math.min(state.mediaIndex, media.length - 1);
  const activeMedia = media[state.mediaIndex];
  const activeMediaView = activeMedia?.type === "youtube"
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(activeMedia.id)}?playsinline=1&rel=0" title="${esc(localizedImageAlt("trailer", game.title))}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    : activeMedia?.type === "video"
      ? `<video src="${esc(activeMedia.url)}" controls playsinline webkit-playsinline preload="metadata" poster="${esc(game.cover)}">${esc(t("gameMedia"))}</video>`
      : activeMedia
        ? `<button class="game-media-image" type="button" data-lightbox="${esc(activeMedia.url)}" data-lightbox-alt="${esc(localizedImageAlt("screenshot", game.title, state.mediaIndex + 1))}" aria-label="${esc(t("screenshots"))}"><img src="${esc(activeMedia.url)}" alt="${esc(localizedImageAlt("screenshot", game.title, state.mediaIndex + 1))}" width="1600" height="900" loading="lazy" decoding="async"></button>`
        : "";
  return `<main class="game-detail">
    <section class="detail-hero">
      <div class="detail-hero-image"><img src="${esc(game.hero || game.cover)}" alt="${esc(localizedImageAlt("detail", game.title))}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></div>
      <div class="detail-hero-shade"></div>
    </section>
    <div class="content-shell detail-content">
      ${media.length ? `<section class="game-media-gallery" aria-label="${esc(t("gameMedia"))}">
        <div class="detail-section-heading"><div><span class="section-kicker">01 / OyunTap</span><h2>${esc(t("gameMedia"))}</h2></div></div>
        <div class="game-media-stage">${activeMediaView}</div>
        <div class="media-thumbnails-wrap">
          ${media.length > 4 ? `<button class="icon-button media-scroll-button" type="button" data-media-scroll="-1" aria-label="${esc(t("previous"))} ${esc(t("screenshots"))}">${icon("left")}</button>` : ""}
          <div class="media-thumbnails" data-media-thumbnails>
            ${media.map((item, index) => `<button class="media-thumbnail ${index === state.mediaIndex ? "media-thumbnail-active" : ""}" type="button" data-media-index="${index}" aria-label="${esc(item.type === "image" ? `${t("screenshots")} ${index + 1}` : `${t("gameMedia")} ${index + 1}`)}" aria-pressed="${index === state.mediaIndex}">
              <img src="${esc(item.type === "image" ? item.url : game.cover)}" alt="${esc(item.type === "image" ? localizedImageAlt("screenshot", game.title, index + 1) : localizedImageAlt("trailer", game.title))}" width="160" height="90" loading="lazy" decoding="async">
              ${item.type !== "image" ? `<span class="media-play-icon">${icon("play")}</span>` : ""}
            </button>`).join("")}
          </div>
          ${media.length > 4 ? `<button class="icon-button media-scroll-button" type="button" data-media-scroll="1" aria-label="${esc(t("next"))} ${esc(t("screenshots"))}">${icon("right")}</button>` : ""}
        </div>
      </section>` : ""}
      <section class="detail-description" aria-labelledby="game-title">
        <nav class="game-breadcrumbs" aria-label="${esc(t("breadcrumb"))}">
          <a href="${routeFor("/")}" data-route="/">${esc(t("navHome"))}</a><span aria-hidden="true">/</span>
          <a href="${routeFor(platformPath(platforms[0] || "PC"))}" data-route="${platformPath(platforms[0] || "PC")}">${esc(platforms[0] ? localizedPlatform(platforms[0]) : localizedGenre(game.genre))}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(game.title)}</span>
        </nav>
        <div class="detail-title-block">
          <div class="platform-chips">${platforms.map((platform) => `<span>${platformIcon(platform)} ${esc(platform)}</span>`).join("")}</div>
          <h1 id="game-title">${esc(game.title)}</h1>
          <div class="detail-meta"><span>${esc(localizedGenre(game.genre))}</span>${game.year ? `<span>${esc(String(game.year))}</span>` : ""}${game.release_date ? `<span>${esc(t("releaseDate"))}: ${esc(game.release_date)}</span>` : ""}${gameMetadata.fileSize ? `<span>${esc(t("fileSize"))}: ${esc(gameMetadata.fileSize)}</span>` : ""}${gameMetadata.version ? `<span>${esc(t("versionLabel"))}: ${esc(gameMetadata.version)}</span>` : ""}${Number(game.ratingCount) > 0 ? `<span class="detail-rating">${ratingStars(game.ratingAverage)} ${Number(game.ratingAverage).toFixed(1)} · ${Number(game.ratingCount)}</span>` : ""}</div>
        </div>
      </section>
      <div class="detail-main-column">
        <article class="game-information">
          <section class="detail-section"><h2>${esc(copy.overview)}</h2><p>${esc(sectionContent.overview || description)}</p></section>
          ${adSlot("in-article")}
          <section class="detail-section"><h2>${esc(copy.gameplay)}</h2><p>${esc(sectionContent.gameplay || copy.unavailable)}</p></section>
          ${platforms.includes("PC") ? `<section class="detail-section"><h2>${esc(t("requirements"))}</h2><div class="requirements-card"><span class="requirement-icon">▣</span><div>${minimumRequirements ? `<p><strong>${esc(t("minimumRequirements"))}:</strong> ${esc(minimumRequirements)}</p>` : ""}${recommendedRequirements ? `<p><strong>${esc(t("recommendedRequirements"))}:</strong> ${esc(recommendedRequirements)}</p>` : ""}${!requirementsText ? `<p>${esc(copy.unavailable)}</p>` : ""}</div></div></section>` : ""}
          <section class="detail-section">
            <h2>${esc(copy.installation)}</h2>
            <p>${esc(sectionContent.installation || copy.supported)}</p>
            <p>${esc(platforms.join(" · "))}</p>
            ${downloads.length
              ? `<div class="inline-download-links" role="group" aria-label="${esc(t("download"))}">${downloads.map((download, index) => gameDownloadOption(game, download, index)).join("")}</div>`
              : `<p>${esc(t("noDownloads"))}</p>`}
          </section>
          <section class="detail-section game-faq"><h2>${esc(copy.faq)}</h2>${faqItems.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}</section>
        </article>
        ${gameReviewSection(game)}
      </div>
    </div>
  </main>`;
}
function infoPage(slug) {
  const page = slug === "privacy" ? "privacy-policy" : slug;
  const heading = page === "about" ? t("about")
    : page === "contact" ? t("contact")
      : page === "privacy-policy" ? t("privacy")
        : page === "terms" ? t("terms")
          : page === "dmca" ? t("dmca") : t("cookies");
  const [intro, sections] = LEGAL_COPY[state.locale]?.[page === "privacy-policy" ? "privacy" : page] || LEGAL_COPY.en.about;
  const canonicalPath = page === "privacy-policy" ? "/privacy-policy" : `/${page}`;
  setSeo(`${heading} | OyunTap`, intro, "", canonicalPath);
  const sectionMarkup = sections.map(([title, text]) => `<section class="info-section"><h2>${esc(title)}</h2><p>${esc(text)}</p></section>`).join("");
  const email = state.data.contactEmail;
  const formCopy = CONTACT_FORM_LABELS[state.locale] || CONTACT_FORM_LABELS.en;
  const contactMarkup = page === "contact" ? `<section class="contact-panel">
    ${email ? `<p>${state.locale === "az" ? "Birbaşa e-poçt" : state.locale === "ru" ? "Электронная почта" : state.locale === "tr" ? "E-posta" : "Direct email"}: <a href="mailto:${esc(email)}">${esc(email)}</a></p>` : `<p class="contact-notice" role="note">${esc(formCopy.emailMissing)}</p>`}
    <form class="contact-form" data-contact-form data-contact-email="${esc(email)}">
      <label>${esc(formCopy.name)}<input name="name" autocomplete="name" required maxlength="100"></label>
      <label>${esc(formCopy.email)}<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
      <label>${esc(formCopy.subject)}<input name="subject" required maxlength="120"></label>
      <label>${esc(formCopy.message)}<textarea name="message" rows="5" required minlength="10" maxlength="4000"></textarea></label>
      <button class="button button-primary" type="submit">${esc(formCopy.send)} ${icon("arrow")}</button>
      <p class="contact-notice">${esc(state.locale === "az" ? "Göndər düyməsi e-poçt tətbiqinizi açacaq." : state.locale === "ru" ? "Кнопка откроет почтовое приложение." : state.locale === "tr" ? "Gönder düğmesi e-posta uygulamanızı açar." : "Submitting opens your email app.")}</p>
    </form>
  </section>` : "";
  const adsSettings = page === "privacy-policy" ? `<p class="privacy-ads-settings"><a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">${esc(state.locale === "az" ? "Google Ads Settings — reklam seçimləri" : state.locale === "ru" ? "Настройки Google Ads" : state.locale === "tr" ? "Google Ads Settings — reklam tercihleri" : "Google Ads Settings — manage ad preferences")}</a></p>` : "";
  const dmcaContact = page === "dmca" ? `<p>${esc(state.locale === "az" ? "Müəllif hüquqları müraciətləri üçün" : state.locale === "ru" ? "Для обращений по авторским правам" : state.locale === "tr" ? "Telif hakkı başvuruları için" : "For copyright notices")}: ${email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : esc(state.locale === "az" ? "admin panelində əlaqə e-poçtunu təyin edin" : state.locale === "ru" ? "укажите контактную почту в панели администратора" : state.locale === "tr" ? "yönetici panelinde iletişim e-postasını ayarlayın" : "configure a contact email in admin settings")}</p>` : "";
  return `<main class="content-shell info-page"><article class="info-document"><header><span class="section-kicker">OyunTap / ${esc(heading)}</span><h1>${esc(heading)}</h1><p class="info-intro">${esc(intro)}</p></header>
    ${sectionMarkup}${adsSettings}${dmcaContact}${contactMarkup}</article></main>`;
}
function platformMatches(game, filter) {
  if (!filter || filter === "all") return true;
  if (filter === "PlayStation") return game.platforms.some((platform) => platform.startsWith("PS"));
  return game.platforms.includes(filter);
}
function gameMatchesQuery(game, query) {
  const normalized = query.trim().toLocaleLowerCase(state.locale);
  if (!normalized) return true;
  const metadata = gameMetadata(game);
  const searchable = `${game.title} ${game.genre} ${localizedGenre(game.genre)} ${game.platforms.map(localizedPlatform).join(" ")} ${metadata.fileSize || ""} ${metadata.version || ""} ${Object.values(game.descriptions || {}).filter((value) => typeof value === "string").join(" ")}`;
  return searchable.toLocaleLowerCase(state.locale).includes(normalized);
}
function updateHeaderSuggestions(query) {
  const suggestions = document.querySelector("[data-search-suggestions]");
  const input = document.querySelector("[data-header-search] input[name='q']");
  if (!suggestions || !input) return;
  const normalized = query.trim();
  if (!normalized) {
    suggestions.hidden = true;
    suggestions.replaceChildren();
    input.setAttribute("aria-expanded", "false");
    return;
  }
  const localeQuery = normalized.toLocaleLowerCase(state.locale);
  const matches = state.data.games
    .filter((game) => gameMatchesQuery(game, normalized))
    .sort((a, b) => {
      const aStarts = a.title.toLocaleLowerCase(state.locale).startsWith(localeQuery);
      const bStarts = b.title.toLocaleLowerCase(state.locale).startsWith(localeQuery);
      return Number(bStarts) - Number(aStarts)
        || compareGameRatings(a, b)
        || a.title.localeCompare(b.title, state.locale);
    })
    .slice(0, 6);
  suggestions.innerHTML = matches.length
    ? matches.map((game) => {
      const path = `/game/${encodeURIComponent(game.slug)}`;
      return `<a class="search-suggestion" href="${routeFor(path)}" data-route="${path}">
        <img src="${esc(game.cover)}" alt="${esc(localizedImageAlt("cover", game.title))}" width="56" height="72" loading="lazy" decoding="async">
        <span><strong>${esc(game.title)}</strong><small>${esc([game.platforms.map(localizedPlatform).join(" · "), localizedGenre(game.genre)].filter(Boolean).join(" · "))}</small></span>
      </a>`;
    }).join("")
    : `<p class="search-suggestions-empty">${esc(t("noResults"))}</p>`;
  suggestions.hidden = false;
  input.setAttribute("aria-expanded", "true");
}
function searchPage() {
  const params = new URLSearchParams(location.search);
  const query = state.route?.page === "platform" ? "" : params.get("q") || state.query;
  const routePlatform = state.route?.page === "platform" ? state.route.platform : "";
  const platform = routePlatform || params.get("platform") || state.activePlatform;
  const genre = params.get("genre") || state.genre;
  const sort = params.get("sort") || state.sort;
  state.query = query; state.activePlatform = platform; state.genre = genre; state.sort = sort;
  let games = state.data.games.filter((game) => {
    return gameMatchesQuery(game, query) && platformMatches(game, platform) && (genre === "all" || game.genre === genre);
  });
  if (sort === "name") games.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "newest") games.sort((a, b) => (b.release_date || "").localeCompare(a.release_date || ""));
  else games.sort(compareGameRatings);
  const categoryTitle = state.locale === "az" ? `${platform} oyunları`
    : state.locale === "ru" ? `Игры ${platform}`
      : state.locale === "tr" ? `${platform} oyunları`
        : `${platform} games`;
  const seoTitle = routePlatform ? categoryTitle : t("results");
  const seoDescription = routePlatform
    ? `${categoryTitle} — ${games.length} ${t("searchCount")}. ${t("searchPlaceholder")}`
    : t("searchPlaceholder");
  setSeo(seoTitle, seoDescription, "", routePlatform ? platformPath(platform) : `/search${location.search}`);
  const genres = [...new Set(state.data.games.map((game) => game.genre))]
    .sort((a, b) => localizedGenre(a).localeCompare(localizedGenre(b), state.locale));
  return `<main class="content-shell search-page">
    <div class="page-heading"><span class="section-kicker">OyunTap / ${esc(t("explore"))}</span><h1>${esc(routePlatform ? categoryTitle : query ? t("results") : t("allGames"))}</h1>
      <p>${games.length} ${esc(t("searchCount"))}</p></div>
    <div class="search-controls">
      <label class="search-input-wrap">${icon("search")}<input type="search" data-search-input value="${esc(query)}" placeholder="${esc(t("searchPlaceholder"))}"></label>
      <label class="select-wrap"><span class="sr-only">${esc(t("platforms"))}</span><select data-search-platform><option value="all">${esc(t("filterPlatform"))}</option>${PLATFORMS.map((value) => `<option value="${value}" ${platform === value ? "selected" : ""}>${esc(value)}</option>`).join("")}<option value="PlayStation" ${platform === "PlayStation" ? "selected" : ""}>PlayStation</option></select></label>
      <label class="select-wrap"><span class="sr-only">${esc(t("genre"))}</span><select data-search-genre><option value="all">${esc(t("filterGenre"))}</option>${genres.map((value) => `<option value="${esc(value)}" ${genre === value ? "selected" : ""}>${esc(localizedGenre(value))}</option>`).join("")}</select></label>
      <label class="select-wrap"><span class="sr-only">${esc(t("sort"))}</span><select data-search-sort><option value="popular" ${sort === "popular" ? "selected" : ""}>${esc(t("sortPopular"))}</option><option value="rating" ${sort === "rating" ? "selected" : ""}>${esc(t("sortRating"))}</option><option value="newest" ${sort === "newest" ? "selected" : ""}>${esc(t("sortNewest"))}</option><option value="name" ${sort === "name" ? "selected" : ""}>${esc(t("sortName"))}</option></select></label>
    </div>
    ${games.length ? `<div class="game-grid search-grid">${games.map(gameCard).join("")}</div>` : `<div class="empty-state" aria-live="polite"><span class="empty-glyph">⌕</span><h2>${esc(t("noResults"))}</h2><p>${esc(t("emptySearchHint"))}</p><button class="button button-secondary" type="button" data-clear-search>${esc(t("clearFilters"))}</button></div>`}
  </main>`;
}
function loginView(error = "") {
  const { email } = state.admin;
  return `<main class="admin-page"><div class="admin-login card-surface">
    <span class="section-kicker">OyunTap / ${esc(t("adminTitle"))}</span><h1>${esc(t("signIn"))}</h1>
    ${error ? `<p class="form-error" role="alert">${esc(error)}</p>` : ""}
    <p>${esc(t("adminEmailHint"))}</p>
    <form data-admin-login>
      <label>${esc(t("emailLabel"))}<input type="email" name="email" required autocomplete="username" value="${esc(email)}"></label>
      <label>${esc(t("passwordLabel"))}<input type="password" name="password" required autocomplete="current-password"></label>
      <button class="button button-primary" type="submit">${esc(t("signInButton"))} ${icon("arrow")}</button>
    </form>
  </div></main>`;
}
function adminDashboard() {
  const tabs = ["games", "banners", "homepage", "linkReports", "reviews", "siteSettings"];
  return `<main class="admin-page content-shell">
    <div class="admin-heading"><div><span class="section-kicker">OyunTap / ${esc(t("adminTitle"))}</span><h1>${esc(t("adminTitle"))}</h1></div><button class="button button-secondary" data-admin-logout>${esc(t("signOut"))}</button></div>
    <nav class="admin-tabs">${tabs.map((tab) => `<button class="admin-tab ${state.admin.tab === tab ? "admin-tab-active" : ""}" data-admin-tab="${tab}">${esc(t(tab))}</button>`).join("")}</nav>
    <section class="admin-workspace">${adminTab()}</section>
  </main>`;
}
function adminTab() {
  const { tab } = state.admin;
  if (tab === "games") return gamesAdmin();
  if (tab === "banners") return bannersAdmin();
  if (tab === "homepage") return homepageAdmin();
  if (tab === "linkReports") return linkReportsAdmin();
  if (tab === "reviews") return reviewsAdmin();
  return settingsAdmin();
}
function uploadField(label, target) {
  return `<label class="upload-control">${esc(label)}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" data-upload-target="${target}"><small>${esc(t("uploadHint"))}</small><span class="button button-secondary upload-button">${esc(t("upload"))}</span></label>`;
}
function previewableImageUrl(value) {
  try {
    const url = new URL(String(value).trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
function imagePreviewMarkup(values, altPrefix = "Game artwork preview", width = 600, height = 800) {
  const urls = values.map((value) => String(value).trim()).filter(previewableImageUrl);
  return urls.map((url, index) => `
    <span class="game-image-preview-item">
      <img src="${esc(url)}" alt="${esc(`${altPrefix}${urls.length > 1 ? ` ${index + 1}` : ""}`)}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <span class="game-image-preview-error" hidden>${esc(t("imagePreviewError"))}</span>
    </span>`).join("");
}
function updateImagePreview(input) {
  const preview = input.form?.querySelector(`[data-image-preview="${input.name}"]`);
  if (!preview) return;
  const urls = input.name === "screenshots" ? input.value.split(/\r?\n/) : [input.value];
  const title = input.form.elements.title.value.trim() || t("title");
  const kind = input.name === "screenshots" ? t("screenshots") : t(input.name);
  const altPrefix = localizedImageAlt("preview", title, kind);
  preview.innerHTML = imagePreviewMarkup(urls, altPrefix, 1600, 900);
  preview.hidden = !preview.querySelector("img");
}
function gameAdminForm(game = {}) {
  const editing = Boolean(game.id);
  const descriptions = game.descriptions || {};
  const detailedSections = descriptions._sections || {};
  const gameMetadata = descriptions._metadata || {};
  const selected = game.platforms || [];
  const links = (game.downloads || []).map((link) => link.url).filter(Boolean).join("\n");
  const genres = [...new Set([
    "Action", "Action Adventure", "Action RPG", "Adventure", "Casual", "Fighting", "Horror",
    "Open World", "Platformer", "Puzzle", "Racing", "Roguelike", "RPG", "Shooter",
    "Simulation", "Sports", "Strategy",
    ...state.data.games.map((item) => item.genre),
    game.genre
  ].filter(Boolean))].sort((a, b) => a.localeCompare(b, state.locale));
  return `<form class="admin-form game-admin-form" data-game-form data-id="${esc(game.id || "")}">
    <div class="form-heading"><h3>${esc(editing ? t("editGame") : t("addGame"))}</h3><button type="button" class="icon-button" data-close-editor aria-label="${esc(t("cancel"))}">${icon("close")}</button></div>
    <div class="form-grid">
      <label>${esc(t("title"))}<input name="title" value="${esc(game.title || "")}" required maxlength="100"></label>
      <label>${esc(t("slug"))}<input name="slug" value="${esc(game.slug || "")}" placeholder="game-title"></label>
      <label>${esc(t("genreLabel"))}<select name="genre" required><option value="" disabled ${game.genre ? "" : "selected"}>${esc(t("selectGenre"))}</option>${genres.map((genre) => `<option value="${esc(genre)}" ${genre === game.genre ? "selected" : ""}>${esc(genre)}</option>`).join("")}</select></label>
      <label>${esc(t("year"))}<input name="year" type="number" min="1970" max="2100" value="${esc(game.year || "")}"></label>
      <label>${esc(t("release"))}<input name="release_date" type="date" value="${esc(game.release_date || "")}"></label>
      <fieldset class="platform-checks"><legend>${esc(t("platformsLabel"))}</legend>${PLATFORMS.map((platform) => `<label><input type="checkbox" name="platforms" value="${platform}" ${selected.includes(platform) ? "checked" : ""}> ${esc(platform)}</label>`).join("")}</fieldset>
      <label class="field-wide">${esc(t("cover"))}<input name="cover" value="${esc(game.cover || "")}" data-image-preview-input required placeholder="https://..."></label>
      <div class="field-wide game-image-preview" data-image-preview="cover" data-preview-kind="cover">${imagePreviewMarkup(game.cover ? [game.cover] : [], localizedImageAlt("preview", game.title || t("title"), t("cover")))}</div>
      ${uploadField(t("cover"), "cover")}
      <label class="field-wide">${esc(t("hero"))}<input name="hero" value="${esc(game.hero || "")}" data-image-preview-input placeholder="https://..."></label>
      <div class="field-wide game-image-preview" data-image-preview="hero" data-preview-kind="hero">${imagePreviewMarkup(game.hero ? [game.hero] : [], localizedImageAlt("preview", game.title || t("title"), t("hero")), 1600, 900)}</div>
      ${uploadField(t("hero"), "hero")}
      <label class="field-wide">${esc(t("screenshotsLabel"))}<textarea name="screenshots" rows="3" data-image-preview-input>${esc((game.screenshots || []).join("\n"))}</textarea></label>
      <div class="field-wide game-image-preview" data-image-preview="screenshots" data-preview-kind="screenshots">${imagePreviewMarkup(game.screenshots || [], localizedImageAlt("preview", game.title || t("title"), t("screenshots")), 1600, 900)}</div>
      <label>${esc(t("trailer"))}<input name="trailer" value="${esc(game.trailer || "")}" placeholder="https://youtu.be/... or https://example.com/video.mp4"></label>
      <label>${esc(t("developerLabel"))}<input name="developer" value="${esc(gameMetadata.developer || "")}" maxlength="120"></label>
      <label>${esc(t("publisherLabel"))}<input name="publisher" value="${esc(gameMetadata.publisher || "")}" maxlength="120"></label>
      <label>${esc(t("fileSize"))}<input name="fileSize" value="${esc(gameMetadata.fileSize || "")}" maxlength="40" placeholder="12 GB"></label>
      <label>${esc(t("versionLabel"))}<input name="version" value="${esc(gameMetadata.version || "")}" maxlength="60" placeholder="1.0.0"></label>
      <label>${esc(t("minimumRequirements"))}<textarea name="requirements" rows="3">${esc(gameMetadata.minimumRequirements || game.requirements || "")}</textarea></label>
      <label>${esc(t("recommendedRequirements"))}<textarea name="recommendedRequirements" rows="3">${esc(gameMetadata.recommendedRequirements || "")}</textarea></label>
      <label class="field-wide">${esc(t("downloadsLabel"))}<textarea name="downloads" rows="3" placeholder="https://example.com/download.zip">${esc(links)}</textarea></label>
      <label class="checkbox-label"><input type="checkbox" name="featured" ${game.featured ? "checked" : ""}> ${esc(t("featuredLabel"))}</label>
    </div>
    <div class="translations-grid"><h4>${esc(t("descriptionFor"))}</h4>${LOCALES.map((locale) => `<label><span>${locale.toUpperCase()}</span><textarea name="description-${locale}" rows="4">${esc(descriptions[locale] || "")}</textarea></label>`).join("")}</div>
    <div class="translations-grid rich-sections-grid"><h4>${esc(t("gameOverview"))}</h4>${LOCALES.map((locale) => {
      const section = detailedSections[locale] || {};
      const faqText = Array.isArray(section.faqs) ? section.faqs.map((faq) => `${faq.question} | ${faq.answer}`).join("\n") : "";
      return `<details class="translation-section" ${locale === state.locale ? "open" : ""}><summary>${locale.toUpperCase()}</summary>
        <label>${esc(t("gameOverview"))}<textarea name="overview-${locale}" rows="4">${esc(section.overview || "")}</textarea></label>
        <label>${esc(t("gameplayDetails"))}<textarea name="gameplay-${locale}" rows="5">${esc(section.gameplay || "")}</textarea></label>
        <label>${esc(t("installationDetails"))}<textarea name="installation-${locale}" rows="3">${esc(section.installation || "")}</textarea></label>
        <label>${esc(t("faqDetails"))}<textarea name="faqs-${locale}" rows="4">${esc(faqText)}</textarea></label>
      </details>`;
    }).join("")}</div>
    <div class="form-actions"><button type="button" class="button button-secondary" data-close-editor>${esc(t("cancel"))}</button><button class="button button-primary" type="submit">${esc(t("save"))} ${icon("arrow")}</button></div>
  </form>`;
}
function gamesAdmin() {
  const game = state.admin.editGame === "new" ? {} : state.data.games.find((item) => item.id === state.admin.editGame);
  return `<div class="admin-list-heading"><div><h2>${esc(t("games"))}<span class="admin-count">${state.data.games.length}</span></h2></div>
    <button class="button button-primary" data-add-game>＋ ${esc(t("addGame"))}</button></div>
    ${state.admin.editGame ? gameAdminForm(game || {}) : ""}
    ${state.data.games.length ? `<div class="admin-game-list">${state.data.games.map((item) => `<div class="admin-game-row">
      <img src="${esc(item.cover)}" alt="${esc(localizedImageAlt("cover", item.title))}" width="56" height="72" loading="lazy" decoding="async"><div class="admin-game-row-info"><strong>${esc(item.title)}</strong><span>${esc(item.platforms.join(" · "))} <i>·</i> ${esc(localizedGenre(item.genre))}</span></div>
      <button class="button button-secondary button-small" data-edit-game="${esc(item.id)}">${esc(t("editGame"))}</button>
      <button class="icon-button danger-icon" data-delete-game="${esc(item.id)}" aria-label="${esc(t("delete"))} ${esc(item.title)}">${icon("close")}</button>
    </div>`).join("")}</div>` : `<div class="empty-state">${esc(t("noGamesAdmin"))}</div>`}`;
}
function bannersAdmin() {
  const bannerForm = (banner) => `<form class="admin-form banner-form" data-banner-form data-id="${esc(banner.id || "")}">
    <div class="form-heading"><h3>${esc(banner.id ? banner.title : t("addBanner"))}</h3>${banner.id ? `<button type="button" class="icon-button danger-icon" data-delete-banner="${esc(banner.id)}" aria-label="${esc(t("delete"))}">${icon("close")}</button>` : ""}</div>
    <div class="form-grid">
      <label>${esc(t("bannerTitle"))}<input name="title" value="${esc(banner.title || "")}" required></label>
      <label>${esc(t("order"))}<input name="sort_order" type="number" min="0" value="${esc(banner.sort_order ?? state.data.banners.length)}"></label>
      <div class="translations-grid field-wide"><h4>${esc(t("bannerDescription"))}</h4>${LOCALES.map((locale) => `<label><span>${locale.toUpperCase()}</span><textarea name="description-${locale}" rows="2">${esc(banner.descriptions?.[locale] || (locale === "en" ? banner.description || "" : ""))}</textarea></label>`).join("")}</div>
      <label class="field-wide">${esc(t("bannerImage"))}<input name="image" value="${esc(banner.image || "")}" required placeholder="https://..."></label>
      ${uploadField(t("bannerImage"), "image")}
      <label class="field-wide">${esc(t("featuredGame"))}<select name="game_id"><option value="">—</option>${state.data.games.map((game) => `<option value="${esc(game.id)}" ${game.id === banner.game_id ? "selected" : ""}>${esc(game.title)}</option>`).join("")}</select></label>
    </div>
    <div class="form-actions"><button class="button button-primary" type="submit">${esc(t("save"))}</button></div>
  </form>`;
  return `<div class="admin-list-heading"><div><h2>${esc(t("banners"))}<span class="admin-count">${state.data.banners.length}</span></h2></div><button class="button button-primary" data-add-banner>＋ ${esc(t("addBanner"))}</button></div>
    <div class="banner-admin-list">${state.data.banners.map(bannerForm).join("")}</div>
    ${state.admin.editGame === "new-banner" ? bannerForm({}) : ""}`;
}
function homepageAdmin() {
  return `<div class="admin-list-heading"><div><h2>${esc(t("homepage"))}</h2><p>${esc(t("sectionOrder"))}</p></div></div>
    <div class="section-admin-list">${state.data.sections.map((section) => `<label class="section-admin-row"><span class="section-drag">${icon("menu")}</span><strong>${esc(t(SECTION_LABELS[section.id]))}</strong><input type="number" min="0" value="${section.sort_order}" data-section-order="${section.id}" aria-label="${esc(t("order"))}"><span>${esc(t("visible"))}</span><input type="checkbox" data-section-visible="${section.id}" ${section.visible ? "checked" : ""}></label>`).join("")}</div>
    <div class="form-actions"><button class="button button-primary" data-save-sections>${esc(t("save"))}</button></div>`;
}
async function loadLinkReports() {
  state.admin.linkReportsError = "";
  try {
    state.admin.linkReports = await api("/api/admin/download-link-reports");
  } catch (error) {
    state.admin.linkReports = null;
    state.admin.linkReportsError = localizedError(error.message);
  }
}
function linkReportsAdmin() {
  const reports = state.admin.linkReports;
  const reportRows = reports?.map((report) => {
    const gameSlug = report.game?.slug || "";
    const gameTitle = report.game?.title || t("notFound");
    const linkDetails = [report.download_label, report.platform].filter(Boolean).join(" · ") || t("download");
    const date = new Date(report.created_at);
    const timestamp = Number.isNaN(date.getTime()) ? "" : date.toLocaleString(state.locale);
    return `<article class="admin-link-report-row">
      <div class="admin-link-report-info">
        ${gameSlug ? `<a class="admin-link-report-game" href="${routeFor(`/game/${encodeURIComponent(gameSlug)}`)}" data-route="/game/${encodeURIComponent(gameSlug)}">${esc(gameTitle)}</a>` : `<strong class="admin-link-report-game">${esc(gameTitle)}</strong>`}
        <span>${esc(linkDetails)}</span>
        <a class="admin-link-report-url" href="${esc(report.download_url)}" target="_blank" rel="noopener noreferrer">${esc(report.download_url)}</a>
        ${timestamp ? `<time datetime="${esc(report.created_at)}">${esc(timestamp)}</time>` : ""}
      </div>
      <button class="button button-secondary button-small" type="button" data-resolve-link-report="${esc(report.id)}">${esc(t("resolveReport"))}</button>
    </article>`;
  }).join("");
  return `<div class="admin-list-heading">
    <div><h2>${esc(t("linkReports"))}${reports ? `<span class="admin-count">${reports.length}</span>` : ""}</h2></div>
    <button class="button button-secondary button-small" type="button" data-refresh-link-reports>${esc(t("refreshLinkReports"))}</button>
  </div>
  ${state.admin.linkReportsError
    ? `<p class="form-error" role="alert">${esc(state.admin.linkReportsError)}</p>`
    : reports === null
      ? `<div class="empty-inline">${esc(t("loadingLinkReports"))}</div>`
      : reports.length
        ? `<div class="admin-link-report-list">${reportRows}</div>`
        : `<div class="empty-inline">${esc(t("noLinkReports"))}</div>`}`;
}
async function loadAdminReviews() {
  state.admin.reviewsError = "";
  try {
    state.admin.reviews = await api("/api/admin/reviews");
  } catch (error) {
    state.admin.reviews = null;
    state.admin.reviewsError = localizedError(error.message);
  }
}
function reviewsAdmin() {
  const reviews = state.admin.reviews;
  const rows = reviews?.map((review) => {
    const date = new Date(review.created_at);
    const timestamp = Number.isNaN(date.getTime()) ? "" : date.toLocaleString(state.locale);
    const statusKey = `reviewStatus${review.status[0].toUpperCase()}${review.status.slice(1)}`;
    const gameTitle = review.game?.title || t("notFound");
    const gameSlug = review.game?.slug || "";
    return `<article class="admin-review-row">
      <div class="admin-review-heading">
        <div class="admin-review-author">
          ${gameSlug ? `<a href="${routeFor(`/game/${encodeURIComponent(gameSlug)}`)}" data-route="/game/${encodeURIComponent(gameSlug)}">${esc(gameTitle)}</a>` : `<strong>${esc(gameTitle)}</strong>`}
          <span>${esc(review.display_name)} · ${timestamp ? `<time datetime="${esc(review.created_at)}">${esc(timestamp)}</time>` : ""}</span>
        </div>
        <span class="review-status review-status-${esc(review.status)}">${esc(t(statusKey))}</span>
      </div>
      <div class="admin-review-rating">${ratingStars(review.rating)} <span>${Number(review.rating)}/5</span></div>
      <p class="admin-review-body">${esc(review.body)}</p>
      <div class="admin-review-actions">
        ${review.status !== "approved" ? `<button class="button button-primary button-small" type="button" data-review-status="approved" data-review-id="${esc(review.id)}">${esc(t("approveReview"))}</button>` : ""}
        ${review.status !== "pending" ? `<button class="button button-secondary button-small" type="button" data-review-status="pending" data-review-id="${esc(review.id)}">${esc(t("pendingReview"))}</button>` : ""}
        ${review.status !== "rejected" ? `<button class="button button-secondary button-small" type="button" data-review-status="rejected" data-review-id="${esc(review.id)}">${esc(t("rejectReview"))}</button>` : ""}
        <button class="button button-secondary button-small danger-review-button" type="button" data-delete-review="${esc(review.id)}">${esc(t("deleteReview"))}</button>
      </div>
      <form class="admin-review-reply-form" data-review-reply-form data-review-id="${esc(review.id)}">
        <label>${esc(t("adminReply"))}<textarea name="reply" maxlength="1500" rows="3" placeholder="${esc(t("replyPlaceholder"))}">${esc(review.admin_reply || "")}</textarea></label>
        <button class="button button-secondary button-small" type="submit">${esc(t("saveReply"))}</button>
      </form>
    </article>`;
  }).join("");
  return `<div class="admin-list-heading">
    <div><h2>${esc(t("reviews"))}${reviews ? `<span class="admin-count">${reviews.length}</span>` : ""}</h2></div>
    <button class="button button-secondary button-small" type="button" data-refresh-reviews>${esc(t("refreshReviews"))}</button>
  </div>
  ${state.admin.reviewsError
    ? `<p class="form-error" role="alert">${esc(state.admin.reviewsError)}</p>`
    : reviews === null
      ? `<div class="empty-inline">${esc(t("loadingReviews"))}</div>`
      : reviews.length
        ? `<div class="admin-review-list">${rows}</div>`
        : `<div class="empty-inline">${esc(t("noReviewsAdmin"))}</div>`}`;
}
function settingsAdmin() {
  const socialUrl = (network) => state.data.socialLinks.find((link) => socialNetwork(link.label) === network)?.url || "";
  return `<div class="admin-list-heading"><div><h2>${esc(t("siteSettings"))}</h2></div></div>
    <form class="admin-form settings-form" data-settings-form><label>${esc(t("logo"))}<input name="logo" value="${esc(state.data.logo)}" maxlength="24" required></label>
    <label>${esc(t("contactEmail"))}<input name="contactEmail" type="email" value="${esc(state.data.contactEmail || "")}"></label>
    <label>${esc(t("instagramLink"))}<input name="instagram" type="url" inputmode="url" placeholder="https://instagram.com/..." value="${esc(socialUrl("instagram"))}"></label>
    <label>${esc(t("tiktokLink"))}<input name="tiktok" type="url" inputmode="url" placeholder="https://tiktok.com/@..." value="${esc(socialUrl("tiktok"))}"></label>
    <label>${esc(t("telegramLink"))}<input name="telegram" type="url" inputmode="url" placeholder="https://t.me/..." value="${esc(socialUrl("telegram"))}"></label>
    <h3 class="settings-subheading">${esc(t("adminReviewProfile"))}</h3>
    <label>${esc(t("adminReviewName"))}<input name="reviewAdminName" maxlength="60" value="${esc(state.data.reviewAdminName || "")}"></label>
    <label>${esc(t("adminReviewAvatar"))}<input name="reviewAdminAvatar" type="url" inputmode="url" maxlength="2048" value="${esc(state.data.reviewAdminAvatar || "")}" placeholder="https://..."></label>
    ${uploadField(t("adminReviewAvatar"), "reviewAdminAvatar")}
    <button class="button button-primary" type="submit">${esc(t("save"))}</button></form>`;
}
function adminPage() {
  setSeo(t("adminTitle"), t("adminTitle"), "", "/admin");
  return `<main class="page-main">${state.admin.csrf ? adminDashboard() : loginView()}</main>`;
}
function notFoundPage() {
  setSeo("404", t("notFound"), "", "/");
  return `<main class="content-shell not-found"><span class="eyebrow">404 / OyunTap</span><h1>${esc(t("notFound"))}</h1><a class="button button-primary" href="${routeFor("/")}" data-route="/">${esc(t("navHome"))}</a></main>`;
}
function observeReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); current.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  items.forEach((item) => observer.observe(item));
}
function startSlider() {
  clearInterval(sliderTimer);
  if (state.data.banners.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sliderTimer = setInterval(() => {
    if (document.hidden || !document.querySelector(".hero")) return;
    state.currentBanner = (state.currentBanner + 1) % state.data.banners.length;
    const active = document.querySelector(".hero-image-active");
    active?.classList.remove("hero-image-active");
    document.querySelectorAll(".hero-image")[state.currentBanner]?.classList.add("hero-image-active");
    document.querySelectorAll(".hero-dot").forEach((dot, index) => dot.classList.toggle("dot-active", index === state.currentBanner));
    const banner = state.data.banners[state.currentBanner];
    const game = state.data.games.find((item) => item.id === banner.game_id);
    const hero = document.querySelector(".hero");
    const title = hero?.querySelector(".hero-content h1");
    const description = hero?.querySelector(".hero-content > p:not(.hero-context)");
    const eyebrow = hero?.querySelector(".hero-content .eyebrow");
    const link = hero?.querySelector(".hero-actions a");
    if (title) title.textContent = banner.title;
    if (description) {
      const localizedBannerDescription = localizedText(banner, "descriptions")
        || (state.locale === "az" ? "" : banner.description);
      description.textContent = localizedBannerDescription || (game && localizedText(game)) || t("scrollHint");
    }
    if (eyebrow) eyebrow.innerHTML = `<span class="live-dot"></span>${esc(t("explore"))} <span class="eyebrow-separator">/</span> ${esc(game?.platforms?.join(" · ") || "OyunTap")}`;
    if (link) {
      const path = game ? `/game/${encodeURIComponent(game.slug)}` : "/search";
      link.href = routeFor(path); link.dataset.route = path;
    }
    const count = hero?.querySelector(".hero-count span");
    if (count) count.textContent = String(state.currentBanner + 1).padStart(2, "0");
  }, 6500);
}
async function renderRoute() {
  clearInterval(sliderTimer);
  state.locale = localeFromPath();
  document.documentElement.lang = state.locale;
  const introSubtitle = document.querySelector(".intro-subtitle");
  if (introSubtitle) introSubtitle.textContent = t("introSubtitle");
  const bootScreen = document.querySelector(".boot-screen");
  if (bootScreen) bootScreen.setAttribute("aria-label", t("loading"));
  state.route = routeInfo();
  let content = "";
  let game = null;
  if (state.route.page === "game") {
    game = state.data.games.find((item) => item.slug === state.route.slug);
    content = gamePage(game);
  } else if (state.route.page === "search" || state.route.page === "platform") content = searchPage();
  else if (state.route.page === "admin") content = adminPage();
  else if (state.route.page === "home") content = homePage();
  else if (state.route.page === "news") content = editorialPage();
  else if (state.route.page === "info") content = infoPage(state.route.slug);
  else content = notFoundPage();
  const topAd = state.route.page === "admin" ? "" : adSlot("leaderboard");
  app.innerHTML = `${header()}${topAd}${content}${footer()}`;
  setTawkLocale(state.locale);
  observeReveals();
  startSlider();
  if (state.route.page === "game" && game) void loadGameReviews(game);
  if (state.route.page === "admin" && !state.admin.csrf) {
    try {
      const session = await api("/api/admin/session");
      state.admin.csrf = session.csrf;
      app.innerHTML = `${header()}${adminPage()}${footer()}`;
    } catch { /* A missing session is expected before sign-in. */ }
  }
}
function updateSearch(params = {}) {
  const searchFocused = document.activeElement?.matches("[data-search-input]") || false;
  const cursor = searchFocused ? document.activeElement.selectionStart : null;
  const search = new URLSearchParams(location.search);
  Object.entries(params).forEach(([key, value]) => {
    if (!value || value === "all" || value === "popular") search.delete(key);
    else search.set(key, value);
  });
  state.query = search.get("q") || "";
  state.activePlatform = search.get("platform") || "all";
  state.genre = search.get("genre") || "all";
  state.sort = search.get("sort") || "popular";
  const suffix = search.size ? `?${search}` : "";
  history.replaceState({}, "", routeFor(`/search${suffix}`));
  renderRoute();
  if (searchFocused) {
    const input = document.querySelector("[data-search-input]");
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
  }
}
function uploadImage(file) {
  if (file.size > MAX_IMAGE_UPLOAD_BYTES) throw new Error(t("imageTooLarge"));
  const form = new FormData();
  form.append("image", file);
  return api("/api/admin/upload", { method: "POST", body: form }).then((result) => result.url);
}
function serializedGame(form) {
  const values = new FormData(form);
  const descriptions = Object.fromEntries(LOCALES.map((locale) => [`${locale}`, values.get(`description-${locale}`) || ""]));
  descriptions._metadata = {
    developer: values.get("developer") || "",
    publisher: values.get("publisher") || "",
    minimumRequirements: values.get("requirements") || "",
    recommendedRequirements: values.get("recommendedRequirements") || "",
    fileSize: values.get("fileSize") || "",
    version: values.get("version") || ""
  };
  descriptions._sections = Object.fromEntries(LOCALES.map((locale) => {
    const faqs = String(values.get(`faqs-${locale}`) || "").split(/\r?\n/).flatMap((line) => {
      const separator = line.indexOf("|");
      if (separator < 0) return [];
      const question = line.slice(0, separator).trim();
      const answer = line.slice(separator + 1).trim();
      return question && answer ? [{ question, answer }] : [];
    });
    return [locale, {
      overview: values.get(`overview-${locale}`) || "",
      gameplay: values.get(`gameplay-${locale}`) || "",
      installation: values.get(`installation-${locale}`) || "",
      faqs
    }];
  }));
  return {
    title: values.get("title"), slug: values.get("slug"), genre: values.get("genre"),
    year: values.get("year"), release_date: values.get("release_date"),
    platforms: values.getAll("platforms"), descriptions, cover: values.get("cover"), hero: values.get("hero"),
    screenshots: values.get("screenshots"), trailer: values.get("trailer"), requirements: values.get("requirements"),
    downloads: values.get("downloads"), featured: values.has("featured")
  };
}
function bindEvents() {
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches(".game-image-preview img")) return;
    image.hidden = true;
    const error = image.parentElement.querySelector(".game-image-preview-error");
    if (error) error.hidden = false;
  }, true);
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-header-search], [data-search-toggle]")) return;
    const suggestions = document.querySelector("[data-search-suggestions]");
    const input = document.querySelector("[data-header-search] input[name='q']");
    if (suggestions) suggestions.hidden = true;
    input?.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("click", async (event) => {
    const target = event.target.closest("button,a");
    if (!target) return;
    if (target.matches("[data-open-chat]")) {
      setTawkLocale(state.locale);
      if (typeof window.Tawk_API?.start === "function") window.Tawk_API.start({ showWidget: true });
      else window.__oyuntapOpenChat = true;
      return;
    }
    if (target.matches("[data-clear-search]")) {
      updateSearch({ q: "", platform: "all", genre: "all", sort: "popular" });
      return;
    }
    if (target.matches("[data-review-rating-button]")) {
      const form = target.closest("[data-review-form]");
      const rating = Number(target.dataset.reviewRatingButton);
      form.querySelector("[data-review-rating]").value = String(rating);
      form.querySelectorAll("[data-review-rating-button]").forEach((button) => {
        const selected = Number(button.dataset.reviewRatingButton) <= rating;
        button.classList.toggle("review-rating-selected", selected);
        button.setAttribute("aria-pressed", String(Number(button.dataset.reviewRatingButton) === rating));
      });
      return;
    }
    if (target.matches("[data-report-download]")) {
      if (!confirm(t("confirmLinkReport"))) return;
      target.disabled = true;
      try {
        const result = await api("/api/download-link-reports", {
          method: "POST",
          body: JSON.stringify({ slug: target.dataset.gameSlug, url: target.dataset.downloadUrl })
        });
        target.textContent = t("reportSubmitted");
        notify(result.duplicate ? t("reportAlreadySent") : t("reportSent"));
      } catch (error) {
        target.disabled = false;
        notify(localizedError(error.message), "error");
      }
      return;
    }
    if (target.matches("[data-route]")) {
      event.preventDefault();
      const href = target.dataset.route;
      navigate(href);
      return;
    }
    if (target.matches("[data-platform-link]")) {
      event.preventDefault();
      const platform = target.dataset.platformLink;
      navigate(`/search?platform=${encodeURIComponent(platform)}`);
      return;
    }
    if (target.matches("[data-static-link]")) { event.preventDefault(); return; }
    if (target.matches("[data-menu-toggle]")) {
      const nav = document.querySelector("[data-main-nav]");
      nav.classList.toggle("nav-open");
      target.innerHTML = nav.classList.contains("nav-open") ? icon("close") : icon("menu");
      return;
    }
    if (target.matches("[data-search-toggle]")) {
      document.querySelector(".header-search").classList.toggle("header-search-open");
      document.querySelector(".header-search input").focus();
      return;
    }
    if (target.matches("[data-slide]")) {
      state.currentBanner = (state.currentBanner + Number(target.dataset.slide) + state.data.banners.length) % state.data.banners.length;
      renderRoute(); return;
    }
    if (target.matches("[data-slide-to]")) { state.currentBanner = Number(target.dataset.slideTo); renderRoute(); return; }
    if (target.matches("[data-filter-platform]")) {
      const platform = target.dataset.filterPlatform;
      state.activePlatform = state.activePlatform === platform ? "all" : platform;
      navigate(`/search${state.activePlatform !== "all" ? `?platform=${encodeURIComponent(state.activePlatform)}` : ""}`);
      return;
    }
    if (target.matches("[data-carousel-prev], [data-carousel-next]")) {
      const key = target.dataset.carouselPrev || target.dataset.carouselNext;
      const track = document.querySelector(`[data-carousel="${key}"]`);
      const direction = target.matches("[data-carousel-next]") ? 1 : -1;
      track?.scrollBy({ left: direction * Math.max(track.clientWidth * 0.78, 260), behavior: "smooth" });
      return;
    }
    if (target.matches("[data-media-index]")) {
      state.mediaIndex = Number(target.dataset.mediaIndex);
      renderRoute();
      return;
    }
    if (target.matches("[data-refresh-reviews]")) {
      await loadAdminReviews();
      renderRoute();
      return;
    }
    if (target.matches("[data-review-status]")) {
      try {
        await api(`/api/admin/reviews/${encodeURIComponent(target.dataset.reviewId)}`, {
          method: "PATCH", body: JSON.stringify({ status: target.dataset.reviewStatus })
        });
        await refreshStore();
        await loadAdminReviews();
        renderRoute();
        notify(t("reviewUpdated"));
      } catch (error) {
        notify(localizedError(error.message), "error");
      }
      return;
    }
    if (target.matches("[data-delete-review]")) {
      if (!confirm(t("confirmDelete"))) return;
      try {
        await api(`/api/admin/reviews/${encodeURIComponent(target.dataset.deleteReview)}`, { method: "DELETE" });
        await refreshStore();
        await loadAdminReviews();
        renderRoute();
        notify(t("reviewDeleted"));
      } catch (error) {
        notify(localizedError(error.message), "error");
      }
      return;
    }
    if (target.matches("[data-media-scroll]")) {
      const thumbnails = document.querySelectorAll("[data-media-index]");
      if (!thumbnails.length) return;
      state.mediaIndex = (state.mediaIndex + Number(target.dataset.mediaScroll) + thumbnails.length) % thumbnails.length;
      renderRoute();
      document.querySelector(`[data-media-index="${state.mediaIndex}"]`)?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "smooth"
      });
      return;
    }
    if (target.matches("[data-admin-tab]")) {
      state.admin.tab = target.dataset.adminTab;
      state.admin.editGame = null;
      if (state.admin.tab === "linkReports") await loadLinkReports();
      if (state.admin.tab === "reviews") await loadAdminReviews();
      renderRoute();
      return;
    }
    if (target.matches("[data-refresh-link-reports]")) {
      await loadLinkReports();
      renderRoute();
      return;
    }
    if (target.matches("[data-resolve-link-report]")) {
      try {
        await api(`/api/admin/download-link-reports/${encodeURIComponent(target.dataset.resolveLinkReport)}`, {
          method: "PATCH", body: JSON.stringify({})
        });
        state.admin.linkReports = state.admin.linkReports.filter((report) => report.id !== target.dataset.resolveLinkReport);
        notify(t("reportResolved"));
      } catch (error) {
        notify(localizedError(error.message), "error");
      }
      renderRoute();
      return;
    }
    if (target.matches("[data-admin-logout]")) {
      try { await api("/api/admin/logout", { method: "POST" }); }
      catch (error) { notify(localizedError(error.message), "error"); }
      state.admin.csrf = ""; state.admin.email = ""; renderRoute(); return;
    }
    if (target.matches("[data-add-game]")) { state.admin.editGame = "new"; renderRoute(); return; }
    if (target.matches("[data-edit-game]")) { state.admin.editGame = target.dataset.editGame; renderRoute(); return; }
    if (target.matches("[data-close-editor]")) { state.admin.editGame = null; renderRoute(); return; }
    if (target.matches("[data-delete-game]")) {
      if (!confirm(t("confirmDelete"))) return;
      try {
        await api(`/api/admin/games/${encodeURIComponent(target.dataset.deleteGame)}`, { method: "DELETE" });
        await refreshStore(); state.admin.editGame = null; renderRoute(); notify(t("saved"));
      } catch (error) { notify(localizedError(error.message), "error"); }
      return;
    }
    if (target.matches("[data-add-banner]")) { state.admin.editGame = "new-banner"; renderRoute(); return; }
    if (target.matches("[data-delete-banner]")) {
      if (!confirm(t("confirmDelete"))) return;
      try {
        await api(`/api/admin/banners/${encodeURIComponent(target.dataset.deleteBanner)}`, { method: "DELETE" });
        await refreshStore(); renderRoute(); notify(t("saved"));
      } catch (error) { notify(localizedError(error.message), "error"); }
      return;
    }
    if (target.matches("[data-save-sections]")) {
      const sections = [...state.data.sections].map((section) => ({
        id: section.id,
        visible: document.querySelector(`[data-section-visible="${section.id}"]`).checked,
        sort_order: Number(document.querySelector(`[data-section-order="${section.id}"]`).value)
      })).sort((a, b) => a.sort_order - b.sort_order);
      try { await api("/api/admin/sections", { method: "PUT", body: JSON.stringify(sections) }); await refreshStore(); renderRoute(); notify(t("saved")); }
      catch (error) { notify(localizedError(error.message), "error"); }
      return;
    }
    if (target.matches("[data-share]")) {
      try {
        await navigator.clipboard.writeText(location.href);
        notify(t("copied"));
      } catch { notify(location.href, "error"); }
      return;
    }
    if (target.matches("[data-lightbox]")) {
      const modal = document.createElement("dialog");
      modal.className = "lightbox";
      modal.innerHTML = `<button class="icon-button" aria-label="${esc(t("mobileMenuClose"))}">${icon("close")}</button><img src="${esc(target.dataset.lightbox)}" alt="${esc(target.dataset.lightboxAlt || t("screenshots"))}" width="1600" height="900" decoding="async">`;
      document.body.append(modal);
      modal.showModal();
      modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("button")) modal.close(); });
      modal.addEventListener("close", () => modal.remove(), { once: true });
    }
  });
  document.addEventListener("change", async (event) => {
    const target = event.target;
    if (target.matches("[data-language]")) {
      const locale = target.value;
      const path = location.pathname.replace(/^\/(az|en|ru|tr)(?=\/|$)/, `/${locale}`);
      history.pushState({}, "", path);
      state.locale = locale;
      setTawkLocale(locale);
      renderRoute();
      return;
    }
    if (target.matches("[data-search-platform]")) updateSearch({ platform: target.value });
    if (target.matches("[data-search-genre]")) updateSearch({ genre: target.value });
    if (target.matches("[data-search-sort]")) updateSearch({ sort: target.value });
    if (target.matches("[data-upload-target]") && target.files?.[0]) {
      const form = target.closest("form");
      const input = form.elements.namedItem(target.dataset.uploadTarget);
      try {
        input.value = await uploadImage(target.files[0]);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        notify(t("saved"));
      }
      catch (error) { notify(localizedError(error.message), "error"); }
    }
  });
  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.matches("[data-header-search] input[name='q']")) {
      updateHeaderSuggestions(target.value);
      return;
    }
    if (target.matches("[data-image-preview-input]")) {
      updateImagePreview(target);
      return;
    }
    if (!target.matches("[data-search-input]")) return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => updateSearch({ q: target.value }), 90);
  });
  document.addEventListener("submit", async (event) => {
    const form = event.target;
    if (form.matches("[data-review-form]")) {
      event.preventDefault();
      const values = new FormData(form);
      const rating = Number(values.get("rating"));
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        notify(t("ratingRequired"), "error");
        return;
      }
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      try {
        await api(`/api/game/${encodeURIComponent(form.dataset.gameSlug)}/reviews`, {
          method: "POST",
          body: JSON.stringify({
            display_name: String(values.get("display_name") || ""),
            rating,
            body: String(values.get("body") || "")
          })
        });
        form.reset();
        form.querySelectorAll("[data-review-rating-button]").forEach((item) => {
          item.classList.remove("review-rating-selected");
          item.setAttribute("aria-pressed", "false");
        });
        notify(t("reviewSent"));
      } catch (error) {
        notify(localizedError(error.message), "error");
      } finally {
        button.disabled = false;
      }
      return;
    }
    if (form.matches("[data-contact-form]")) {
      event.preventDefault();
      const email = form.dataset.contactEmail;
      if (!email) {
        notify((CONTACT_FORM_LABELS[state.locale] || CONTACT_FORM_LABELS.en).emailMissing, "error");
        return;
      }
      const values = new FormData(form);
      const subject = String(values.get("subject") || "").trim();
      const body = [
        `Name: ${String(values.get("name") || "").trim()}`,
        `Email: ${String(values.get("email") || "").trim()}`,
        "",
        String(values.get("message") || "").trim()
      ].join("\n");
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      notify((CONTACT_FORM_LABELS[state.locale] || CONTACT_FORM_LABELS.en).sent);
      return;
    }
    if (form.matches("[data-review-reply-form]")) {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const reply = String(new FormData(form).get("reply") || "");
      button.disabled = true;
      try {
        await api(`/api/admin/reviews/${encodeURIComponent(form.dataset.reviewId)}`, {
          method: "PATCH", body: JSON.stringify({ reply })
        });
        await refreshStore();
        await loadAdminReviews();
        renderRoute();
        notify(t("reviewUpdated"));
      } catch (error) {
        notify(localizedError(error.message), "error");
        button.disabled = false;
      }
      return;
    }
    if (form.matches("[data-header-search]")) {
      event.preventDefault();
      const query = new FormData(form).get("q")?.toString().trim() || "";
      navigate(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
      return;
    }
    if (form.matches("[data-admin-login]")) {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      try {
        const values = new FormData(form);
        const email = String(values.get("email") || "").trim();
        const password = String(values.get("password") || "");
        state.admin.email = email;
        const result = await api("/api/admin/login", {
          method: "POST",
          body: JSON.stringify({ email, password })
        });
        state.admin.csrf = result.csrf;
        state.admin.tab = "games";
        await refreshStore();
        renderRoute();
      } catch (error) {
        const message = document.createElement("p"); message.className = "form-error"; message.setAttribute("role", "alert"); message.textContent = localizedError(error.message);
        form.prepend(message); button.disabled = false;
      }
      return;
    }
    if (form.matches("[data-game-form]")) {
      event.preventDefault();
      const data = serializedGame(form);
      const id = form.dataset.id;
      try {
        await api(id ? `/api/admin/games/${encodeURIComponent(id)}` : "/api/admin/games", {
          method: id ? "PUT" : "POST", body: JSON.stringify(data)
        });
        await refreshStore(); state.admin.editGame = null; renderRoute(); notify(t("saved"));
      } catch (error) { notify(localizedError(error.message), "error"); }
      return;
    }
    if (form.matches("[data-banner-form]")) {
      event.preventDefault();
      const formData = new FormData(form);
      const values = Object.fromEntries(formData);
      values.descriptions = Object.fromEntries(LOCALES.map((locale) => [locale, formData.get(`description-${locale}`) || ""]));
      const id = form.dataset.id;
      try {
        await api(id ? `/api/admin/banners/${encodeURIComponent(id)}` : "/api/admin/banners", {
          method: id ? "PUT" : "POST", body: JSON.stringify(values)
        });
        await refreshStore(); state.admin.editGame = null; renderRoute(); notify(t("saved"));
      } catch (error) { notify(localizedError(error.message), "error"); }
      return;
    }
    if (form.matches("[data-settings-form]")) {
      event.preventDefault();
      try {
        const values = Object.fromEntries(new FormData(form));
        const customLinks = state.data.socialLinks.filter((link) => !socialNetwork(link.label))
          .map((link) => `${link.label} | ${link.url}`);
        const platformLinks = [
          ["Instagram", values.instagram],
          ["TikTok", values.tiktok],
          ["Telegram", values.telegram]
        ].filter(([, url]) => String(url || "").trim())
          .map(([label, url]) => `${label} | ${String(url).trim()}`);
        values.socialLinks = [...customLinks, ...platformLinks];
        delete values.instagram;
        delete values.tiktok;
        delete values.telegram;
        await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(values) });
        await refreshStore(); renderRoute(); notify(t("saved"));
      } catch (error) { notify(localizedError(error.message), "error"); }
    }
  });
}
async function refreshStore() {
  state.data = await api("/api/store");
  state.reviewCache = {};
  state.currentBanner = state.currentBanner % Math.max(state.data.banners.length, 1);
}
function connectStoreEvents() {
  const events = new EventSource("/api/store/events");
  let refreshTimer;
  let pollTimer;
  const pollStore = async () => {
    if (document.hidden || state.route?.page === "admin") return;
    const previousData = JSON.stringify(state.data);
    try {
      await refreshStore();
      if (JSON.stringify(state.data) !== previousData) renderRoute();
    } catch (error) {
      console.error("Could not poll for store updates:", error);
    }
  };
  events.addEventListener("store-change", () => {
    if (state.route?.page === "admin") return;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(async () => {
      try {
        await refreshStore();
        renderRoute();
      } catch (error) {
        console.error("Could not refresh store after a Realtime update:", error);
      }
    }, 100);
  });
  events.onerror = () => {
    if (pollTimer) return;
    events.close();
    pollTimer = setInterval(pollStore, 60000);
    void pollStore();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) void pollStore();
    });
  };
}
async function init() {
  const introStartedAt = performance.now();
  const finishIntro = () => {
    const splash = document.getElementById("intro-splash");
    const minimumDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 2550;
    const remaining = Math.max(0, minimumDuration - (performance.now() - introStartedAt));
    setTimeout(() => {
      splash?.classList.add("intro-splash-hidden");
      setTimeout(() => splash?.remove(), 600);
    }, remaining);
  };
  try {
    state.data = await api("/api/store");
    bindEvents();
    window.addEventListener("popstate", renderRoute);
    connectStoreEvents();
    if (!LOCALES.includes(location.pathname.split("/").filter(Boolean)[0])) {
      history.replaceState({}, "", `/${state.locale}${location.pathname === "/" ? "" : location.pathname}${location.search}`);
    }
    renderRoute();
    finishIntro();
  } catch (error) {
    app.innerHTML = `<main class="boot-screen boot-error"><img class="brand-icon" src="/images/oyuntap-favicon.png" alt=""><p>${esc(t("loadingError"))}</p><small>${esc(localizedError(error.message))}</small><a class="button button-secondary" href="${esc(location.href)}">↻</a></main>`;
    finishIntro();
  }
}
init();
