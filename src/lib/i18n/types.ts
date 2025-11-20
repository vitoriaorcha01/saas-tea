export type Language = 'pt-BR' | 'pt-PT' | 'en' | 'es' | 'fr' | 'nl';

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
  nativeName: string;
}

export interface Translations {
  // Welcome Screen
  welcome: {
    title: string;
    subtitle: string;
    description: string;
    selectLanguage: string;
    continue: string;
  };
  
  // Navigation
  nav: {
    dashboard: string;
    routine: string;
    diary: string;
    library: string;
    assistant: string;
    emergency: string;
    kids: string;
    therapists: string;
    settings: string;
  };
  
  // Dashboard
  dashboard: {
    welcome: string;
    quickActions: string;
    pauseMode: string;
    todayRoutine: string;
    recentEntries: string;
    insights: string;
  };
  
  // Routine
  routine: {
    title: string;
    morning: string;
    afternoon: string;
    evening: string;
    createNew: string;
    aiSuggestion: string;
    exportPDF: string;
  };
  
  // Diary
  diary: {
    title: string;
    newEntry: string;
    mood: string;
    food: string;
    sleep: string;
    crisis: string;
    triggers: string;
    notes: string;
    save: string;
  };
  
  // Library
  library: {
    title: string;
    search: string;
    categories: string;
    possibleCauses: string;
    whatToDo: string;
    howToPrevent: string;
    warningSign: string;
  };
  
  // Assistant
  assistant: {
    title: string;
    placeholder: string;
    send: string;
    thinking: string;
    examples: string[];
  };
  
  // Emergency Mode
  emergency: {
    title: string;
    subtitle: string;
    duringCrisis: string;
    whatToAvoid: string;
    howToCalm: string;
    safetyFirst: string;
    callHelp: string;
  };
  
  // Pause Mode
  pauseMode: {
    title: string;
    subtitle: string;
    breathe: string;
    listen: string;
    read: string;
    guidance: string;
  };
  
  // Kids Mode
  kids: {
    title: string;
    games: string;
    timer: string;
    breathing: string;
    stories: string;
  };
  
  // Therapists
  therapists: {
    title: string;
    activities: string;
    progress: string;
    communication: string;
    reports: string;
  };
  
  // Plans
  plans: {
    title: string;
    essential: {
      name: string;
      features: string[];
    };
    real: {
      name: string;
      features: string[];
    };
    complete: {
      name: string;
      features: string[];
    };
    selectPlan: string;
    currentPlan: string;
  };
  
  // Common
  common: {
    loading: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    close: string;
    confirm: string;
    search: string;
    filter: string;
    export: string;
    import: string;
    settings: string;
    logout: string;
    profile: string;
  };
}
