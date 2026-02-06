import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 16,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  sub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
  },
  price: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '900',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0,
  },
  stepBtn: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  qtyPill: {
    minWidth: 40,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 10,
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '900',
  },
});
