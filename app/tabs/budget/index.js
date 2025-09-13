import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PillToggle from '../../../component/PillToggle';

export default function Budget() {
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

      <View style ={styles.budgetContainer}>
        <View style={styles.toggleBar}>
          <PillToggle options={['Budget', 'Bills']} />
        </View>

        <ScrollView style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        >
          
          <View style ={styles.spendLimitContainer}>
            <View style = {styles.spendLimitTopContainer}>
              <Text style={styles.H2}>Spending Limit</Text>
              <Image
                source={require('../../../assets/containers/Budget_FilterButton.png')}
                style={styles.filterButton}
              />
            </View>
            
            <Image
              source={require('../../../assets/containers/Budget_SpendingLimit.png')}
              style={styles.spendingLimitChart}
            />
            <View style={styles.spendingToggle}>
              <PillToggle options={['Personal', 'Joint','Partner']} />
            </View>
          </View>

          <View style={styles.addBudgetContainer}>
            <TouchableOpacity style ={styles.addBudgetWrapper}>
              <Image
              source={require('../../../assets/containers/Budget_AddNewButton.png')}
              style={styles.addBudgetButton}
              />
            </TouchableOpacity>
          </View>

{/* will use real code soon... */}
          <View style ={styles.budgetListContainer}>
            <Image
              source={require('../../../assets/containers/Budget_ListPlaceholder.png')}
              style={styles.BudgetList}
            />
          </View>

        </ScrollView>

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
  budgetContainer:{
    flex: 1,
    width: "100%",
  },
  toggleBar:{
    width: "100%",
    marginBottom: 12,
  },
  scrollContainer:{
    flex: 1,
    width: "100%",
    paddingBottom: 40,
  },
  spendLimitContainer:{
    width: "100%",
    height: 320,
    borderRadius: 20,
    backgroundColor: "#17BEBB",
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  spendLimitTopContainer:{
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 40,
    marginBottom: 12,
  },
  H2:{
    fontSize: 20,
    fontWeight: "600",
    color: "#FBEFC6",
  },
  filterButton:{
    width: 100,
    resizeMode: 'contain',
  },
  spendingLimitChart:{
    width: "80%",
    height: 180,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  spendingToggle:{
    width: "80%",
  },
  addBudgetContainer:{
    width: "100%",
    height: 42,
    alignItems: "center",
    marginBottom: 12,
  },
  addBudgetWrapper:{
    width: "100%",
    height: 42,
  },
  addBudgetButton:{
    width: "100%",
    height: 42,
    resizeMode: 'contain',
  },
  budgetListContainer:{
    width: "100%",     
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 100,
  },
  BudgetList:{
    width: "100%",       
    height: 292,
    resizeMode: 'contain',
  },
});