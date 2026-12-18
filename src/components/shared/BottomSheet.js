import React from 'react';
import { View, StyleSheet, Pressable, Modal, Animated, PanResponder } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../../utils/theme.js';

const SWIPE_DISMISS_THRESHOLD = 80;
const SWIPE_DISMISS_VELOCITY = 0.5;

export default function BottomSheetModal({ isVisible, onClose, children }) {
  const translateY = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (isVisible) {
      translateY.setValue(0);
    }
  }, [isVisible, translateY]);

  const panResponder = React.useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_event, gesture) => gesture.dy > 12 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
      onPanResponderMove: (_event, gesture) => {
        if (gesture.dy > 0) {
          translateY.setValue(gesture.dy);
        }
      },
      onPanResponderRelease: (_event, gesture) => {
        if (gesture.dy > SWIPE_DISMISS_THRESHOLD || gesture.vy > SWIPE_DISMISS_VELOCITY) {
          onClose();
          translateY.setValue(0);
        } else {
          Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
      },
    }),
  ).current;

  return (
    <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <Animated.View style={[styles.container, { transform: [{ translateY }] }]} {...panResponder.panHandlers}>
          <Pressable style={styles.closeIcon} onPress={onClose}>
            <MaterialCommunityIcons name="close" size={theme.FONT_SIZE_ICON} color="#666666" />
          </Pressable>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    backgroundColor: 'white',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 16,
    paddingVertical: 48,
  },
  closeIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },
});
