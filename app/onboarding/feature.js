import { useRouter } from "expo-router";
import { useRef } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, { Pagination } from "react-native-reanimated-carousel";
import { featureIntro } from "../../lib/generalLibrary";

const { width } = Dimensions.get("window");

export default function Onboarding() {
  const ref = useRef(null);
  const progress = useSharedValue(0);
  const router = useRouter();

  const featureList = Object.values(featureIntro);

  const onPressPagination = (index) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  return (
    <View style={styles.container}>
      {/* Feature Carousel */}
      <View style={styles.featureContainer}>
        <Carousel
          ref={ref}
          width={width}
          height={undefined}
          data={featureList}
          onProgressChange={progress}
          renderItem={({ item }) => (
            <View style={styles.slide}>
              <Image
                source={item.image}
                style={styles.featureImage}
                resizeMode="contain"
              />
              <Text style={styles.featureDesc}>{item.desc}</Text>
            </View>
          )}
        />

        <Pagination.Basic
          progress={progress}
          data={featureList}
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
          containerStyle={styles.pagination}
          onPress={onPressPagination}
        />
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={() => router.push("/onboarding/login")}>
          <Image
            style={styles.button}
            source={require("../../assets/buttons/Login.png")}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/onboarding/login")}>
          <Image
            style={styles.button}
            source={require("../../assets/buttons/SignUp.png")}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C1717",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
  },
  featureContainer: {
    marginTop:20,
    height:"80%",
    alignItems: "center",
    justifyContent: "center",
  },
  slide: {
    flex: 1,
    width:"100%",
    height:"100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  featureImage: {
    height:"70%",
    aspectRatio:0.8,
    resizeMode:"contain",
    marginBottom: 20,
  },
  featureDesc: {
    fontFamily: "BricolageGrotesqueLight",
    fontSize: 16,
    fontWeight:200,
    textAlign: "left",
    color: "#ffffff",
  },
  pagination: {
    position: "absolute",
    top: 0,       
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,   // small spacing if needed
    gap:4,
  },
  dot: {
    width: 20,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#262020", // inactive
  },
  activeDot: {
    width: 20,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#E95F4F", // active
  },
  buttonContainer: {
    position:"absolute",
    width:'100%',
    height:'15%',
    bottom:20,
    alignItem:"center",
    justifyContent:"center",
  },
  button: {
    // width: "100%",
    height: 40,
    aspectRatio:8,
    resizeMode: "contain",
    marginBottom:8,
    alignSelf:"center",
  },
});
