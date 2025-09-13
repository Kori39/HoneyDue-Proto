import { useRef, useState } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PillToggle({ options = [], onChange }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const handlePress = (index) => {
    setSelectedIndex(index);

    Animated.spring(translateX, {
      toValue: index * (containerWidth / options.length),
      useNativeDriver: true,
    }).start();

    if (onChange) onChange(index, options[index]);
  };

  return (
    <View
      style={styles.toggleContainer} // allow custom width
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      {/* Sliding background pill */}
      <Animated.View
        style={[
          styles.toggleButton,
          {
            width: (containerWidth*0.92) / options.length,
            transform: [{ translateX }],
          },
        ]}
      />

      {/* Options */}
      <View style={styles.toggleButtonsContainer}>
        {options.map((label, index) => (
          <TouchableOpacity
            key={label}
            style={styles.toggleTextContainer}
            onPress={() => handlePress(index)}
          >
            <Text
              style={[
                styles.toggleText,
                selectedIndex === index && styles.activeText,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toggleContainer: {
    backgroundColor: "#2f2f2f",
    borderRadius: 30,
    paddingVertical: 4,
    overflow: "hidden",
    justifyContent: "center",
  },
  toggleButton: {
    position: "absolute",
    height: "100%",
    backgroundColor: "#DC6052",
    borderRadius: 30,
    left: 4,
  },
  toggleButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  toggleTextContainer: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
  },
  toggleText: {
    fontFamily:"BricolageGrotesqueSemiBold",
    color: "#FBEFC6",
    fontSize: 11,
    fontWeight: "600",
  },
  activeText: {
    color: "#FBEFC6",
    fontWeight: "600",
  },
});
