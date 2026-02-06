import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },

  // less top space
  content: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
  },

  listHeader: { marginBottom: 10 },

  headerRightWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  headerBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'visible', // badge can sit outside
  },

  hero: {
    height: 250,
    borderRadius: 26,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  heroImage: { borderRadius: 26 },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  heroContent: { padding: 16 },

  heroEyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  heroEyebrow: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  heroNewPill: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  heroNewText: {
    color: '#0B0F10',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  heroTitle: {
    marginTop: 6,
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.2,
    lineHeight: 28,
  },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroDot: { width: 12, height: 12, borderRadius: 6 },
  heroMiniTitle: { fontSize: 14, fontWeight: '900', letterSpacing: 0.2 },
  heroMiniSub: { marginTop: 2, fontSize: 12, fontWeight: '700' },

  heroCta: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  heroCtaText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900', letterSpacing: 0.2 },

  productsHeader: { marginTop: 12 },
  sectionTitle: { fontSize: 20, fontWeight: '900', letterSpacing: 0.2 },
  sectionSub: { marginTop: 4, fontSize: 13, fontWeight: '600', lineHeight: 18 },
});


