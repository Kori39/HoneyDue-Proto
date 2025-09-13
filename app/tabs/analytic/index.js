import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import PillToggle from "../../../component/PillToggle";
import { analyticChart } from "../../../lib/generalLibrary";


export default function Analytic() {

    const charts = Object.values(analyticChart);
  return (
    <View
      style={styles.container}>
        <View style={styles.topContainer}>
        <View style={styles.topInnerContainer}>
        <View style={styles.topNavContainer}>
          <TouchableOpacity style ={styles.topNavHolder}>
            <Ionicons
                name={'person'}
                size={20}
                color={'#fff'}
            />
          </TouchableOpacity>
          <TouchableOpacity style ={styles.topNavHolder}>
            <Ionicons
                name={'notifications'}
                size={20}
                color={'#fff'}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.bearWrapper}>
            <Image
                source={require("../../../assets/lottie/helo_bear.png")}
              style={styles.bearContainer}
            />
          </View>
        </View>
      </View>

      <View style={styles.midContainer}>
        <View style={styles.midInnerContainer}>
          <PillToggle
            options={["Category", "Account"]}
            onChange={(index, value) =>
              console.log("Selected:", index, value)
            }
          />
          <Image
            style={styles.chart}
            source={require("../../../assets/images/visual/Analytic_ChartA.png")}
          />
        </View>
      </View>

      <View style={styles.quickGlanceContainer}>
        <Image
            style={styles.quickGlancePlaceholder}
            source={require("../../../assets/containers/quickGlacePlaceholder.png")}
        />
      </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#231C1C",
    paddingHorizontal: 12,
    gap: 0,
  },
  topContainer: {
    width: "100%",
    height: 120,
    backgroundColor: "#2E282A", // border color
    paddingHorizontal: 4, // thickness of the "border"
    paddingBottom: 4,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,

  }, 
  topInnerContainer: {
    flex: 1,
    flexDirection: "column",
    gap:10,
    backgroundColor: "#2A2222", // inner fill
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 20, // outer radius - padding
    borderBottomRightRadius: 20,
    paddingHorizontal: 12,
  },
  topNavContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "20%",
    marginTop: 40,
    gap: 10,
  },
  topNavHolder: {
    display: "flex",
    padding: 10,
    alignItems: "center",
    borderRadius: 50,
    backgroundColor:"#473e3eff",
  },
  bearWrapper: {
    position:"absolute",
    overflow: "hidden",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 120,
    height: 120,
  },
  bearContainer: {
    position:"absolute",
    left: 5,
    top: 10,
    width: "130%",
    height: "130%",
    resizeMode: "contain",
    transform: [{ rotate: "-35deg" }],
  },
  midContainer: {
    width: "100%",
    height: 300,
    backgroundColor: "#2E282A", // border color
    paddingHorizontal: 4, // thickness of the "border"
    paddingVertical: 4,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,

  }, 
   midInnerContainer: {
    flex: 1,
    flexDirection: "column",
    gap:10,
    backgroundColor: "#2A2222", // inner fill
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20, // outer radius - padding
    borderBottomRightRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  chart: {
    position:"relative",
    height: "100%",
    aspectRatio:1,
    resizeMode:"contain",
    alignSelf:"center",
    marginTop: -24,
  },
    quickGlanceContainer:{
      position:"relative",
      width: "100%",     
      alignItems: "center",
      justifyContent: "flex-start",
      marginBottom: 100,
      // backgroundColor:"pink",
  },
  quickGlancePlaceholder:{
    width: "100%",
    height: 260,       
    resizeMode: 'contain',
  },
});