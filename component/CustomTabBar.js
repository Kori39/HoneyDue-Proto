import { Ionicons } from '@expo/vector-icons';
import { useRouter, useSegments } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const tabss = [
  { name: 'home', label: 'Home', icon: 'home' },
  { name: 'budget', label: 'Budget', icon: 'wallet' },
  { name: 'analytic', label: 'Analytic', icon: 'bar-chart' },
  { name: 'pet', label: 'Pet', icon: 'paw' },
];

export default function CustomTabBar() {
  const router = useRouter();
  const segments = useSegments();

  // Since folder is "tabs", real route name is the 2nd segment
  const currentRoute =
    segments[0] === 'tabs' ? segments[1] || 'home' : segments[0] || 'home';

  return (
    <View style={styles.container}>
      {tabss.map((tab) => {
        const isActive = currentRoute === tab.name;

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => router.push(`/tabs/${tab.name}`)}
          >
            <View style={[styles.iconWrapper, isActive && styles.activeIcon]}>
              <Ionicons
                name={tab.icon}
                size={20}
                color={isActive ? '#fff' : '#555'}
              />
              {isActive && <Text style={styles.label}>{tab.label}</Text>}
            </View>
            {/* <Text style={[styles.label, isActive && { color: '#fff' }]}>
              {tab.label}
            </Text> */}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: '#3E3939',
    position: 'absolute',
    bottom: 20,
    left: 8,
    right: 8,
    borderRadius: 32,
  },
  tab: {
    alignItems: 'center',
  },
  iconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'transparent',
    borderRadius: 16,
    padding: 12,
  },
  activeIcon: {
    backgroundColor: '#DC6052', // active circle colour
    borderRadius: 40,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    marginTop: 4,
  },
});
