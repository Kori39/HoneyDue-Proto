import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import LottieView from 'lottie-react-native';
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useBudgetStore } from "../../../store/useBudgetStore";


export default function Pet() {
  const overspent = useBudgetStore((state) => state.overspent);
  const router = useRouter();

  // animations
  const pointerAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);

  useEffect(() => {
    if (!overspent) return;

    // bobbing pointer
    Animated.loop(
      Animated.sequence([
        Animated.timing(pointerAnim, {
          toValue: -10,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pointerAnim, {
          toValue: 0,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // glowing border
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [overspent]);

  const glowShadow = {
    borderColor: "#E95F4F",
    borderWidth: 4,
    borderRadius: 16,
    shadowColor: "#E95F4F",
    shadowOpacity: glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 0.9],
    }),
    borderWidth: glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [2, 6],
    }),
    shadowOffset: { width: 0, height: 0 },
    elevation: glowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [8, 14],
    }),
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.topContainer,
            overspent && { backgroundColor: "#E95F4F" }, // 🔴 top container bg when overspent
          ]}
        >
          <View style={styles.topInnerContainer}>
            <ImageBackground
              source={require("../../../assets/images/visual/Pet_BG.png")}
              style={styles.bgImage}
            />

            {/* Nav Bar */}
            <View style={styles.topNavContainer}>
              <TouchableOpacity style={styles.topNavHolder}>
                <Ionicons name={"person"} size={20} color={"#fff"} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.topNavHolder}>
                <Ionicons name={"notifications"} size={20} color={"#fff"} />
              </TouchableOpacity>
            </View>

            {/* Status Container */}
            <View style={styles.statusContainer}>
              <View style={styles.statusContainerInner}>
                {/* Top Bar */}
                <View style={styles.topBar}>
                  <View style={styles.topNameBar}>
                    <Text style={styles.statusText}>Blobby</Text>
                    <Ionicons name="pencil" size={16} color="#fff" />
                  </View>

                  <View style={styles.coinWrapper}>
                    <Image
                      style={styles.coinImgHolder}
                      source={require("../../../assets/images/visual/coin.png")}
                    />
                    <Text style={styles.coinCount}>08</Text>
                  </View>
                </View>

                {/* Bottom Bar */}
                <View style={styles.bottomBar}>
                  <View style={styles.bottomTopWrapper}>
                    <View style={styles.experienceTextWrapper}>
                      <Text style={styles.experienceText}>Experience:</Text>
                      <Text style={styles.experienceText}>28/30</Text>
                    </View>
                    <View style={styles.experienceProgressBg}>
                      <View style={styles.experienceProgress}></View>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Pet Sprite */}
            <View style={styles.petHolder}>
              {overspent ? (
                <LottieView
                  source={require("../../../assets/lottie/sick_bear.json")}
                  autoPlay
                  loop={true}
                  style={styles.sickBear}
                />
              ) : (
                <LottieView
                  source={require("../../../assets/lottie/def_bear.json")}
                  autoPlay
                  loop={true}
                  style={styles.healthyBear}
                />
              )}
            </View>
          </View>
        </View>

        {/* Sick Indicator (only if overspent) */}
        {overspent && (
          <View style={styles.sickIndicator}>
            {/* Animated pointer + text */}
            <Animated.View
              style={[
                styles.pointerWrapper,
                { transform: [{ translateY: pointerAnim }] },
              ]}
            >
              <Text style={styles.indicatorText}>Heal Blobby now!</Text>
              <Image
                source={require("../../../assets/images/visual/pointer.png")}
                style={styles.pointerImage}
              />
            </Animated.View>

            {/* Glowing pill frame */}
            <Animated.View style={[styles.pillFrame, glowShadow]}>
              <TouchableOpacity style={styles.pillButton}
              onPress={() => setShowRecoveryModal(true)}
              >
                <Image
                  style={styles.pillImage}
                  source={require("../../../assets/images/visual/pill.png")}
                />
              </TouchableOpacity>
            </Animated.View>
          </View>
        )}

        <View style={styles.missionContainer}>
          <Image
            style={styles.missionPlaceholder}
            source={require("../../../assets/images/visual/Mission_Placeholder.png")}
          />
        </View>
      </ScrollView>

      <Modal
        visible={showRecoveryModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRecoveryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.recoveryModal}>
            {/* Header */}
              <Image
                style={styles.recoveryLabel}
                source={require("../../../assets/containers/sickPillAssets.png")}
              />
              
            {/* Close Button */}
            <TouchableOpacity 
              style={styles.closeOverlayBut} 
              onPress={() => setShowRecoveryModal(false)}
            >
              <Image
                style={styles.closeOverlayImg}
                source={require("../../../assets/buttons/CloseOverlayBut.png")}
              />
            </TouchableOpacity>

            {/* Content */}
            <View style={styles.recoveryContent}>
              <Text style={styles.recoveryLabelText}>You Overspent!</Text>
              <Text style={styles.recoveryDesc}>
                Heal Blobby by increasing your finance literacy
              </Text>

              <TouchableOpacity 
                style={styles.startQuizButton}
                onPress={() => {
                  setShowRecoveryModal(false);
                  router.push("/recovery/recoveryQuiz"); // 👈 go to quiz
                }}
              >
                <Text style={styles.startQuizButtonText}>Start Quiz</Text>
              </TouchableOpacity>
              <Image
                style={styles.decoImg}
                source={require("../../../assets/images/visual/SickBear.png")}              
              />
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  /* MAIN CONTAINERS */
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#231C1C",
    paddingHorizontal: 12,
  },
  scrollContainer: {
    flex: 1,
    width: "100%",
    paddingBottom: 40,
  },
  topContainer: {
    width: "100%",
    height: 500,
    backgroundColor: "#2E282A", // outer border
    paddingHorizontal: 4,
    paddingBottom: 4,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 0,
  },
  topInnerContainer: {
    flex: 1,
    flexDirection: "column",
    gap: 10,
    backgroundColor: "#2A2222", // inner fill
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingHorizontal: 12,
    paddingBottom: 12,
    overflow: "hidden",
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: "cover",
    borderRadius: 20,
  },

  /* NAV */
  topNavContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "20%",
    marginTop: 40,
    gap: 10,
  },
  topNavHolder: {
    padding: 10,
    alignItems: "center",
    borderRadius: 50,
    backgroundColor: "#473e3e",
  },

  /* STATUS CONTAINER */
  statusContainer: {
    width: "55%",
    alignSelf: "flex-start",
    marginTop: 16,
    backgroundColor: "#2E282A", // border layer
    padding: 4,
    borderRadius: 16,
  },
  statusContainerInner: {
    backgroundColor: "#2A2222", // inner fill
    borderRadius: 12,
    padding: 8,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  topNameBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  coinWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  coinImgHolder: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  coinCount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFC914", // yellow
  },
  bottomBar: {
    flexDirection: "column",
    gap: 6,
  },
  bottomTopWrapper: {
    flexDirection: "column",
    gap: 4,
  },
  experienceTextWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  experienceText: {
    fontFamily: "BricolageGrotesqueRegular",
    fontSize: 12,
    color: "#fff",
  },
  experienceProgressBg: {
    height: 14,
    borderRadius: 999,
    backgroundColor: "#473e3e",
    overflow: "hidden",
  },
  experienceProgress: {
    width: "90%", // fake progress
    height: "100%",
    backgroundColor: "#17BEBB",
    borderRadius: 999,
  },

  /* PET HOLDER */
  petHolder: {
    marginTop: 70,
    alignItems: "center",
    justifyContent: "center",
  },
  sickBear: {
    width: 150,
    height: 180,
    resizeMode: "contain",
  },
  healthyBear: {
    width: 240,
    height: 190,
    resizeMode: "contain",
  },

  /* TEXT */
  statusText: {
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 16,
    color: "#fff",
  },

  /* SICK INDICATOR */
  sickIndicator: {
    position:"absolute",
    marginTop: 220,
    alignSelf:"center",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  pointerWrapper: {
    alignItems: "center",
  },
  indicatorText: {
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 14,
    color: "#FBEFC6",
  },
  pointerImage: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  pillFrame: {
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2A2222",
    
  },
  pillButton: {
    width: 40,
    height: 40,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2A2222",
    zIndex:999,
  },
  pillImage: {
    width: "80%",
    height: "80%",
    resizeMode: "contain",
  },

  /* MISSIONS */
  missionContainer: {
    marginTop: 12,
    width: "100%",
    paddingHorizontal: 0,
    marginBottom: 60,
    borderRadius: 16,
  },
  missionPlaceholder: {
    width: "100%",
    height: undefined,
    aspectRatio: 1,
    borderRadius: 12,
    resizeMode: "contain",
  },
modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.5)",
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 20,
},

