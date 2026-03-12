import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Use with clause for seamless data migration with canister upgrades
actor {
  include MixinStorage();

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  type ZodiacSign = Text;
  type TarotCard = Text;

  // Horoscope types
  type HoroscopeParameters = {
    theme : Text;
    energy : Text;
    difficulty : Text;
    riskArea : Text;
  };

  type HoroscopeReading = {
    prediction : Text;
    parameters : HoroscopeParameters;
    tone : Text;
  };

  type DailyHoroscope = {
    sign : ZodiacSign;
    date : Time.Time;
    readings : [HoroscopeReading];
  };

  type DailyMessage = {
    message : Text;
    timestamp : Time.Time;
  };

  type AngelCardReading = {
    card : Text;
    interpretation : Text;
    timestamp : Time.Time;
  };

  type ChakraAnalysis = {
    chakras : [Text];
    suggestions : Text;
    timestamp : Time.Time;
  };

  type MoonCalendarEntry = {
    phase : Text;
    meaning : Text;
    timestamp : Time.Time;
  };

  type FateWheelResult = {
    outcome : Text;
    timestamp : Time.Time;
  };

  type AuraReading = {
    colors : [Text];
    analysis : Text;
    timestamp : Time.Time;
  };

  type LoveMessage = {
    message : Text;
    timestamp : Time.Time;
  };

  type KarmaDebtReading = {
    analysis : Text;
    timestamp : Time.Time;
  };

  type SpiritualGuidanceResponse = {
    dailyMessage : ?DailyMessage;
    angelCardReading : ?AngelCardReading;
    chakraAnalysis : ?ChakraAnalysis;
    moonCalendarEntry : ?MoonCalendarEntry;
    fateWheelResult : ?FateWheelResult;
    auraReading : ?AuraReading;
    loveMessage : ?LoveMessage;
    karmaDebtReading : ?KarmaDebtReading;
  };

  type DreamInterpretation = {
    vision : [Text];
    timestamp : Time.Time;
    dreamText : Text;
    dreamLanguage : Text;
  };

  type TarotReading = {
    fortunes : [Text];
    timestamp : Time.Time;
    selectedCards : [TarotCard];
  };

  type Reading = {
    fortunes : [Text];
    timestamp : Time.Time;
    sign : ?ZodiacSign;
    isDaily : ?Bool;
    isWeekly : ?Bool;
    isMonthly : ?Bool;
  };

  type NumerologyResult = {
    numbers : [Nat];
    lifePathNumber : Nat;
    destinyNumber : Nat;
    personalityType : Text;
    insights : [Text];
    name : Text;
    birthDate : ?Text;
    timestamp : Time.Time;
  };

  type UploadedPhoto = {
    id : Text;
    blob : Text;
    description : Text;
  };

  type ClassifiedPhoto = {
    id : Text;
    blob : Text;
    description : Text;
    objectClass : Text;
    confidence : Float;
  };

  type CompatibilityData = {
    percentage : Nat;
    analysis : Text;
  };

  type NiyetTextList = {
    niyetTexts : [Text];
    lastUsedNiyet : ?Text;
    animationState : ?{ position : Int; velocity : Int; scale : Float };
    cooldownActive : Bool;
    cooldownEndTime : ?Time.Time;
  };

  type FrequencyConfig = {
    name : Text;
    description : Text;
    frequency : Nat;
    durations : [Nat];
  };

  type FrequencySession = {
    config : FrequencyConfig;
    duration : Nat;
    startTime : Time.Time;
    endTime : Time.Time;
    isActive : Bool;
  };

  // Mini-games types and state
  type GameProgress = {
    highScore : Nat;
    lastPlayed : Time.Time;
    progressLevel : Nat;
    completedLevels : [Nat];
  };

  type GardenElement = {
    id : Text;
    elementType : Text;
    position : (Nat, Nat);
    properties : Text;
  };

  type GardenState = {
    elements : [GardenElement];
    lastUpdated : Time.Time;
    dailyTasks : [Text];
    completedTasks : [Text];
  };

  type MeditationSession = {
    symbol : Text;
    duration : Nat;
    focusTime : Nat;
    timestamp : Time.Time;
  };

  type LightRitual = {
    tapPatterns : [Text];
    colorThemes : [Text];
    sequenceHistory : [Text];
    lastUsed : Time.Time;
  };

  type MoonPhase = {
    phase : Text;
    transitionTime : Nat;
    interactionMode : Text;
    sessionDuration : Nat;
    lastViewed : Time.Time;
  };

  type ExplorationZone = {
    zoneId : Text;
    interactions : [Text];
    soundscape : Text;
    progress : Nat;
    milestonesUnlocked : [Text];
  };

  type SpiritualGuidanceSection = {
    section : Text;
    guidance : ?SpiritualGuidanceResponse;
    timestamp : Time.Time;
  };

  // New types and fields for Kişisel Astroloji Zaman Çizelgesi feature
  type BirthLocation = {
    city : Text;
    country : Text;
    latitude : Float;
    longitude : Float;
  };

  type AstrologyTimelineParameters = {
    userId : Text;
    birthDate : Time.Time;
    birthTime : ?Int;
    birthLocation : BirthLocation;
    requestDataId : ?Text;
    sessionId : ?Text;
    cached : ?Bool;
    rawDataJson : ?Text;
    rawDataBlob : ?Text;
    analysisParameters : ?Text;
    additionalParameters : ?Text;
  };

  type AstroEvent = {
    planet : Text;
    eventType : Text;
    sign : Text;
    timestamp : Time.Time;
    description : Text;
    influences : [Text];
  };

  type EnergyWave = {
    period : Text;
    intensity : Float;
    startTime : Time.Time;
    endTime : Time.Time;
    description : Text;
    influences : [Text];
  };

  type MajorPeriod = {
    theme : Text;
    startTime : Time.Time;
    endTime : Time.Time;
    description : Text;
    influences : [Text];
  };

  type AstrologyAnalysis = {
    summaryText : Text;
    supportingSummary : ?Text;
    energyWaves : [EnergyWave];
    astrologicalSummary : Text;
    biggestTrends : Text;
    spiritualMessage : Text;
    dailyCommentaries : [Text];
    weeklyCommentaries : [Text];
    monthlyCommentaries : [Text];
    periodMessages : [Text];
    periodicMessages : [Text];
    energeticSpeaking : [Text];
    energyAnalysis : [Text];
    energyTips : [Text];
  };

  type Charts = {
    transitChart : ?Text;
    astrologChart : ?Text;
    timePassageCharts : ?Text;
    solarFireChart : ?Text;
    instructionImages : [Text];
    analysisCharts : [Text];
    energeticPatterns : [Text];
    trendAnalysisCharts : [Text];
    emotionalCycles : [Text];
    futureCycles : [Text];
    spiritualGrowthCharts : [Text];
  };

  type PersonalAstrologyTimeline = {
    userId : Text;
    parameters : AstrologyTimelineParameters;
    astrologicalAnalysis : AstrologyAnalysis;
    charts : Charts;
    astroEvents : [AstroEvent];
    energyTrends : [EnergyWave];
    majorPeriods : [MajorPeriod];
    summary : Text;
    rawData : ?{
      rawJson : Text;
      rawBlob : Text;
      analysisParameters : ?Text;
      additionalParameters : ?Text;
    };
    saveDate : Time.Time;
    lastAccessDate : Time.Time;
    mood : ?Text;
    theme : ?Text;
    dailyAstroForecast : ?Text;
    dailyAstroReport : ?Text;
    clearing : ?Text;
    personalTransformation : ?Text;
    manifesting : ?Text;
    wisdom : ?Text;
    latestStubId : ?Text;
    latestStubAccessDate : ?Time.Time;
    timePassageResult : ?Text;
    lastCommunicationPrompt : ?Text;
    lastCommunicationPromptDate : ?Time.Time;
    completionStatus : Text;
    visualization : ?Text;
    visionJournaling : ?Text;
    summaryPost : ?Text;
    overallObjective : ?Text;
    midrangePlan : ?Text;
    recap : ?Text;
    intentionSetting : ?Text;
    lifeChartReflection : ?Text;
    therapeuticWave : ?Text;
    generalIntegrationAnalysis : ?Text;
    assessmentTags : [Text];
    visualColorThemes : [Text];
    processingId : ?Text;
    cacheData : ?Text;
    isActive : Bool;
    deleted : Bool;
    commitNumber : ?Nat;
  };

  // Storage variables
  let readingsMap = Map.empty<Text, Reading>();
  let numerologyResultsMap = Map.empty<Text, NumerologyResult>();
  let tarotReadingsMap = Map.empty<Text, TarotReading>();
  let photosMap = Map.empty<Text, UploadedPhoto>();
  let compatibilityMap = Map.empty<Text, CompatibilityData>();
  let classifiedPhotosMap = Map.empty<Text, ClassifiedPhoto>();
  let dreamInterpretationsMap = Map.empty<Text, DreamInterpretation>();
  let dailyHoroscopesMap = Map.empty<Text, DailyHoroscope>();
  let processedRequests = Set.empty<Text>();
  let animationStateMap = Map.empty<Text, { position : Int; velocity : Int; scale : Float }>();
  let niyetTextsMap = Map.empty<Text, NiyetTextList>();
  let frequencySessionsMap = Map.empty<Text, FrequencySession>();
  let gameProgressMap = Map.empty<Text, GameProgress>();
  let gardenStateMap = Map.empty<Text, GardenState>();
  let meditationSessionsMap = Map.empty<Text, MeditationSession>();
  let lightRitualsMap = Map.empty<Text, LightRitual>();
  let moonPhasesMap = Map.empty<Text, MoonPhase>();
  let explorationZonesMap = Map.empty<Text, ExplorationZone>();
  let spiritualGuidanceSectionsMap = Map.empty<Text, SpiritualGuidanceSection>();

  // New variable for Personal Astrology Timeline feature
  let personalAstrologyTimelines = Map.empty<Text, PersonalAstrologyTimeline>();

  // Initialize with supported tarot cards and frequencies
  let tarotCards = [
    "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
    "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
    "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
    "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World",
    "Ace of Cups", "Two of Cups", "Three of Cups", "Four of Cups", "Five of Cups",
    "Six of Cups", "Seven of Cups", "Eight of Cups", "Nine of Cups", "Ten of Cups",
    "Page of Cups", "Knight of Cups", "Queen of Cups", "King of Cups",
    "Ace of Pentacles", "Two of Pentacles", "Three of Pentacles", "Four of Pentacles",
    "Five of Pentacles", "Six of Pentacles", "Seven of Pentacles", "Eight of Pentacles",
    "Nine of Pentacles", "Ten of Pentacles", "Page of Pentacles", "Knight of Pentacles",
    "Queen of Pentacles", "King of Pentacles",
    "Ace of Swords", "Two of Swords", "Three of Swords", "Four of Swords",
    "Five of Swords", "Six of Swords", "Seven of Swords", "Eight of Swords",
    "Nine of Swords", "Ten of Swords", "Page of Swords", "Knight of Swords",
    "Queen of Swords", "King of Swords",
    "Ace of Wands", "Two of Wands", "Three of Wands", "Four of Wands",
    "Five of Wands", "Six of Wands", "Seven of Wands", "Eight of Wands",
    "Nine of Wands", "Ten of Wands", "Page of Wands", "Knight of Wands",
    "Queen of Wands", "King of Wands",
  ];

  // Spiritual guidance methods

  // Save spiritual guidance section
  public shared ({ caller }) func saveSpiritualGuidanceSection(id : Text, section : SpiritualGuidanceSection) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save spiritual guidance sections");
    };
    spiritualGuidanceSectionsMap.add(id, section);
  };

  // Get spiritual guidance section
  public query ({ caller }) func getSpiritualGuidanceSection(id : Text) : async ?SpiritualGuidanceSection {
    spiritualGuidanceSectionsMap.get(id);
  };

  // Delete spiritual guidance section
  public shared ({ caller }) func deleteSpiritualGuidanceSection(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete spiritual guidance sections");
    };
    spiritualGuidanceSectionsMap.remove(id);
  };

  // Frequency Healing methods
  public shared ({ caller }) func startFrequencySession(id : Text, config : FrequencyConfig, duration : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can start frequency sessions");
    };
    let startTime = Time.now();
    let session : FrequencySession = {
      config;
      duration;
      startTime;
      endTime = startTime + duration * 60000000;
      isActive = true;
    };
    frequencySessionsMap.add(id, session);
    true;
  };

  public shared ({ caller }) func stopFrequencySession(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can stop frequency sessions");
    };
    switch (frequencySessionsMap.get(id)) {
      case (null) {};
      case (?session) {
        let updatedSession = { session with isActive = false };
        frequencySessionsMap.add(id, updatedSession);
      };
    };
  };

  public query ({ caller }) func getFrequencySession(id : Text) : async ?FrequencySession {
    frequencySessionsMap.get(id);
  };

  public query ({ caller }) func getActiveFrequencySessionIds() : async [Text] {
    let activeSessions = List.empty<Text>();
    for ((id, session) in frequencySessionsMap.entries()) {
      if (session.isActive) {
        activeSessions.add(id);
      };
    };
    activeSessions.toArray();
  };

  // Mini-games progress management
  public shared ({ caller }) func saveGameProgress(userId : Text, progress : GameProgress) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save game progress");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own game progress");
    };
    gameProgressMap.add(userId, progress);
  };

  public query ({ caller }) func getGameProgress(userId : Text) : async ?GameProgress {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own game progress");
    };
    gameProgressMap.get(userId);
  };

  public shared ({ caller }) func saveGardenState(userId : Text, state : GardenState) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save garden state");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own garden state");
    };
    gardenStateMap.add(userId, state);
  };

  public query ({ caller }) func getGardenState(userId : Text) : async ?GardenState {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own garden state");
    };
    gardenStateMap.get(userId);
  };

  // Mini-games related methods
  public shared ({ caller }) func saveMeditationSession(userId : Text, session : MeditationSession) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save meditation sessions");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own meditation session");
    };
    meditationSessionsMap.add(userId, session);
  };

  public query ({ caller }) func getMeditationSession(userId : Text) : async ?MeditationSession {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own meditation session");
    };
    meditationSessionsMap.get(userId);
  };

  public shared ({ caller }) func saveLightRitual(userId : Text, ritual : LightRitual) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save light rituals");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own light ritual");
    };
    lightRitualsMap.add(userId, ritual);
  };

  public query ({ caller }) func getLightRitual(userId : Text) : async ?LightRitual {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own light ritual");
    };
    lightRitualsMap.get(userId);
  };

  public shared ({ caller }) func saveMoonPhase(userId : Text, phase : MoonPhase) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save moon phases");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own moon phase");
    };
    moonPhasesMap.add(userId, phase);
  };

  public query ({ caller }) func getMoonPhase(userId : Text) : async ?MoonPhase {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own moon phase");
    };
    moonPhasesMap.get(userId);
  };

  public shared ({ caller }) func saveExplorationZone(userId : Text, zone : ExplorationZone) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save exploration zones");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own exploration zone");
    };
    explorationZonesMap.add(userId, zone);
  };

  public query ({ caller }) func getExplorationZone(userId : Text) : async ?ExplorationZone {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own exploration zone");
    };
    explorationZonesMap.get(userId);
  };

  // Existing horoscope and reading methods
  public shared ({ caller }) func saveReading(id : Text, reading : Reading) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save readings");
    };
    readingsMap.add(id, reading);
  };

  public shared ({ caller }) func saveMultipleReadings(newReadings : [(Text, Reading)]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save readings");
    };
    for ((id, reading) in newReadings.values()) {
      readingsMap.add(id, reading);
    };
  };

  public query ({ caller }) func getReading(id : Text) : async ?Reading {
    readingsMap.get(id);
  };

  public shared ({ caller }) func deleteReading(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete readings");
    };
    readingsMap.remove(id);
  };

  public shared ({ caller }) func saveNumerologyResult(id : Text, result : NumerologyResult) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save numerology results");
    };
    numerologyResultsMap.add(id, result);
  };

  public query ({ caller }) func getNumerologyResult(id : Text) : async ?NumerologyResult {
    numerologyResultsMap.get(id);
  };

  public shared ({ caller }) func deleteNumerologyResult(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete numerology results");
    };
    numerologyResultsMap.remove(id);
  };

  public shared ({ caller }) func saveTarotReading(id : Text, reading : TarotReading) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save tarot readings");
    };
    tarotReadingsMap.add(id, reading);
  };

  public query ({ caller }) func getTarotReading(id : Text) : async ?TarotReading {
    tarotReadingsMap.get(id);
  };

  public shared ({ caller }) func deleteTarotReading(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete tarot readings");
    };
    tarotReadingsMap.remove(id);
  };

  public shared ({ caller }) func storePhoto(id : Text, url : Text, description : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can store photos");
    };
    let photo : UploadedPhoto = {
      id;
      blob = url;
      description;
    };
    photosMap.add(id, photo);
  };

  public shared ({ caller }) func storeMultiplePhotos(newPhotos : [(Text, (Text, Text))]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can store photos");
    };
    for ((id, (url, description)) in newPhotos.values()) {
      let photo : UploadedPhoto = {
        id;
        blob = url;
        description;
      };
      photosMap.add(id, photo);
    };
  };

  public query ({ caller }) func getPhoto(id : Text) : async ?UploadedPhoto {
    photosMap.get(id);
  };

  public shared ({ caller }) func deletePhoto(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete photos");
    };
    photosMap.remove(id);
  };

  public shared ({ caller }) func saveClassifiedPhoto(id : Text, photo : ClassifiedPhoto) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save classified photos");
    };
    classifiedPhotosMap.add(id, photo);
  };

  public query ({ caller }) func getClassifiedPhoto(id : Text) : async ?ClassifiedPhoto {
    classifiedPhotosMap.get(id);
  };

  public shared ({ caller }) func deleteClassifiedPhoto(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete classified photos");
    };
    classifiedPhotosMap.remove(id);
  };

  public shared ({ caller }) func saveDreamInterpretation(id : Text, dream : DreamInterpretation) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save dream interpretations");
    };
    dreamInterpretationsMap.add(id, dream);
  };

  public query ({ caller }) func getDreamInterpretation(id : Text) : async ?DreamInterpretation {
    dreamInterpretationsMap.get(id);
  };

  public shared ({ caller }) func deleteDreamInterpretation(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete dream interpretations");
    };
    dreamInterpretationsMap.remove(id);
  };

  public shared ({ caller }) func saveCompatibility(key : Text, data : CompatibilityData) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save compatibility data");
    };
    compatibilityMap.add(key, data);
  };

  public query ({ caller }) func getCompatibility(key : Text) : async ?CompatibilityData {
    compatibilityMap.get(key);
  };

  public shared ({ caller }) func deleteCompatibility(key : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete compatibility data");
    };
    compatibilityMap.remove(key);
  };

  public query ({ caller }) func getTarotCards() : async [TarotCard] {
    tarotCards;
  };

  func filterBySign(readings : Iter.Iter<(Text, Reading)>, sign : ZodiacSign) : Iter.Iter<(Text, Reading)> {
    readings.filter(
      func((_, reading)) { reading.sign == ?sign }
    );
  };

  func filterByTime(readings : Iter.Iter<(Text, Reading)>, timeFilter : Time.Time) : Iter.Iter<(Text, Reading)> {
    readings.filter(
      func((_, reading)) { reading.timestamp >= timeFilter }
    );
  };

  func filterByBoolean(readings : Iter.Iter<(Text, Reading)>, boolFunction : Reading -> Nat) : Iter.Iter<(Text, Reading)> {
    readings.filter(
      func((_, reading)) { boolFunction(reading) == 1 }
    );
  };

  public query ({ caller }) func getRecentReadings(limit : Nat) : async [Reading] {
    readingsMap.values().toArray().reverse().sliceToArray(0, limit);
  };

  public query ({ caller }) func getReadingsBySign(sign : ZodiacSign) : async [Reading] {
    filterBySign(readingsMap.entries(), sign).map(func((_, reading)) { reading }).toArray();
  };

  public query ({ caller }) func getReadingsByTime(timeFilter : Time.Time) : async [Reading] {
    filterByTime(readingsMap.entries(), timeFilter).map(func((_, reading)) { reading }).toArray();
  };

  public query ({ caller }) func getDailyReadings() : async [Reading] {
    filterByBoolean(readingsMap.entries(), func(x) { if (x.isDaily == ?true) { 1 } else { 0 } }).map(func((_, reading)) { reading }).toArray();
  };

  public query ({ caller }) func getWeeklyReadings() : async [Reading] {
    filterByBoolean(readingsMap.entries(), func(x) { if (x.isWeekly == ?true) { 1 } else { 0 } }).map(func((_, reading)) { reading }).toArray();
  };

  public query ({ caller }) func getMonthlyReadings() : async [Reading] {
    filterByBoolean(readingsMap.entries(), func(x) { if (x.isMonthly == ?true) { 1 } else { 0 } }).map(func((_, reading)) { reading }).toArray();
  };

  public query ({ caller }) func getRecentPhotos(limit : Nat) : async [UploadedPhoto] {
    photosMap.values().toArray().reverse().sliceToArray(0, limit);
  };

  public shared ({ caller }) func markRequestProcessed(requestId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark requests as processed");
    };
    processedRequests.add(requestId);
  };

  public query ({ caller }) func isRequestProcessed(requestId : Text) : async Bool {
    processedRequests.contains(requestId);
  };

  public shared ({ caller }) func getCompletedDailyRequests() : async [Text] {
    let completedRequests = List.empty<Text>();
    let now = Time.now();
    processedRequests.toArray().forEach(
      func(requestId) {
        if (now - 1000000000 < 24 * 1000000000) {
          completedRequests.add(requestId);
        };
      }
    );
    completedRequests.toArray();
  };

  public shared ({ caller }) func saveDailyHoroscope(id : Text, horoscope : DailyHoroscope) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save daily horoscopes");
    };
    dailyHoroscopesMap.add(id, horoscope);
  };

  public query ({ caller }) func getDailyHoroscope(id : Text) : async ?DailyHoroscope {
    dailyHoroscopesMap.get(id);
  };

  public shared ({ caller }) func deleteDailyHoroscope(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete daily horoscopes");
    };
    dailyHoroscopesMap.remove(id);
  };

  public shared ({ caller }) func saveNiyetTexts(id : Text, texts : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save niyet texts");
    };
    let niyetTexts : NiyetTextList = {
      niyetTexts = texts;
      lastUsedNiyet = null;
      animationState = null;
      cooldownActive = false;
      cooldownEndTime = null;
    };
    niyetTextsMap.add(id, niyetTexts);
  };

  public shared ({ caller }) func updateCooldownState(id : Text, cooldownActive : Bool, cooldownEndTime : ?Time.Time) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cooldown state");
    };
    switch (niyetTextsMap.get(id)) {
      case (null) {};
      case (?existing) {
        let updated : NiyetTextList = {
          existing with
          cooldownActive;
          cooldownEndTime;
        };
        niyetTextsMap.add(id, updated);
      };
    };
  };

  public query ({ caller }) func getNiyetTexts(id : Text) : async ?NiyetTextList {
    niyetTextsMap.get(id);
  };

  public shared ({ caller }) func updateAnimationState(id : Text, position : Int, velocity : Int, scale : Float) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update animation state");
    };
    let state = { position; velocity; scale };
    animationStateMap.add(id, state);
  };

  public query ({ caller }) func getAnimationState(id : Text) : async ?{ position : Int; velocity : Int; scale : Float } {
    animationStateMap.get(id);
  };

  // New methods for Personal Astrology Timeline feature with proper authorization
  public shared ({ caller }) func savePersonalAstrologyTimeline(userId : Text, timeline : PersonalAstrologyTimeline) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save personal astrology timelines");
    };
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only save your own astrology timeline");
    };
    personalAstrologyTimelines.add(userId, timeline);
  };

  public query ({ caller }) func getPersonalAstrologyTimeline(userId : Text) : async ?PersonalAstrologyTimeline {
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own astrology timeline");
    };
    personalAstrologyTimelines.get(userId);
  };

  public query ({ caller }) func getAllPersonalAstrologyTimelines() : async [(Text, PersonalAstrologyTimeline)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all astrology timelines");
    };
    personalAstrologyTimelines.toArray();
  };

  public query ({ caller }) func getReadings() : async [(Text, Reading)] {
    readingsMap.toArray();
  };
};
