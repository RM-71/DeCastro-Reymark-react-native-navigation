import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    height: 38,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  headerPillText: {
    fontSize: 13,
    fontWeight: '800',
  },
  headerIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    padding: 16,
    paddingTop: 12,
  },

  footer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    borderRadius: 26,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '800',
  },
  totalValue: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0.2,
  },

  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  emptyCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 26,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
  },
  emptyImage: {
    width: 72,
    height: 72,
    marginBottom: 8,
  },
  emptyTitle: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: '900',
  },
  emptySub: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    textAlign: 'center',
  },
});
