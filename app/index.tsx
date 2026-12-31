import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
  I18nManager,
} from "react-native";
import { Audio } from "expo-av";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { audioManager, formatTime } from "../utils/audio";
import TimerModal from "../components/TimerModal";
import LanguageModal from "../components/LanguageModal";
import {
  Language,
  languages,
  getTranslation,
  getDeviceLanguage,
} from "../utils/i18n";

const LANGUAGE_STORAGE_KEY = "@serein/language.v1";

interface NoiseMode {
  id: string;
  name: string;
  description: string;
  useCases: string[];
  backgroundColor: string;
  soundFile: any;
}

const getNoiseModes = (languageId: string): NoiseMode[] => [
  {
    id: "white",
    name: getTranslation(languageId, "white-noise"),
    description: getTranslation(languageId, "white-noise-description"),
    useCases: [
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "focus"),
      getTranslation(languageId, "tinnitus-relief"),
    ],
    backgroundColor: "#E8F3F3",
    soundFile: require("../assets/audio/03-White-Noise-1min.mp3"),
  },
  {
    id: "pink",
    name: getTranslation(languageId, "pink-noise"),
    description: getTranslation(languageId, "pink-noise-description"),
    useCases: [
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "meditation"),
      getTranslation(languageId, "stress-relief"),
    ],
    backgroundColor: "#F3E8EC",
    soundFile: require("../assets/audio/07-PinkNoise-1min.mp3"),
  },
  {
    id: "rain",
    name: getTranslation(languageId, "rain"),
    description: getTranslation(languageId, "rain-description"),
    useCases: [
      getTranslation(languageId, "relaxation"),
      getTranslation(languageId, "study"),
      getTranslation(languageId, "peaceful-ambiance"),
    ],
    backgroundColor: "#E8ECF3",
    soundFile: require("../assets/audio/44-Rain-1min.mp3"),
  },
  {
    id: "ocean",
    name: getTranslation(languageId, "ocean"),
    description: getTranslation(languageId, "ocean-description"),
    useCases: [
      getTranslation(languageId, "meditation"),
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "stress-relief"),
    ],
    backgroundColor: "#E8F3F0",
    soundFile: require("../assets/audio/26-Ocean-1min.mp3"),
  },
  {
    id: "waterfall",
    name: getTranslation(languageId, "waterfall"),
    description: getTranslation(languageId, "waterfall-description"),
    useCases: [
      getTranslation(languageId, "focus"),
      getTranslation(languageId, "meditation"),
      getTranslation(languageId, "background"),
    ],
    backgroundColor: "#E8EFF3",
    soundFile: require("../assets/audio/32-Waterfall-1min.mp3"),
  },
  {
    id: "waves",
    name: getTranslation(languageId, "waves"),
    description: getTranslation(languageId, "waves-description"),
    useCases: [
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "relaxation"),
      getTranslation(languageId, "meditation"),
    ],
    backgroundColor: "#E8F3F3",
    soundFile: require("../assets/audio/47-Waves-1min.mp3"),
  },
  {
    id: "fan",
    name: getTranslation(languageId, "fan"),
    description: getTranslation(languageId, "fan-description"),
    useCases: [
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "work"),
      getTranslation(languageId, "study"),
    ],
    backgroundColor: "#F0F0F0",
    soundFile: require("../assets/audio/20-Fan-1min.mp3"),
  },
  {
    id: "underwater",
    name: getTranslation(languageId, "underwater"),
    description: getTranslation(languageId, "underwater-description"),
    useCases: [
      getTranslation(languageId, "meditation"),
      getTranslation(languageId, "deep-focus"),
      getTranslation(languageId, "relaxation"),
    ],
    backgroundColor: "#E8F0F3",
    soundFile: require("../assets/audio/38-Underwater-1min.mp3"),
  },
  {
    id: "train",
    name: getTranslation(languageId, "train"),
    description: getTranslation(languageId, "train-description"),
    useCases: [
      getTranslation(languageId, "sleep"),
      getTranslation(languageId, "travel-ambiance"),
      getTranslation(languageId, "background"),
    ],
    backgroundColor: "#F3F0E8",
    soundFile: require("../assets/audio/51-Train-1min.mp3"),
  },
];

