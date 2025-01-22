import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
} from "react-native";
import { timerOptions } from "../utils/audio";

interface TimerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectTimer: (minutes: number) => void;
}

export default function TimerModal({
  visible,
  onClose,
  onSelectTimer,
}: TimerModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Set Timer</Text>
              {timerOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={styles.timerOption}
                  onPress={() => {
                    onSelectTimer(option.value);
                    onClose();
                  }}
                >
                  <Text style={styles.timerOptionText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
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
  timerOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  timerOptionText: {
    fontSize: 18,
    fontFamily: "Ubuntu-Medium",
    color: "#34495E",
    textAlign: "center",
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
