import { MenuAction } from "@react-native-menu/menu"
import { en, es, Translation } from "./translations"
import { useCallback } from "react"
import {
  GRAPHIC_MODES,
  GraphicsMode,
  INSTRUMENT_IDS,
  InstrumentType,
  LANGUAGE_IDS,
  LanguageType,
  STRETCH_TUNING_IDS,
  StretchTuningType,
  THEME_IDS,
  ThemeType,
  TUNING_IDS,
  TuningType,
  useConfigStore,
} from "./stores/configStore"

/**
 * React hook that provides the proper translation function
 * according to the device's preferences or app settings.
 * @returns a function to use as t('key'), where 'key' keyof Translation.
 */
export const useTranslation = () => {
  const language = useConfigStore((state) => state.language)
  const t = useCallback(
    (key: keyof Translation) => {
      switch (language) {
        case "en":
          return en[key]
        case "es":
          return es[key]
      }
    },
    [language]
  )
  return t
}

export const useSettingsOptions = () => {
  const t = useTranslation()
  return {
    getInstrumentName: (instrument: InstrumentType): string => {
      switch (instrument) {
        case "guitar":
          return t("guitar")
        case "chromatic":
          return t("chromatic")
      }
    },

    getLanguageName: (language: LanguageType): string => {
      switch (language) {
        case "en":
          return "English"
        case "es":
          return "Español"
      }
    },

    getThemeName: (theme: ThemeType): string => {
      switch (theme) {
        case "dark":
          return t("dark")
      }
    },

    getTuningName: (tuning: TuningType): string => {
      switch (tuning) {
        case "ref_440":
          return t("tuning_440")
        case "ref_444":
          return t("tuning_444")
        case "ref_432":
          return t("tuning_432")
      }
    },

    getStretchTuningName: (stretchTuning: StretchTuningType): string => {
      switch (stretchTuning) {
        case "none":
          return t("stretch_none")
        case "upright":
          return t("stretch_upright")
        case "spinet":
          return t("stretch_spinet")
        case "console":
          return t("stretch_console")
        case "studio":
          return t("stretch_studio")
        case "baby_grand":
          return t("stretch_baby_grand")
      }
    },

    getGraphicModeName: (graphics: GraphicsMode): string => {
      switch (graphics) {
        case "high":
          return t("graphics_high")
        case "low":
          return t("graphics_low")
      }
    },

    getInstruments: function () {
      return INSTRUMENT_IDS.map((id) => ({ id, title: this.getInstrumentName(id) } as MenuAction))
    },
    getLanguages: function () {
      return LANGUAGE_IDS.map((id) => ({ id, title: this.getLanguageName(id) } as MenuAction))
    },
    getThemes: function () {
      return THEME_IDS.map((id) => ({ id, title: this.getThemeName(id) } as MenuAction))
    },
    getTunings: function () {
      return TUNING_IDS.map((id) => ({ id, title: this.getTuningName(id) } as MenuAction))
    },
    getStretchTunings: function () {
      return STRETCH_TUNING_IDS.map((id) => ({ id, title: this.getStretchTuningName(id) } as MenuAction))
    },
    getGraphics: function () {
      return GRAPHIC_MODES.map((id) => ({ id, title: this.getGraphicModeName(id) } as MenuAction))
    },
  }
}