recoveryModal: {
  width: "100%",
  maxWidth: 360,
  backgroundColor: "#2A2222",
  borderRadius: 20,
  paddingTop: 50,        // leave space for pill label
  paddingHorizontal: 20,
  paddingBottom: 24,
  borderWidth: 4,
  borderColor: "#DC6052",
  alignItems: "center",
  // overflow: "hidden",
},

recoveryLabel: {
  position: "absolute",
  top: -70,
  height: 120,
  resizeMode: "contain",
  alignSelf: "center",
},

recoveryLabelText: {
  fontFamily: "BricolageGrotesqueBold",
  fontSize: 32,
  color: "#DC6052",
  textAlign: "center",
},

recoveryContent: {
  width: "100%",
  marginTop: 12,
  gap: 14,
  alignItems: "center",
  justifyContent: "center",
},

recoveryDesc: {
  textAlign: "center",
  color: "#FBEFC6",
  fontFamily: "BricolageGrotesqueSemiBold",
  fontSize: 14,
  lineHeight: 20,
  paddingHorizontal: 10,
},

startQuizButton: {
  width: "100%",
  marginTop: 16,
  backgroundColor: "#17BEBB",
  paddingVertical: 12,
  borderRadius: 14,
  alignItems: "center",
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 4,
},

startQuizButtonText: {
  fontFamily: "BricolageGrotesqueSemiBold",
  fontSize: 16,
  color: "#fff",
},

closeOverlayBut: {
  position: "absolute",
  top: -20,
  right: -10,
  width: 36,
  height: 36,
},

closeOverlayImg: {
  width: "110%",
  height: "110%",
  resizeMode: "contain",
},

decoImg: {
  marginTop: 10,
  width: 140,
  height: 140,
  resizeMode: "contain",
},

});
