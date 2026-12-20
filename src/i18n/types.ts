export type LanguageCode =
  | 'en'
  | 'vi'
  | 'ja'
  | 'ko'
  | 'zh'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'th';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  shortCode: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', shortCode: 'EN', flag: '🇺🇸' },
  { code: 'vi', nativeName: 'Tiếng Việt', englishName: 'Vietnamese', shortCode: 'VI', flag: '🇻🇳' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', shortCode: 'JA', flag: '🇯🇵' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', shortCode: 'KO', flag: '🇰🇷' },
  { code: 'zh', nativeName: '简体中文', englishName: 'Chinese', shortCode: 'ZH', flag: '🇨🇳' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', shortCode: 'ES', flag: '🇪🇸' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', shortCode: 'FR', flag: '🇫🇷' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', shortCode: 'DE', flag: '🇩🇪' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', shortCode: 'PT', flag: '🇧🇷' },
  { code: 'th', nativeName: 'ภาษาไทย', englishName: 'Thai', shortCode: 'TH', flag: '🇹🇭' },
];

export interface TranslationDict {
  common: {
    language: string;
    selectLanguage: string;
    muteAudio: string;
    unmuteAudio: string;
    coins: string;
    pts: string;
    stage: string;
    close: string;
  };
  title: {
    welcomeTo: string;
    tagline: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
    card3Title: string;
    card3Body: string;
    mobileTouchPedals: string;
    mobileDriveTurnBrake: string;
    mobileTapParcel: string;
    mobileDrop: string;
    keyDrive: string;
    keyBrake: string;
    keyTurn: string;
    keyDrop: string;
    keyBoost: string;
    keyHorn: string;
    keyPause: string;
    startGame: string;
  };
  hud: {
    pauseAria: string;
    pauseTitle: string;
    turbo: string;
    active: string;
    turboAria: string;
    turboTitle: string;
    retry: string;
    retryAria: string;
    retryTitle: string;
    quests: string;
    questsAria: string;
    questsTitle: string;
    shop: string;
    shopAria: string;
    shopTitle: string;
    wrongWayDesktop: string;
    wrongWayMobile: string;
    fever: string;
    boost: string;
    wave: string;
    tkt: string;
    rocketLaunch: string;
    shiftStarted: string;
    rocketCharged: string;
    tooEarly: string;
    holdScreenRocket: string;
    holdGasRocket: string;
    spotRoute: string;
    go: string;
    demoStartAria: string;
    demoStopAria: string;
    demoStartTitle: string;
    demoStopTitle: string;
    hornAria: string;
    hornTitle: string;
    deliverAria: string;
    hotPrefix: string;
    brakeAction: string;
    bullseyeAction: string;
    deliverAction: string;
    largeCrate: string;
    hotExpress: string;
    fragile: string;
    bumped: string;
    tossAction: string;
    holdBrakeMobile: string;
    bullseyeTapMobile: string;
    tapDeliverMobile: string;
    crateShort: string;
    parcelShort: string;
    steerLeft: string;
    steerRight: string;
    brake: string;
    stop: string;
    drive: string;
    goArrow: string;
    bumperShieldActive: string;
    routeComplete: string;
    minimapAria: string;
  };
  shop: {
    subtitle: string;
    heading: string;
    freeSpinToken: string;
    freeSpinTokens: string;
    tabFleet: string;
    tabToppers: string;
    tabSpin: string;
    equipped: string;
    equipVehicle: string;
    equipTopper: string;
    unlockCoins: string;
    wonPrefix: string;
    spinHint: string;
    spinning: string;
    freeTokenSpin: string;
    spinWheelCost: string;
    backToShift: string;
  };
  quests: {
    subtitle: string;
    heading: string;
    claim: string;
    rule1Title: string;
    rule1Body: string;
    rule2Title: string;
    rule2Body: string;
    resumeShift: string;
  };
  status: {
    stagePaused: string;
    pausedHeading: string;
    pauseRule1Title: string;
    pauseRule1Body: string;
    pauseRule2Title: string;
    pauseRule2Body: string;
    pauseRule3Title: string;
    pauseRule3Body: string;
    resumeRoute: string;
    garageShop: string;
    garageAndSpin: string;
    restartStage: string;
    welcomeScreen: string;
    victoryHeading: string;
    breakdownHeading: string;
    timeUpHeading: string;
    timeLeft: string;
    deliveries: string;
    score: string;
    coinsWon: string;
    trafficRecord: string;
    cleanDriving: string;
    ticketSingular: string;
    ticketPlural: string;
    plusSpinToken: string;
    nextStage: string;
    tryAgain: string;
    defaultDistrict: string;
  };
  districts: Record<string, string>;
  parcels: Record<string, string>;
  vehicles: Record<string, { name: string; tagline: string }>;
  toppers: Record<string, { name: string; tagline: string }>;
  questTitles: Record<string, string>;
  spinSlices: Record<number, { label: string; detail: string }>;
  banners: Record<string, string>;
}
