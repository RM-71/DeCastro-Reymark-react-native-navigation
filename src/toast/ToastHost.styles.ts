import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 16,
    right: 16,
  },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
  },
  inner: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textWrap: { flex: 1 },
  title: { fontSize: 13.5, fontWeight: '900' },
  message: { marginTop: 2, fontSize: 12.5, fontWeight: '600' },
  action: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  actionText: { fontSize: 12.5, fontWeight: '900' },
});
