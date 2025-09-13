import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { recoveryQuiz } from "../../lib/generalLibrary";
import { useBudgetStore } from "../../store/useBudgetStore";

export default function RecoveryQuiz() {
  const [questions, setQuestions] = useState([...recoveryQuiz]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const setOverspent = useBudgetStore((s) => s.setOverspent);
  const router = useRouter();

  const currentQuestion = questions[currentIndex];

  const handleCheck = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.ans;

    if (isCorrect) {
      const updatedQuestions = [...questions];
      updatedQuestions.splice(currentIndex, 1);

      if (updatedQuestions.length === 0) {
        setQuestions([]);
        setShowSuccess(true);
        setOverspent(false);
        return;
      }

      setQuestions(updatedQuestions);
      setCurrentIndex(0);
    } else {
      alert("❌ Oops! Try again.");
      const updatedQuestions = [...questions];
      const wrongQ = updatedQuestions.splice(currentIndex, 1)[0];
      updatedQuestions.push(wrongQ);
      setQuestions(updatedQuestions);
      setCurrentIndex(0);
    }

    setSelectedAnswer(null);
  };

  const totalQuestions = recoveryQuiz.length;
  const answered = totalQuestions - questions.length;
  const progress = answered / totalQuestions;

  return (
    <View style={styles.container}>
      {/* ✅ Success Popup */}
      <Modal visible={showSuccess} transparent onRequestClose={() => {}}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>Full Recovery</Text>
            <Text style={styles.modalDesx}>
              Blobby is healthy again!{"\n"}Be careful next time!
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowSuccess(false);
                router.replace("/tabs/pet");
              }}
            >
              <Text style={styles.modalButtonText}>Back</Text>
            </TouchableOpacity>
            <Image
              style={styles.bearContainer}
              source={require("../../assets/images/visual/recover_bear.png")}
            />
          </View>
        </View>
      </Modal>

      {/* ✅ Only render quiz if still running */}
      {!showSuccess && currentQuestion && (
        <>
          {/* Top label */}
          <View style={styles.topLabelContainer}>
            <Image
              style={styles.backBut}
              source={require("../../assets/buttons/backBut.png")}
            />
            <Text style={styles.recoveryLabel}>Recovery Quiz</Text>
          </View>

          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBg}>
              <View
                style={[styles.progress, { width: `${progress * 100}%` }]}
              />
            </View>
            <View style={styles.pillContainer}>
              <Image
                style={styles.pillImage}
                source={require("../../assets/images/visual/pill.png")}
              />
            </View>
          </View>

          {/* Question */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>
              {currentQuestion.question}
            </Text>
          </View>

          {/* True/False buttons */}
          <View style={styles.answerContainer}>
            <TouchableOpacity
              style={[
                styles.answerButtonTrue,
                selectedAnswer === true && styles.answerSelectedTrue,
              ]}
              onPress={() => setSelectedAnswer(true)}
            >
              <Text
                style={[
                  styles.answerText,
                  selectedAnswer === true && styles.answerTextSelected,
                ]}
              >
                True
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.answerButtonFalse,
                selectedAnswer === false && styles.answerSelectedFalse,
              ]}
              onPress={() => setSelectedAnswer(false)}
            >
              <Text
                style={[
                  styles.answerText,
                  selectedAnswer === false && styles.answerTextSelected,
                ]}
              >
                False
              </Text>
            </TouchableOpacity>
          </View>

          {/* Check button */}
          <TouchableOpacity
            style={[
              styles.checkButton,
              selectedAnswer !== null
                ? styles.checkActive
                : styles.checkInactive,
            ]}
            disabled={selectedAnswer === null}
            onPress={handleCheck}
          >
            <Text style={styles.checkText}>Check</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#231C1C",
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  topLabelContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBut: {
    width: "15%",
    resizeMode: "contain",
  },
  recoveryLabel: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FBEFC6",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    gap: 12,
  },
  progressBarBg: {
    flex: 1,
    height: 20,
    borderRadius: 999,
    backgroundColor: "#473e3e",
    overflow: "hidden",
  },
  progress: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#17BEBB",
  },
  pillContainer: {
    position: "absolute",
    right: 0,
    width: "20%",
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 4,
    borderColor: "#17BEBB",
    backgroundColor: "#473e3e",
    alignItems: "center",
    justifyContent: "center",
  },
  pillImage: {
    width: "50%",
    resizeMode: "contain",
  },
  questionContainer: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#2A2222",
    borderWidth: 4,
    borderColor: "#473e3e",
    borderRadius: 12,
    width: "100%",
  },
  questionText: {
    width: "95%",
    fontFamily: "BricolageGrotesqueMedium",
    fontSize: 16,
    color: "#FBEFC6",
    textAlign: "left",
  },
  answerContainer: {
    position: "absolute",
    flexDirection: "column",
    justifyContent: "space-around",
    bottom: 300,
    width: "100%",
  },
  answerButtonTrue: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#473e3e",
    marginBottom: 12,
  },
  answerSelectedTrue: {
    backgroundColor: "#17BEBB",
  },
  answerButtonFalse: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#473e3e",
    marginBottom: 12,
  },
  answerSelectedFalse: {
    backgroundColor: "#E4572E",
  },
  answerText: {
    fontFamily: "BricolageGrotesqueSemiBold",
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  answerTextSelected: {
    color: "#000",
  },
  checkButton: {
    position: "absolute",
    width: "100%",
    bottom: 40,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  checkInactive: {
    backgroundColor: "#555",
  },
  checkActive: {
    backgroundColor: "#E95F4F",
  },
  checkText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FBEFC6",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#17bebb29",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalBox: {
    width: "90%",
    backgroundColor: "#2A2222",
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#17BEBB",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 10,
  },
  modalText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FBEFC6",
    marginBottom: 12,
    textAlign: "center",
    fontFamily: "BricolageGrotesqueSemiBold",
  },
  modalDesx: {
    fontSize: 16,
    lineHeight: 22,
    color: "#FBEFC6",
    opacity: 0.9,
    textAlign: "center",
    marginBottom: 20,
    fontFamily: "BricolageGrotesqueMedium",
  },
  modalButton: {
    backgroundColor: "#17BEBB",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 36,
    marginBottom: 20,
    shadowColor: "#17BEBB",
    shadowOpacity: 0.6,
    shadowOffset: { width: 4, height: 8},
    shadowRadius: 8,
    elevation: 8,
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    fontFamily: "BricolageGrotesqueSemiBold",
  },
  bearContainer: {
    width: 160,
    height: 160,
    resizeMode: "contain",
    marginTop: 8,
  },
});
