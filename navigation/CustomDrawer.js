import React, { useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
  Dimensions, Platform, Modal
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.72;

export default function CustomDrawer({ isOpen, onClose, onNavigate, children }) {
  const { COLORS } = useApp();
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (isOpen) {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 280, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0.45, duration: 280, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: -DRAWER_WIDTH, duration: 250, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    }
  }, [isOpen]);

  const DrawerItem = ({ icon, label, screen }) => (
    <TouchableOpacity
      style={[styles.item, { borderBottomColor: COLORS.border }]}
      onPress={() => {
        onNavigate(screen);
        onClose();
      }}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={22} color={COLORS.primary} />
      <Text style={[styles.itemText, { color: COLORS.text }]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Your main screen content */}
      {children}

      {/* Modal renders in a separate native layer — no z-index issues */}
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="none"
        onRequestClose={onClose}   // handles Android back button too
        statusBarTranslucent={true}
      >
        <View style={styles.modalRoot}>

          {/* Dim backdrop — tap outside drawer to close */}
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={onClose}
          >
            <Animated.View style={[styles.backdropFill, { opacity: fadeAnim }]} />
          </TouchableOpacity>

          {/* Drawer panel */}
          <Animated.View
            style={[
              styles.drawer,
              {
                transform: [{ translateX: slideAnim }],
                backgroundColor: COLORS.card,
              }
            ]}
          >
            {/* Header with X button */}
            <View style={[styles.drawerHeader, { borderBottomColor: COLORS.border }]}>
              <Text style={[styles.drawerTitle, { color: COLORS.text }]}>Menu</Text>

              <TouchableOpacity
                onPress={onClose}           // directly calls onClose, no wrapper
                style={styles.closeButton}
                activeOpacity={0.5}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={28} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <DrawerItem icon="home-outline" label="Home" screen="Home" />
            <DrawerItem icon="person-outline" label="My Stats" screen="Profile" />
            <DrawerItem icon="settings-outline" label="Settings" screen="Settings" />

            <View style={[styles.divider, { backgroundColor: COLORS.border }]} />
            <Text style={[styles.footer, { color: COLORS.textLight }]}>
              Recipe & Meal Planner v1.0
            </Text>
          </Animated.View>

        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  // Modal fills entire screen
  modalRoot: {
    flex: 1,
  },

  // Backdrop fills full screen behind drawer
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },

  // Drawer slides in from left
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 10,
  },

  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  drawerTitle: { fontSize: 20, fontWeight: 'bold' },

  closeButton: {
    padding: 10,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 15,
    borderBottomWidth: 1,
  },
  itemText: { fontSize: 16, fontWeight: '500' },
  divider: { height: 1, marginHorizontal: 20, marginVertical: 15 },
  footer: { fontSize: 12, textAlign: 'center', marginTop: 10 },
});