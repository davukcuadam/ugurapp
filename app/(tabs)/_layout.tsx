import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Home, RefreshCw, Bug } from 'lucide-react-native';
import { colors, fonts } from '../../src/theme/tokens';

function TabIcon({
  icon: Icon,
  label,
  focused,
}: {
  icon: any;
  label: string;
  focused: boolean;
}) {
  return (
    <View style={styles.tab}>
      <Icon size={22} color={focused ? colors.brend : colors.metn2} strokeWidth={focused ? 2.4 : 2} />
      <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.bar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="yol"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={Home} label="Yol" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="tekrar"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={RefreshCw} label="Təkrar" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={Bug} label="AI" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
    backgroundColor: colors.kart,
    borderTopColor: colors.cixar,
    borderTopWidth: 1,
  },
  tab: { alignItems: 'center', gap: 2 },
  label: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.metn2,
  },
  labelActive: { color: colors.brend },
});
