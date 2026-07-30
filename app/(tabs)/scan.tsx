import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Image, Linking, Pressable, StyleSheet, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { useMealDraftStore } from '@/store/mealDraftStore';
import { mealAnalysisService } from '@/services/mealAnalysisService';
import type { MealType } from '@/types/domain';

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

const STAGE_KEYS = [
  'scan.analyzingUpload',
  'scan.analyzingIdentify',
  'scan.analyzingPortions',
  'scan.analyzingPrep',
  'scan.analyzingNutrition',
  'scan.analyzingInsight',
];

export default function ScanScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [captured, setCaptured] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [error, setError] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const scanAnim = useRef(new Animated.Value(0)).current;

  const setCapture = useMealDraftStore((s) => s.setCapture);
  const setStatus = useMealDraftStore((s) => s.setStatus);
  const setResult = useMealDraftStore((s) => s.setResult);

  useFocusEffect(
    useCallback(() => {
      setCaptured([]);
      setAnalyzing(false);
      setError(false);
      return undefined;
    }, []),
  );

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scanAnim]);

  async function takePhoto() {
    if (!cameraRef.current) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
    if (photo?.uri) setCaptured((prev) => [...prev, photo.uri]);
  }

  async function pickFromGallery() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.6,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets?.length) {
      setCaptured((prev) => [...prev, ...result.assets.map((a) => a.uri)]);
    }
  }

  async function runAnalysis() {
    if (captured.length === 0) return;
    setAnalyzing(true);
    setError(false);
    setCapture(captured, mealType);
    setStatus('analyzing');

    const stageTimer = setInterval(() => {
      setStageIndex((i) => Math.min(i + 1, STAGE_KEYS.length - 1));
    }, 550);

    try {
      const result = await mealAnalysisService.analyzeMeal({ imageUris: captured, mealType });
      clearInterval(stageTimer);
      setResult(result);
      setAnalyzing(false);
      setStageIndex(0);
      router.push('/meal/result');
    } catch {
      clearInterval(stageTimer);
      setAnalyzing(false);
      setStageIndex(0);
      setError(true);
    }
  }

  if (!permission) return <View style={{ flex: 1, backgroundColor: theme.colors.background }} />;

  if (!permission.granted) {
    return (
      <View style={[styles.centerScreen, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}>
        <View style={{ paddingHorizontal: 24, alignItems: 'center' }}>
          <View style={[styles.permissionIcon, { backgroundColor: `${theme.colors.brand}22` }]}>
            <Ionicons name="camera" size={36} color={theme.colors.brand} />
          </View>
          <AppText variant="titleMd" align="center" style={{ marginTop: 20, marginBottom: 8 }}>
            {permission.canAskAgain ? t('scan.cameraPermissionTitle') : t('scan.cameraDeniedTitle')}
          </AppText>
          <AppText variant="bodySm" color={theme.colors.onSurfaceVariant} align="center" style={{ marginBottom: 24 }}>
            {permission.canAskAgain ? t('scan.cameraPermissionBody') : t('scan.cameraDeniedBody')}
          </AppText>
          {permission.canAskAgain ? (
            <Button label={t('scan.allowCamera')} onPress={requestPermission} />
          ) : (
            <Button label={t('common.openSettings')} onPress={() => Linking.openSettings()} />
          )}
          <View style={{ height: 12 }} />
          <Button label={t('scan.manualEntry')} variant="ghost" onPress={() => router.push('/meal/manual')} />
        </View>
      </View>
    );
  }

  if (analyzing) {
    return (
      <View style={[styles.centerScreen, { backgroundColor: theme.colors.background }]}>
        {captured[0] ? (
          <Image source={{ uri: captured[0] }} style={StyleSheet.absoluteFill} blurRadius={20} />
        ) : null}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.overlayScrim }]} />
        <View style={{ alignItems: 'center', paddingHorizontal: 32 }}>
          <Ionicons name="sparkles" size={40} color={theme.colors.brand} />
          <AppText variant="titleMd" color="#fff" align="center" style={{ marginTop: 20 }}>
            {t(STAGE_KEYS[stageIndex])}
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" flash={flash} />

      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]} pointerEvents="box-none">
        <IconButton icon="close" accessibilityLabel="Close" background="rgba(5,20,36,0.5)" color="#fff" onPress={() => router.replace('/(tabs)/today')} />
        <Row gap={8}>
          <IconButton
            icon={flash === 'on' ? 'flash' : 'flash-off'}
            accessibilityLabel="Toggle flash"
            background="rgba(5,20,36,0.5)"
            color={flash === 'on' ? theme.colors.brand : '#fff'}
            onPress={() => setFlash((f) => (f === 'on' ? 'off' : 'on'))}
          />
        </Row>
      </View>

      <View style={styles.guideWrap} pointerEvents="none">
        <View style={styles.guideBox}>
          <Animated.View
            style={[
              styles.scanLine,
              {
                backgroundColor: theme.colors.brand,
                transform: [
                  {
                    translateY: scanAnim.interpolate({ inputRange: [0, 1], outputRange: [-60, 60] }),
                  },
                ],
              },
            ]}
          />
        </View>
        <View style={styles.hintPill}>
          <Ionicons name="eye" size={14} color={theme.colors.brand} />
          <AppText variant="labelCaps" color="#fff" style={{ marginLeft: 6 }}>
            {t('scan.keepPlateVisible').toUpperCase()}
          </AppText>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Row justify="center" gap={24} style={{ marginBottom: 16 }}>
          {MEAL_TYPES.map((mt) => (
            <Pressable key={mt} onPress={() => setMealType(mt)}>
              <AppText
                variant="labelCaps"
                color={mealType === mt ? theme.colors.brand : 'rgba(255,255,255,0.6)'}
                style={mealType === mt ? { borderBottomWidth: 2, borderBottomColor: theme.colors.brand, paddingBottom: 4 } : undefined}
              >
                {t(`scan.${mt}`)}
              </AppText>
            </Pressable>
          ))}
        </Row>

        {captured.length > 0 ? (
          <Row gap={8} style={{ marginBottom: 16, paddingHorizontal: 20 }}>
            {captured.map((uri) => (
              <Image key={uri} source={{ uri }} style={{ width: 48, height: 48, borderRadius: 10 }} />
            ))}
          </Row>
        ) : null}

        <Row justify="space-between" align="center" style={{ paddingHorizontal: 32 }}>
          <Pressable onPress={pickFromGallery} style={{ alignItems: 'center', gap: 4 }}>
            <View style={styles.galleryThumb}>
              <Ionicons name="images" size={20} color="#fff" />
            </View>
            <AppText variant="caption" color="rgba(255,255,255,0.7)">
              {t('scan.gallery')}
            </AppText>
          </Pressable>

          <Pressable onPress={takePhoto} style={styles.shutterOuter}>
            <View style={styles.shutterInner} />
          </Pressable>

          <Pressable onPress={() => router.push('/meal/manual')} style={{ alignItems: 'center', gap: 4 }}>
            <View style={styles.galleryThumb}>
              <Ionicons name="barcode" size={20} color="#fff" />
            </View>
            <AppText variant="caption" color="rgba(255,255,255,0.7)">
              {t('scan.scanCode')}
            </AppText>
          </Pressable>
        </Row>

        {captured.length > 0 ? (
          <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
            <Button label={`Analyze ${captured.length} photo${captured.length > 1 ? 's' : ''}`} onPress={runAnalysis} icon="sparkles" />
          </View>
        ) : (
          <Pressable onPress={() => router.push('/meal/manual')} style={{ marginTop: 16, alignSelf: 'center' }}>
            <Row gap={8}>
              <Ionicons name="create-outline" size={16} color="rgba(255,255,255,0.7)" />
              <AppText variant="monoData" color="rgba(255,255,255,0.7)">
                {t('scan.manualEntry')}
              </AppText>
            </Row>
          </Pressable>
        )}

        {error ? (
          <AppText variant="bodySm" color={theme.colors.destructive} align="center" style={{ marginTop: 12 }}>
            {t('scan.analysisFailedTitle')}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerScreen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  permissionIcon: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center' },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  guideWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  guideBox: {
    width: 280,
    height: 280,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
  },
  scanLine: { position: 'absolute', left: 0, right: 0, height: 2, top: '50%' },
  hintPill: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(5,20,36,0.6)',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5,20,36,0.85)',
    paddingTop: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  galleryThumb: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: { width: '86%', height: '86%', borderRadius: 999, backgroundColor: '#fff' },
});
