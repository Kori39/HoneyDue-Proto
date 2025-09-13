import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.topLabelWrapper}>
        <Text style={styles.xxlB}>Login</Text>
        <Text style={[styles.sr, { marginTop: -4 }]}>Hello, please login to proceed!</Text>
      </View>

      {/* Form */}
      <View style={styles.loginWrapper}>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.inputContainer}
            placeholder="placeholder@email.com"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.inputContainer}
            placeholder="Enter your password"
            placeholderTextColor="#aaa"
            secureTextEntry
          />
        </View>

        <TouchableOpacity onPress={() => router.push("/tabs/home")}>
          <Image
            style={styles.button}
            source={require("../../assets/buttons/Login.png")}
          />
        </TouchableOpacity>

      </View>

      {/* Divider */}
      <Text style={styles.m}>OR</Text>

      {/* Social Login */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={() => router.push("/tabs/home")}>
          <Image
            style={styles.button}
            source={require("../../assets/buttons/GoogleLogin.png")}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomAnimContainer}>
        <Image
        style={styles.bottomDecoImage}
        source={require("../../assets/images/visual/SparkleBear.png")}
        />
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: "center",
    backgroundColor: "#231C1C",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  topLabelWrapper:{
    width:"100%",
    marginBottom: 40,
  },
  xxlB:{
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 36,
    textAlign: "left",
    color: "#DC6052",
  },
  sr:{
    fontFamily: "BricolageGrotesqueRegular",
    fontSize: 16,
    textAlign: "left",
    color: "#ffffff",
    marginTop: 8,
  },
  loginWrapper:{
    width:"100%",
    marginBottom: 20,
  },
  inputWrapper:{
    marginBottom: 20,
  },
  label:{
    fontFamily: "BricolageGrotesqueMedium",
    fontSize: 14,
    color:"#FBEFC6",
    marginBottom: 6,
  },
  inputContainer:{
    backgroundColor:"#2E2626",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontFamily: "BricolageGrotesqueRegular",
    fontSize: 12,
    color:"#ffffff",
  },
  m:{
    fontFamily: "BricolageGrotesqueMedium",
    fontSize: 16,
    textAlign: "center",
    color:"#ffffff",
    marginVertical: 4,
  },
  buttonContainer:{
    position:"relative",
    width:'100%',
    height:'15%',
    alignItem:"center",
    justifyContent:"center",
  },
  button:{
    height: 40,
    aspectRatio:8,
    resizeMode: "contain",
    marginBottom:8,
    alignSelf:"center",
  },
  bottomAnimContainer:{
    position:"absolute",
    alignSelf:"center",
    bottom:10,
    width:"100%",
    height:"30%",
  },
  bottomDecoImage:{
    position:"relative",
    height:'100%',
    aspectRatio:0.9,
    alignSelf:"center",
    resizeMode:"contain",
  }
});
