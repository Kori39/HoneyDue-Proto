import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";
import { useDelay } from "../../hook/useDelay";


export default function SplashScreen() {
  const wait = useDelay();
  const router = useRouter();

    useEffect(() => {
    const run = async () => {
      console.log("⏳ Waiting...");
      await wait(3000); // wait 3 seconds
      console.log("Go to home");
      router.push("/onboarding/feature"); // navigate after delay
    };

    run();
  }, [wait, router]);

  return (
    <View
      style={Styles.container}
    >
      <View style={Styles.logoContainer}>
        <Image
          source={require("../../assets/icons/Intro_logo.png")}
          style={Styles.logo}
        />
      </View>
      <View style={Styles.bearContainer}>
        <Image style={Styles.bear} 
          source={require("../../assets/icons/Intro_bear.png")} 
        />
      </View>
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1C1717",
  }, 
  logoContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
    marginBottom: 200,
  },
  logo: {
    position: "relative",
    resizeMode: "contain",
    width: "100%",
    height: 200,
  },
 
  bearContainer: {
    alignItems: "center",
    width: "70%",
    top: 350,           
    position: "relative", 
  },
  bear: {
    position: "relative",
    width: "100%",
    resizeMode: "contain",
  },
});