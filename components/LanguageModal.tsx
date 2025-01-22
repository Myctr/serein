import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { languages, Language, getTranslation } from "../utils/i18n";

interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectLanguage: (language: Language) => void;
  currentLanguage: Language;
}

export default function LanguageModal({
  visible,
  onClose,
  onSelectLanguage,
  currentLanguage,
}: LanguageModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={styles.modalTitle}>
              {getTranslation(currentLanguage.id, "select-language")}
            </Text>
            {languages.map((language) => (
              <TouchableOpacity
                key={language.id}
                style={[
                  styles.languageOption,
                  language.id === currentLanguage.id && styles.selectedLanguage,
                ]}
                onPress={() => {
                  onSelectLanguage(language);
                  onClose();
                }}
              >
                <View style={styles.languageRow}>
                  <Text style={styles.flagText}>{language.flag}</Text>
                  <View style={styles.languageTextContainer}>
                    <Text
                      style={[
                        styles.languageText,
                        language.id === currentLanguage.id &&
                          styles.selectedLanguageText,
                      ]}
                    >
                      {language.nativeName}
                    </Text>
                    <Text
                      style={[
                        styles.languageSubtext,
                        language.id === currentLanguage.id &&
                          styles.selectedLanguageText,
                      ]}
                    >
                      {language.name}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>
                {getTranslation(currentLanguage.id, "cancel")}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  languageOption: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  languageRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  flagText: {
    fontSize: 24,
    marginRight: 15,
  },
  languageTextContainer: {
    flex: 1,
  },
  selectedLanguage: {
    backgroundColor: "#007AFF15",
  },
  languageText: {
    fontSize: 18,
    marginBottom: 2,
  },
  languageSubtext: {
    fontSize: 14,
    color: "#666",
  },
  selectedLanguageText: {
    color: "#007AFF",
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 15,
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
  },
  closeButtonText: {
    fontSize: 18,
    color: "#007AFF",
  },
});
