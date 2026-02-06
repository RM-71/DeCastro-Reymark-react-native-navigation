import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  btn: {
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  text: {
    color: '#FFFFFF', // ✅ always readable in light mode
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
});
