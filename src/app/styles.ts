import { StyleSheet, useWindowDimensions } from 'react-native'

const BASE_W = 375
const BASE_H = 812
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

export function useRWD() {
  const { width, height } = useWindowDimensions()
  const isLandscape = width > height
  const scale = (size: number) => (width / BASE_W) * size
  const vscale = (size: number) => (height / BASE_H) * size
  const mscale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor

  const fw = clamp(width, 320, 1024)
  const fh = clamp(height, 480, 1366)

  return { width: fw, height: fh, isLandscape, scale, vscale, mscale }
}

export default useRWD



export const styles = (r: ReturnType<typeof useRWD>) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: '#ebeaffff',
    },
    scroll: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: r.scale(16),
      paddingVertical: r.vscale(16),
    },
    container: {
      width: '100%',
      maxWidth: 720, 
      alignItems: 'center',
    },
    image: {
      width: r.scale(140),
      height: undefined,
      aspectRatio: 1,
      marginBottom: r.vscale(12),
    },
    title: {
      fontWeight: '700',
      fontSize: r.mscale(22),
      textAlign: 'center',
      marginTop: r.vscale(8),
      marginBottom: r.vscale(12),
      color: '#111',
    },
    text: {
      fontSize: r.mscale(16),
      lineHeight: r.mscale(22),
      textAlign: 'left',
      alignSelf: 'stretch',
      color: '#202020ff',
      marginBottom: r.vscale(16),
    },
    textCalltoAction: {
      fontSize: r.mscale(16),
      lineHeight: r.mscale(22),
      textAlign: 'left',
      alignSelf: 'stretch',
      color: '#202020ff',
      marginBottom: r.vscale(12),
    },

    btnWrap: {
      width: '100%',
      alignItems: 'center',
      gap: r.vscale(12), 
    },

    btnPrimary: {
      width: '100%',
      borderRadius: 50,
      backgroundColor: '#0B9768',
      paddingVertical: r.vscale(14),
      paddingHorizontal: r.scale(16),
      alignItems: 'center',
      justifyContent: 'center',
    },
    btnPrimaryText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: r.mscale(18),
    },

    btnGhost: {
      width: '100%',
      borderRadius: 50,
      paddingVertical: r.vscale(12),
      paddingHorizontal: r.scale(16),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    btnGhostText: {
      fontSize: r.mscale(18),
      color: '#121212ff',
      textDecorationLine: 'underline',
      fontWeight: '600',
    },
  })
