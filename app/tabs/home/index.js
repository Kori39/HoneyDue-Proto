import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import PillToggle from "../../../component/PillToggle";
import { useBudgetStore } from "../../../store/useBudgetStore";

export default function Home() {
  const [isPopupVisible, setPopupVisible] = useState(false);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [budget, setBudget] = useState(100);
  const [spent, setSpent] = useState(50);
  const [inputAmount, setInputAmount] = useState("");

  const data = [
    { label: "Food & Drinks", value: "1" },
    { label: "Transport", value: "2" },
    { label: "Shopping", value: "3" },
    { label: "Entertainment", value: "4" },
    { label: "Others", value: "5" },
  ];

  const leftForToday = budget - spent;
  const overspent = spent > budget;
  const setOverspent = useBudgetStore((state) => state.setOverspent);
  const progress = Math.min(spent / budget, 1);

  useEffect(() => {
    setOverspent(overspent);
  }, [overspent]);

  const handleSaveSpend = () => {
    const amount = parseFloat(inputAmount);
    if (!isNaN(amount) && amount > 0) {
      setSpent((prev) => prev + amount);
    }
    setInputAmount("");
    setPopupVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------- TOP CONTAINER ---------- */}
        <View
          style={[
            styles.topContainer,
            overspent && { backgroundColor: "#E95F4F" },
          ]}
        >
          <View style={styles.topInnerContainer}>
            {/* Navigation Icons */}
            <View style={styles.topNavContainer}>
              <TouchableOpacity style={styles.topNavHolder}>
                <Ionicons name={"person"} size={20} color={"#fff"} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.topNavHolder}>
                <Ionicons name={"notifications"} size={20} color={"#fff"} />
              </TouchableOpacity>
            </View>

            {/* Greeting */}
            <View style={styles.topTextContainer}>
              {overspent ? (
                <>
                  <Text style={styles.textH1}>Oh no, User!</Text>
                  <Text style={styles.textH3}>You Overspent</Text>
                </>
              ) : (
                <>
                  <Text style={styles.textH1}>Hello, User</Text>
                  <Text style={styles.textH3}>Remember to do these!</Text>
                </>
              )}
            </View>

            {/* Tasks */}
            <View style={styles.topTaskContainer}>
              <View style={styles.taskHolder}>
                <Text style={styles.textTask}>Unlabeled Expenses</Text>
                <Text style={styles.numTask}>2</Text>
                <Ionicons
                  name="arrow-up"
                  size={20}
                  color="#1C1717"
                  style={{ transform: [{ rotate: "45deg" }] }}
                />
              </View>
              <View style={styles.taskHolderB}>
                <Text style={styles.textTask}>Upcoming Bills</Text>
                <Text style={styles.numTask}>2</Text>
                <Ionicons
                  name="arrow-up"
                  size={20}
                  color="#1C1717"
                  style={{ transform: [{ rotate: "45deg" }] }}
                />
              </View>
            </View>
          </View>

          {/* Bear Animation (changes based on overspent) */}
          <View style={styles.bearWrapper}>
            <Image
              source={overspent 
                ? require("../../../assets/lottie/overspentBear.png") 
                : require("../../../assets/lottie/helo_bear.png")}
              style={styles.bearContainer}
            />
          </View>
        </View>

        {/* ---------- DAILY BUDGET ---------- */}
        <View style={styles.dailyBudgetContainer}>
          <TouchableOpacity
            style={styles.newSpendButtonContainer}
            onPress={() => setPopupVisible(true)}
          >
            <View style={styles.newSpendButtonContent}>
              <Ionicons name="add" size={24} color="#FBEFC6" />
              <Text style={styles.textNewSpend}>New Spends</Text>
            </View>
          </TouchableOpacity>

          {/* Background */}
          <Image
            source={
              overspent
                ? require("../../../assets/containers/Home_DBContainerOver.png")
                : require("../../../assets/containers/Home_DBContainer.png")
            }
            style={styles.backgroundShape}
          />

          {/* Budget Content */}
          <View style={styles.DBcontentContainer}>
            <View style={styles.containerTitle}>
              <Ionicons name="cash" size={24} color="#FBEFC6" />
              <Text style={styles.textContainerTitle}>Daily Budget</Text>
            </View>

            <View style={styles.containerProgress}>
              <View style={styles.containerTopText}>
                <Text style={styles.textTopSmall}>
                  {overspent ? "Over for today" : "Left for today"}
                </Text>
                <Text style={styles.textTopBig}>
                  {overspent ? `RM${Math.abs(spent)}` : `RM${leftForToday}`}
                </Text>
              </View>

              <View style={styles.containerProgressBar}>
                <View
                  style={[
                    styles.ProgressShow,
                    {
                      width: `${progress * 100}%`,
                      backgroundColor: overspent ? "#FFC914" : "#FBEFC6",
                    },
                  ]}
                />
              </View>

              <View style={styles.containerBottomText}>
                <Text style={styles.textBottom}>RM{spent} spent</Text>
                <Text style={styles.textBottom}>RM{budget} set budget</Text>
              </View>
            </View>

            <View style={{ marginTop: 16 }}>
              <PillToggle
                options={["Personal", "Joint", "Partner"]}
                onChange={(index, value) =>
                  console.log("Selected:", index, value)
                }
              />
            </View>
          </View>
        </View>

        {/* ---------- RECENT ACTIVITY ---------- */}
        <View style={styles.recentActivityContainer}>
          <Image
            style={styles.recentActivityPlaceholder}
            source={require("../../../assets/containers/Home_RecentActivityPlaceholder.png")}
          />
        </View>
      </ScrollView>

      {/* ---------- POPUP MODAL ---------- */}
      <Modal
        visible={isPopupVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPopupVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.addExpensePopUp}>
            {/* Header */}
            <View style={styles.topLabel}>
              <Text style={styles.popUplabel}>Add New Spend</Text>
            </View>

            <TouchableOpacity style={styles.closeOverlayBut} onPress={() => setPopupVisible(false)}>
                <Image
                  style={styles.closeOverlayImg}
                  source={require("../../../assets/buttons/CloseOverlayBut.png")}
                />
            </TouchableOpacity>

            {/* Content */}
            <View style={styles.contentContainer}>
              {/* Amount */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Amount</Text>
                <TextInput
                  style={styles.inputContainer}
                  placeholder="RMXXXX"
                  placeholderTextColor="#aaa"
                  keyboardType="numeric"
                  value={inputAmount}
                  onChangeText={setInputAmount}
                />
              </View>

              {/* Category */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Category</Text>
                <Dropdown
                  style={[styles.dropdown, isFocus && { borderColor: "#E95F4F" }]}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={data}
                  search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? "Select item" : "..."}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={(item) => {
                    setValue(item.value);
                    setIsFocus(false);
                  }}
                />
              </View>

              {/* Save */}
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveSpend}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#231C1C",
    paddingHorizontal: 12,
  },
  scrollContainer: {
    flex: 1,
    width: "100%",
  },
  topContainer: {
    width: "100%",
    height: 280,
    backgroundColor: "#2E282A",
    paddingHorizontal: 4,
    paddingBottom: 4,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topInnerContainer: {
    flex: 1,
    gap: 10,
    backgroundColor: "#2A2222",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingHorizontal: 12,
    overflow:"hidden",
  },
  topNavContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "20%",
    marginTop: 40,
  },
  topNavHolder: {
    padding: 10,
    alignItems: "center",
    borderRadius: 50,
    backgroundColor: "#473e3e",
  },
  topTextContainer: {
    marginBottom: 0,
  },
  topTaskContainer: {
    width: "80%",
    flexDirection: "column",
    gap: 4,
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
    left: 10,
    top: 5,
    width: "130%",
    height: "130%",
    resizeMode: "contain",
    transform: [{ rotate: "-35deg" }],
  },
  taskHolder: {
    flexDirection: "row",
    gap: 4,
    backgroundColor: "#E95F4F",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  taskHolderB: {
    flexDirection: "row",
    gap: 4,
    backgroundColor: "#A474F0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  dailyBudgetContainer: {
    width: "100%",
    height: 230,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  newSpendButtonContainer: {
    position: "absolute",
    right: 0,
    top: -4,
    height: 40,
    paddingHorizontal: 12,
    backgroundColor: "#DC6052",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    width: "39%",
    zIndex: 999,
  },
  newSpendButtonContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  backgroundShape: {
    width: "100%",
    aspectRatio: 353 / 212,
    position: "absolute",
    borderRadius: 20,
    resizeMode: "contain",
  },
  DBcontentContainer: {
    flexDirection: "column",
    width: "100%",
    height: "100%",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  containerTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
  containerProgress: {
    borderRadius: 20,
    alignItems: "flex-start",
  },
  containerTopText: {
    flexDirection: "column",
  },
  containerProgressBar: {
    width: "100%",
    height: 24,
    backgroundColor: "#382E2E",
    borderRadius: 24,
    marginTop: 4,
    overflow: "hidden",
  },
  ProgressShow: {
    height: "100%",
    borderRadius: 24,
  },
  containerBottomText: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 4,
  },
  recentActivityContainer: {
    position:"relative",
    marginTop: 12,
    width: "100%",
    marginBottom: 60,
    borderRadius: 16,
  },
  recentActivityPlaceholder: {
    width: "100%",
    height: 320,
    borderRadius: 12,
    resizeMode: "contain",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  addExpensePopUp: {
    width: "90%",
    backgroundColor: "#2A2222",
    borderRadius: 16,
    padding: 20,
    borderWidth:4,
    borderColor:"#332E2E",
  },
  topLabel: {
    position:"absolute",
    top:-30,
    width:"70%",
    height: 65,
    alignSelf:"center",
    alignItems: "center",
    justifyContent:"center",
    marginBottom: 16,
    backgroundColor:"#DC6052",
    borderRadius:16,
    borderWidth:4,
    borderColor:"#E4572E",
  },
  closeOverlayBut:{
      position:"absolute",
      width:"20%",
      aspectRatio:1,
      top:-20,
      right:-20,
  },
  closeOverlayImg:{
      width:50,
      height:50,

  },
  popUplabel: {
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 20,
    color: "#FBEFC6",
  },
  contentContainer: {
    gap: 16,
  },
  inputWrapper: {
    gap: 8,
    marginTop:32,
  },
  label: {
    color: "#FBEFC6",
    fontFamily: "BricolageGrotesqueSemiBold",
    fontSize: 14,
  },
  inputContainer: {
    backgroundColor: "#382E2E",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#fff",
  },
  dropdown: {
    backgroundColor: "#382E2E",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  selectedTextStyle: {
    color: "#fff",
  },
  saveButton: {
    width:"60%",
    marginTop: 20,
    backgroundColor: "#DC6052",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    alignSelf:"center",
  },
  saveButtonText: {
    fontFamily: "BricolageGrotesqueSemiBold",
    fontSize: 16,
    color: "#fff",
  },

  /* TEXT */
  textH1: {
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 36,
    color: "#fff",
  },
  textH3: {
    fontFamily: "BricolageGrotesqueBold",
    fontSize: 20,
    color: "#fff",
  },
  textTask: {
    fontFamily: "BricolageGrotesqueRegular",
    color: "#1C1717",
    fontSize: 16,
  },
  numTask: {
    fontFamily: "BricolageGrotesqueRegular",
    color: "#1C1717",
    fontSize: 12,
    textAlign: "center",
    textAlignVertical: "center",
    height: 22,
    width: 22,
    backgroundColor: "#FBEFC6",
    borderRadius: 20,
  },
  textNewSpend: {
    fontFamily: "BricolageGrotesqueSemiBold",
    color: "#FBEFC6",
    fontSize: 14,
  },
  textContainerTitle: {
    color: "#FBEFC6",
    fontSize: 20,
    fontWeight: "bold",
  },
  textTopSmall: {
    fontFamily: "BricolageGrotesqueRegular",
    color: "#1E1E1E",
    fontSize: 14,
  },
  textTopBig: {
    fontFamily: "BricolageGrotesqueBold",
    color: "#FBEFC6",
    fontSize: 36,
  },
  textBottom: {
    fontFamily: "BricolageGrotesqueRegular",
    color: "#1E1E1E",
    fontSize: 14,
  },
});
