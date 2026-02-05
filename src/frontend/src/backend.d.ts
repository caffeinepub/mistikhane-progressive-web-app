import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SpiritualGuidanceSection {
    section: string;
    timestamp: Time;
    guidance?: SpiritualGuidanceResponse;
}
export type Time = bigint;
export interface MajorPeriod {
    startTime: Time;
    theme: string;
    influences: Array<string>;
    endTime: Time;
    description: string;
}
export interface HoroscopeParameters {
    theme: string;
    difficulty: string;
    riskArea: string;
    energy: string;
}
export interface FrequencySession {
    startTime: Time;
    duration: bigint;
    endTime: Time;
    isActive: boolean;
    config: FrequencyConfig;
}
export interface ChakraAnalysis {
    suggestions: string;
    timestamp: Time;
    chakras: Array<string>;
}
export interface HoroscopeReading {
    prediction: string;
    tone: string;
    parameters: HoroscopeParameters;
}
export interface AstrologyAnalysis {
    monthlyCommentaries: Array<string>;
    biggestTrends: string;
    summaryText: string;
    astrologicalSummary: string;
    spiritualMessage: string;
    dailyCommentaries: Array<string>;
    periodicMessages: Array<string>;
    energyWaves: Array<EnergyWave>;
    periodMessages: Array<string>;
    energyTips: Array<string>;
    energeticSpeaking: Array<string>;
    energyAnalysis: Array<string>;
    weeklyCommentaries: Array<string>;
    supportingSummary?: string;
}
export interface NumerologyResult {
    insights: Array<string>;
    birthDate?: string;
    name: string;
    lifePathNumber: bigint;
    personalityType: string;
    timestamp: Time;
    numbers: Array<bigint>;
    destinyNumber: bigint;
}
export interface DailyMessage {
    message: string;
    timestamp: Time;
}
export interface Charts {
    futureCycles: Array<string>;
    trendAnalysisCharts: Array<string>;
    spiritualGrowthCharts: Array<string>;
    emotionalCycles: Array<string>;
    timePassageCharts?: string;
    energeticPatterns: Array<string>;
    astrologChart?: string;
    transitChart?: string;
    analysisCharts: Array<string>;
    solarFireChart?: string;
    instructionImages: Array<string>;
}
export interface BirthLocation {
    latitude: number;
    country: string;
    city: string;
    longitude: number;
}
export interface AuraReading {
    timestamp: Time;
    colors: Array<string>;
    analysis: string;
}
export interface AstrologyTimelineParameters {
    analysisParameters?: string;
    birthDate: Time;
    birthTime?: bigint;
    userId: string;
    birthLocation: BirthLocation;
    rawDataBlob?: string;
    rawDataJson?: string;
    cached?: boolean;
    sessionId?: string;
    requestDataId?: string;
    additionalParameters?: string;
}
export interface AngelCardReading {
    card: string;
    timestamp: Time;
    interpretation: string;
}
export interface MoonCalendarEntry {
    meaning: string;
    timestamp: Time;
    phase: string;
}
export interface SpiritualGuidanceResponse {
    moonCalendarEntry?: MoonCalendarEntry;
    auraReading?: AuraReading;
    fateWheelResult?: FateWheelResult;
    karmaDebtReading?: KarmaDebtReading;
    chakraAnalysis?: ChakraAnalysis;
    angelCardReading?: AngelCardReading;
    dailyMessage?: DailyMessage;
    loveMessage?: LoveMessage;
}
export interface ExplorationZone {
    milestonesUnlocked: Array<string>;
    soundscape: string;
    progress: bigint;
    interactions: Array<string>;
    zoneId: string;
}
export interface DailyHoroscope {
    date: Time;
    sign: ZodiacSign;
    readings: Array<HoroscopeReading>;
}
export interface MoonPhase {
    interactionMode: string;
    transitionTime: bigint;
    sessionDuration: bigint;
    lastViewed: Time;
    phase: string;
}
export interface EnergyWave {
    startTime: Time;
    influences: Array<string>;
    endTime: Time;
    period: string;
    description: string;
    intensity: number;
}
export type TarotCard = string;
export interface CompatibilityData {
    analysis: string;
    percentage: bigint;
}
export type ZodiacSign = string;
export interface UploadedPhoto {
    id: string;
    blob: string;
    description: string;
}
export interface KarmaDebtReading {
    timestamp: Time;
    analysis: string;
}
export interface PersonalAstrologyTimeline {
    dailyAstroReport?: string;
    theme?: string;
    processingId?: string;
    deleted: boolean;
    astroEvents: Array<AstroEvent>;
    commitNumber?: bigint;
    summaryPost?: string;
    completionStatus: string;
    clearing?: string;
    overallObjective?: string;
    cacheData?: string;
    userId: string;
    visualColorThemes: Array<string>;
    energyTrends: Array<EnergyWave>;
    mood?: string;
    generalIntegrationAnalysis?: string;
    manifesting?: string;
    parameters: AstrologyTimelineParameters;
    wisdom?: string;
    assessmentTags: Array<string>;
    lastCommunicationPrompt?: string;
    isActive: boolean;
    lifeChartReflection?: string;
    latestStubAccessDate?: Time;
    summary: string;
    lastCommunicationPromptDate?: Time;
    personalTransformation?: string;
    majorPeriods: Array<MajorPeriod>;
    visionJournaling?: string;
    charts: Charts;
    astrologicalAnalysis: AstrologyAnalysis;
    latestStubId?: string;
    dailyAstroForecast?: string;
    therapeuticWave?: string;
    lastAccessDate: Time;
    timePassageResult?: string;
    recap?: string;
    visualization?: string;
    intentionSetting?: string;
    saveDate: Time;
    midrangePlan?: string;
    rawData?: {
        rawJson: string;
        analysisParameters?: string;
        additionalParameters?: string;
        rawBlob: string;
    };
}
export interface Reading {
    sign?: ZodiacSign;
    isWeekly?: boolean;
    isDaily?: boolean;
    fortunes: Array<string>;
    timestamp: Time;
    isMonthly?: boolean;
}
export interface LightRitual {
    colorThemes: Array<string>;
    sequenceHistory: Array<string>;
    tapPatterns: Array<string>;
    lastUsed: Time;
}
export interface GardenState {
    dailyTasks: Array<string>;
    completedTasks: Array<string>;
    lastUpdated: Time;
    elements: Array<GardenElement>;
}
export interface TarotReading {
    selectedCards: Array<TarotCard>;
    fortunes: Array<string>;
    timestamp: Time;
}
export interface MeditationSession {
    duration: bigint;
    focusTime: bigint;
    timestamp: Time;
    symbol: string;
}
export interface FrequencyConfig {
    name: string;
    description: string;
    frequency: bigint;
    durations: Array<bigint>;
}
export interface FateWheelResult {
    timestamp: Time;
    outcome: string;
}
export interface LoveMessage {
    message: string;
    timestamp: Time;
}
export interface GameProgress {
    lastPlayed: Time;
    progressLevel: bigint;
    highScore: bigint;
    completedLevels: Array<bigint>;
}
export interface NiyetTextList {
    cooldownEndTime?: Time;
    animationState?: {
        velocity: bigint;
        scale: number;
        position: bigint;
    };
    niyetTexts: Array<string>;
    lastUsedNiyet?: string;
    cooldownActive: boolean;
}
export interface DreamInterpretation {
    dreamText: string;
    dreamLanguage: string;
    timestamp: Time;
    vision: Array<string>;
}
export interface GardenElement {
    id: string;
    properties: string;
    position: [bigint, bigint];
    elementType: string;
}
export interface AstroEvent {
    influences: Array<string>;
    planet: string;
    sign: string;
    description: string;
    timestamp: Time;
    eventType: string;
}
export interface ClassifiedPhoto {
    id: string;
    blob: string;
    description: string;
    objectClass: string;
    confidence: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteClassifiedPhoto(id: string): Promise<void>;
    deleteCompatibility(key: string): Promise<void>;
    deleteDailyHoroscope(id: string): Promise<void>;
    deleteDreamInterpretation(id: string): Promise<void>;
    deleteNumerologyResult(id: string): Promise<void>;
    deletePhoto(id: string): Promise<void>;
    deleteReading(id: string): Promise<void>;
    deleteSpiritualGuidanceSection(id: string): Promise<void>;
    deleteTarotReading(id: string): Promise<void>;
    getActiveFrequencySessionIds(): Promise<Array<string>>;
    getAllPersonalAstrologyTimelines(): Promise<Array<[string, PersonalAstrologyTimeline]>>;
    getAnimationState(id: string): Promise<{
        velocity: bigint;
        scale: number;
        position: bigint;
    } | null>;
    getCallerUserRole(): Promise<UserRole>;
    getClassifiedPhoto(id: string): Promise<ClassifiedPhoto | null>;
    getCompatibility(key: string): Promise<CompatibilityData | null>;
    getCompletedDailyRequests(): Promise<Array<string>>;
    getDailyHoroscope(id: string): Promise<DailyHoroscope | null>;
    getDailyReadings(): Promise<Array<Reading>>;
    getDreamInterpretation(id: string): Promise<DreamInterpretation | null>;
    getExplorationZone(userId: string): Promise<ExplorationZone | null>;
    getFrequencySession(id: string): Promise<FrequencySession | null>;
    getGameProgress(userId: string): Promise<GameProgress | null>;
    getGardenState(userId: string): Promise<GardenState | null>;
    getLightRitual(userId: string): Promise<LightRitual | null>;
    getMeditationSession(userId: string): Promise<MeditationSession | null>;
    getMonthlyReadings(): Promise<Array<Reading>>;
    getMoonPhase(userId: string): Promise<MoonPhase | null>;
    getNiyetTexts(id: string): Promise<NiyetTextList | null>;
    getNumerologyResult(id: string): Promise<NumerologyResult | null>;
    getPersonalAstrologyTimeline(userId: string): Promise<PersonalAstrologyTimeline | null>;
    getPhoto(id: string): Promise<UploadedPhoto | null>;
    getReading(id: string): Promise<Reading | null>;
    getReadings(): Promise<Array<[string, Reading]>>;
    getReadingsBySign(sign: ZodiacSign): Promise<Array<Reading>>;
    getReadingsByTime(timeFilter: Time): Promise<Array<Reading>>;
    getRecentPhotos(limit: bigint): Promise<Array<UploadedPhoto>>;
    getRecentReadings(limit: bigint): Promise<Array<Reading>>;
    getSpiritualGuidanceSection(id: string): Promise<SpiritualGuidanceSection | null>;
    getTarotCards(): Promise<Array<TarotCard>>;
    getTarotReading(id: string): Promise<TarotReading | null>;
    getWeeklyReadings(): Promise<Array<Reading>>;
    isCallerAdmin(): Promise<boolean>;
    isRequestProcessed(requestId: string): Promise<boolean>;
    markRequestProcessed(requestId: string): Promise<void>;
    saveClassifiedPhoto(id: string, photo: ClassifiedPhoto): Promise<void>;
    saveCompatibility(key: string, data: CompatibilityData): Promise<void>;
    saveDailyHoroscope(id: string, horoscope: DailyHoroscope): Promise<void>;
    saveDreamInterpretation(id: string, dream: DreamInterpretation): Promise<void>;
    saveExplorationZone(userId: string, zone: ExplorationZone): Promise<void>;
    saveGameProgress(userId: string, progress: GameProgress): Promise<void>;
    saveGardenState(userId: string, state: GardenState): Promise<void>;
    saveLightRitual(userId: string, ritual: LightRitual): Promise<void>;
    saveMeditationSession(userId: string, session: MeditationSession): Promise<void>;
    saveMoonPhase(userId: string, phase: MoonPhase): Promise<void>;
    saveMultipleReadings(newReadings: Array<[string, Reading]>): Promise<void>;
    saveNiyetTexts(id: string, texts: Array<string>): Promise<void>;
    saveNumerologyResult(id: string, result: NumerologyResult): Promise<void>;
    savePersonalAstrologyTimeline(userId: string, timeline: PersonalAstrologyTimeline): Promise<void>;
    saveReading(id: string, reading: Reading): Promise<void>;
    saveSpiritualGuidanceSection(id: string, section: SpiritualGuidanceSection): Promise<void>;
    saveTarotReading(id: string, reading: TarotReading): Promise<void>;
    startFrequencySession(id: string, config: FrequencyConfig, duration: bigint): Promise<boolean>;
    stopFrequencySession(id: string): Promise<void>;
    storeMultiplePhotos(newPhotos: Array<[string, [string, string]]>): Promise<void>;
    storePhoto(id: string, url: string, description: string): Promise<void>;
    updateAnimationState(id: string, position: bigint, velocity: bigint, scale: number): Promise<void>;
    updateCooldownState(id: string, cooldownActive: boolean, cooldownEndTime: Time | null): Promise<void>;
}
