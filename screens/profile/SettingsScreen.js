import React from 'react';
import {
  View, Text, TouchableOpacity, Switch,
  StyleSheet, Alert
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LIGHT_COLORS } from '../../constants/colors';

export default function SettingsScreen() {
  const { logout, user } = useAuth();
  const { COLORS, isDarkMode, toggleDarkMode } = useApp();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: logout }
    ]);
  };

  const clearAll = async () => {
    Alert.alert('Clear All Data', 'This cannot be undone!', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear', style: 'destructive',
        onPress: async () => {
          await AsyncStorage.multiRemove(['savedRecipes', 'mealPlans', 'shoppingList']);
          Alert.alert('Done', 'Please restart the app to see changes.');
        }
      }
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.header, { color: COLORS.text }]}>⚙️ Settings</Text>

      {user && (
        <View style={[styles.userCard, { backgroundColor: COLORS.card }]}>
          <Text style={[styles.userLabel, { color: COLORS.textLight }]}>Signed in as</Text>
          <Text style={[styles.userEmail, { color: COLORS.text }]}>{user.email}</Text>
        </View>
      )}

      <View style={[styles.row, { backgroundColor: COLORS.card }]}>
        <Text style={[styles.rowText, { color: COLORS.text }]}>
          {isDarkMode ? '🌙' : '☀️'} Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={toggleDarkMode}
          trackColor={{ false: LIGHT_COLORS.border, true: LIGHT_COLORS.primary }}
          thumbColor={isDarkMode ? LIGHT_COLORS.primary : '#f4f3f4'}
        />
      </View>


      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.secondary }]} onPress={handleLogout}>
        <Text style={styles.btnText}>🚪 Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.danger, marginTop: 20 }]} onPress={clearAll}>
        <Text style={styles.btnText}>🗑 Clear All Local Data</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  userCard: { padding: 16, borderRadius: 12, marginBottom: 20 },
  userLabel: { fontSize: 12, marginBottom: 4 },
  userEmail: { fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 20 },
  rowText: { fontSize: 16, fontWeight: '600' },
  info: { fontSize: 14, marginBottom: 10, lineHeight: 20 },
  btn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 15 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});