export default function NoiseGenerator() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>(
    languages[0]
  );
  const [noiseModes, setNoiseModes] = useState<NoiseMode[]>(
    getNoiseModes(currentLanguage.id)
  );
  const [selectedMode, setSelectedMode] = useState<NoiseMode>(noiseModes[0]);
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [showTimerModal, setShowTimerModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState<number>(0);
  const isPlayingRef = useRef(isPlaying);
  const languageRef = useRef(currentLanguage);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    languageRef.current = currentLanguage;
  }, [currentLanguage]);

  // Load saved language or detect device language on first launch
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguageId = await AsyncStorage.getItem(
          LANGUAGE_STORAGE_KEY
        );
        if (savedLanguageId) {
          const savedLanguage = languages.find(
            (lang) => lang.id === savedLanguageId
          );
          if (savedLanguage) {
            setCurrentLanguage(savedLanguage);
            return;
          }
        }
        // No saved language or invalid saved language, use device language
        const deviceLanguage = getDeviceLanguage();
        setCurrentLanguage(deviceLanguage);
      } catch (error) {
        console.error("Error loading language preference:", error);
      }
    };

    loadLanguage();
  }, []);

  // Save language preference when it changes
  const handleLanguageChange = async (language: Language) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language.id);
      setCurrentLanguage(language);
    } catch (error) {
      console.error("Error saving language preference:", error);
    }
  };

  useEffect(() => {
    // Configure playback behavior once when the screen mounts.
    const setupAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
        });
      } catch (error) {
        console.error("Error setting up audio:", error);
        Alert.alert(
          getTranslation(languageRef.current.id, "error"),
          getTranslation(languageRef.current.id, "audio-error")
        );
      }
    };

    setupAudio();

    // Cleanup when component unmounts
    return () => {
      audioManager.cleanup();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadNewSound = async () => {
      try {
        // Stop the current sound before loading the new one.
        if (audioManager.hasLoadedSound()) {
          await audioManager.stopSound();
        }
        await audioManager.loadSound(selectedMode.soundFile);
        if (!cancelled && isPlayingRef.current) {
          await audioManager.playSound();
        }
      } catch (error) {
        console.error("Error loading sound:", error);
        if (!cancelled) {
          Alert.alert(
            getTranslation(languageRef.current.id, "error"),
            getTranslation(languageRef.current.id, "audio-error")
          );
        }
      }
    };

    loadNewSound();
    return () => {
      cancelled = true;
    };
  }, [selectedMode.soundFile]);

  useEffect(() => {
    // Update noise modes and keep the current selection when language changes.
    const updatedModes = getNoiseModes(currentLanguage.id);
    setNoiseModes(updatedModes);
    setSelectedMode((current) =>
      updatedModes.find((mode) => mode.id === current.id) || updatedModes[0]
    );

    // Update RTL layout for Arabic.
    if (currentLanguage.direction === "rtl" && !I18nManager.isRTL) {
      I18nManager.forceRTL(true);
    } else if (currentLanguage.direction === "ltr" && I18nManager.isRTL) {
      I18nManager.forceRTL(false);
    }
  }, [currentLanguage]);

  const togglePlayPause = async () => {
    if (isPlaying) {
      await audioManager.pauseSound();
      setIsPlaying(false);
    } else {
      await audioManager.playSound();
      setIsPlaying(true);
    }
  };

  const selectNoiseMode = (mode: NoiseMode) => {
    setSelectedMode(mode);
    setShowModeSelector(false);
  };

  const handleTimerSelect = (minutes: number) => {
    // If there's already a timer running, we want to reset it
    const wasPlaying = isPlaying;

    // Update the UI state immediately
    setActiveTimer(minutes);
    setRemainingTime(minutes * 60);

    // Set the new timer
    audioManager.setTimer(
      minutes,
      () => {
        setIsPlaying(false);
        setActiveTimer(null);
        setRemainingTime(0);
        Alert.alert(
          getTranslation(currentLanguage.id, "timer-ended"),
          getTranslation(currentLanguage.id, "session-ended")
        );
      },
      (remaining) => {
        setRemainingTime(remaining);
      }
    );

    // If the sound was playing, ensure the timer starts immediately
    if (wasPlaying) {
      audioManager.playSound();
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: selectedMode.backgroundColor },
      ]}
    >
      <StatusBar style="auto" />

      {/* Language Selection Button */}
      <TouchableOpacity
        style={styles.languageButton}
        onPress={() => setShowLanguageModal(true)}
      >
        <Text style={styles.languageButtonText}>
          {currentLanguage.nativeName}
        </Text>
      </TouchableOpacity>

      {/* Mode Selection Button */}
      <TouchableOpacity
        style={styles.modeButton}
        onPress={() => setShowModeSelector(true)}
      >
        <Text style={styles.modeButtonText}>{selectedMode.name}</Text>
      </TouchableOpacity>

      {/* Play/Pause and Timer Section */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.playButton} onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={40}
            color="white"
          />
          {activeTimer && remainingTime > 0 && (
            <Text style={styles.timerCountdown}>
              {formatTime(remainingTime)}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.timerButton,
            activeTimer ? styles.timerButtonActive : null,
          ]}
          onPress={() => setShowTimerModal(true)}
        >
          <Ionicons
            name="timer-outline"
            size={24}
            color={activeTimer ? "white" : "#007AFF"}
          />
          {activeTimer && (
            <Text style={[styles.timerText, { color: "white" }]}>
              {activeTimer} min
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Noise Details Section */}
      <View style={styles.detailsSection}>
        <Text style={styles.detailsTitle}>
          {getTranslation(currentLanguage.id, "about")} {selectedMode.name}
        </Text>
        <Text style={styles.detailsDescription}>
          {selectedMode.description}
        </Text>
        <Text style={styles.detailsSubtitle}>
          {getTranslation(currentLanguage.id, "common-uses")}
        </Text>
        {selectedMode.useCases.map((useCase, index) => (
          <Text key={index} style={styles.useCase}>
            • {useCase}
          </Text>
        ))}
      </View>

      {/* Mode Selection Modal */}
      <Modal
        visible={showModeSelector}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModeSelector(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowModeSelector(false)}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity
              activeOpacity={1}
              style={styles.modalContent}
              onPress={(e) => e.stopPropagation()}
            >
              <Text style={styles.modalTitle}>
                {getTranslation(currentLanguage.id, "select-noise")}
              </Text>
              {noiseModes.map((mode) => (
                <TouchableOpacity
                  key={mode.id}
                  style={styles.modeOption}
                  onPress={() => selectNoiseMode(mode)}
                >
                  <Text style={styles.modeOptionText}>{mode.name}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowModeSelector(false)}
              >
                <Text style={styles.closeButtonText}>
                  {getTranslation(currentLanguage.id, "close")}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Timer Modal */}
      <TimerModal
        visible={showTimerModal}
        onClose={() => setShowTimerModal(false)}
        onSelectTimer={handleTimerSelect}
      />

      {/* Language Modal */}
      <LanguageModal
        visible={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
        onSelectLanguage={handleLanguageChange}
        currentLanguage={currentLanguage}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  languageButton: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  languageButtonText: {
    fontSize: 16,
    fontFamily: "Ubuntu-Medium",
  },
  modeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modeButtonText: {
    fontSize: 20,
    fontFamily: "Ubuntu-Bold",
    color: "#2C3E50",
  },
  controlsContainer: {
    alignItems: "center",
    marginVertical: 40,
  },
  playButton: {
    backgroundColor: "#007AFF",
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  timerCountdown: {
    position: "absolute",
    bottom: 15,
    color: "white",
    fontSize: 16,
    fontFamily: "Ubuntu-Medium",
  },
  timerButton: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timerButtonActive: {
    backgroundColor: "#007AFF",
  },
  timerText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: "Ubuntu-Medium",
    color: "#007AFF",
  },
  detailsSection: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: 24,
    borderRadius: 20,
    width: "100%",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  detailsTitle: {
    fontSize: 22,
    fontFamily: "Ubuntu-Bold",
    color: "#2C3E50",
    marginBottom: 12,
  },
  detailsDescription: {
    fontSize: 16,
    fontFamily: "Ubuntu",
    color: "#34495E",
    marginBottom: 20,
    lineHeight: 24,
  },
  detailsSubtitle: {
    fontSize: 18,
    fontFamily: "Ubuntu-Bold",
    color: "#2C3E50",
    marginBottom: 12,
  },
  useCase: {
    fontSize: 16,
    fontFamily: "Ubuntu",
    marginLeft: 10,
    marginBottom: 8,
    color: "#34495E",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: "Ubuntu-Bold",
    color: "#2C3E50",
    marginBottom: 24,
    textAlign: "center",
  },
  modeOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  modeOptionText: {
    fontSize: 18,
    fontFamily: "Ubuntu-Medium",
    color: "#34495E",
  },
  closeButton: {
    marginTop: 24,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 15,
  },
  closeButtonText: {
    fontSize: 18,
    fontFamily: "Ubuntu-Medium",
    color: "#007AFF",
  },
});
