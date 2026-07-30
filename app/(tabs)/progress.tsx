import React from 'react';
import { Image, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProgressStore, type DateRange } from '@/store/progressStore';
import { useTrainingStore } from '@/store/trainingStore';
import { useNutritionStore } from '@/store/nutritionStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Chip } from '@/components/common/Chip';
import { LineChart } from '@/components/charts/LineChart';

const RANGE_KEYS: { value: DateRange; labelKey: string }[] = [
  { value: '7d', labelKey: 'progress.range7d' },
  { value: '30d', labelKey: 'progress.range30d' },
  { value: '3m', labelKey: 'progress.range3m' },
  { value: '6m', labelKey: 'progress.range6m' },
  { value: '1y', labelKey: 'progress.range1y' },
];

const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function ProgressScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const weightHistory = useProgressStore((s) => s.weightHistory);
  const measurements = useProgressStore((s) => s.measurements);
  const photos = useProgressStore((s) => s.photos);
  const selectedRange = useProgressStore((s) => s.selectedRange);
  const setRange = useProgressStore((s) => s.setRange);
  const workoutHistory = useTrainingStore((s) => s.workoutHistory);
  const meals = useNutritionStore((s) => s.meals);

  const latest = weightHistory[weightHistory.length - 1];
  const first = weightHistory[0];
  const delta = latest && first ? Number((latest.kg - first.kg).toFixed(1)) : 0;

  const strengthVolumes = workoutHistory.length
    ? workoutHistory.slice(0, 7).reverse().map((w) => w.totalVolume)
    : [3200, 3400, 3100, 3600, 3800, 3700, 4285];

  const adherenceDays = Array.from({ length: 7 }).map((_, i) => {
    const isFail = i === 3;
    return !isFail;
  });

  return (
    <ScreenContainer>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="center" style={{ marginBottom: 20 }}>
          <Row gap={8} wrap justify="center">
            {RANGE_KEYS.map((r) => (
              <Chip key={r.value} label={t(r.labelKey)} selected={selectedRange === r.value} onPress={() => setRange(r.value)} />
            ))}
          </Row>
        </Row>

        <Card variant="glass" style={{ marginBottom: 16 }}>
          <Row gap={10} align="flex-start">
            <Ionicons name="sparkles" size={18} color={theme.colors.coach} />
            <View style={{ flex: 1 }}>
              <AppText variant="labelCaps" color={theme.colors.coach} style={{ marginBottom: 4 }}>
                {t('progress.weeklySummary').toUpperCase()}
              </AppText>
              <AppText variant="titleSm">
                Consistent metabolic efficiency achieved. Strength volume trending {delta <= 0 ? 'up' : 'up'} against baseline.
              </AppText>
            </View>
          </Row>
        </Card>

        <Row gap={16} wrap style={{ marginBottom: 16 }}>
          <Card style={{ flex: 1, minWidth: 260 }}>
            <Row justify="space-between" style={{ marginBottom: 12 }}>
              <View>
                <AppText variant="labelCaps" color={theme.colors.outline}>
                  {t('progress.weight').toUpperCase()}
                </AppText>
                <Row gap={8} align="baseline">
                  <AppText variant="titleMd">{latest?.kg.toFixed(1) ?? '--'}</AppText>
                  <AppText variant="labelCaps" color={theme.colors.outline}>
                    KG
                  </AppText>
                  <AppText variant="caption" color={delta <= 0 ? theme.colors.success : theme.colors.warning}>
                    {delta <= 0 ? '▼' : '▲'} {Math.abs(delta)}kg
                  </AppText>
                </Row>
              </View>
              <Ionicons name="analytics-outline" size={20} color={theme.colors.outline} />
            </Row>
            <LineChart values={weightHistory.map((w) => w.kg)} color={theme.colors.brand} height={90} />
            <AppText variant="caption" color={theme.colors.onSurfaceVariant} style={{ marginTop: 8 }}>
              {t('progress.accessibleSummaryWeight', { delta })}
            </AppText>
          </Card>

          <Card style={{ flex: 1, minWidth: 260 }}>
            <Row justify="space-between" style={{ marginBottom: 12 }}>
              <View>
                <AppText variant="labelCaps" color={theme.colors.outline}>
                  {t('progress.strengthVolume').toUpperCase()}
                </AppText>
                <Row gap={8} align="baseline">
                  <AppText variant="titleMd">{strengthVolumes[strengthVolumes.length - 1]?.toLocaleString()}</AppText>
                  <AppText variant="labelCaps" color={theme.colors.outline}>
                    KG/WK
                  </AppText>
                </Row>
              </View>
              <Ionicons name="barbell-outline" size={20} color={theme.colors.outline} />
            </Row>
            <LineChart values={strengthVolumes} color={theme.colors.coach} height={90} />
          </Card>
        </Row>

        <Card style={{ marginBottom: 16 }}>
          <Row justify="space-between" style={{ marginBottom: 16 }}>
            <View>
              <AppText variant="labelCaps" color={theme.colors.outline}>
                {t('progress.nutritionConsistency').toUpperCase()}
              </AppText>
              <AppText variant="titleSm">94% Adherence</AppText>
            </View>
          </Row>
          <Row justify="space-between">
            {adherenceDays.map((ok, i) => (
              <View key={i} style={{ alignItems: 'center', gap: 6 }}>
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: ok ? `${theme.colors.success}22` : `${theme.colors.destructive}22`,
                    borderWidth: 1,
                    borderColor: ok ? `${theme.colors.success}55` : `${theme.colors.destructive}55`,
                  }}
                >
                  <Ionicons name={ok ? 'checkmark' : 'close'} size={14} color={ok ? theme.colors.success : theme.colors.destructive} />
                </View>
                <AppText variant="caption" color={theme.colors.outline}>
                  {WEEK_LABELS[i]}
                </AppText>
              </View>
            ))}
          </Row>
        </Card>

        <AppText variant="titleMd" style={{ marginBottom: 12 }}>
          {t('progress.bodyMeasurements')}
        </AppText>
        <Row gap={12} wrap style={{ marginBottom: 20 }}>
          <MeasurementRow label="Waist" value={measurements.waistCm} />
          <MeasurementRow label="Chest" value={measurements.chestCm} />
          <MeasurementRow label="Biceps" value={measurements.bicepsCm} />
          <MeasurementRow label="Thighs" value={measurements.thighsCm} />
        </Row>

        <Row justify="space-between" style={{ marginBottom: 12 }}>
          <AppText variant="titleMd">{t('progress.gallery')}</AppText>
        </Row>
        <Row gap={12} style={{ marginBottom: 24 }}>
          {photos.map((p) => (
            <View key={p.id} style={{ width: 130, height: 176, borderRadius: 18, overflow: 'hidden' }}>
              <Image source={{ uri: p.imageUri }} style={{ width: '100%', height: '100%' }} />
              <View style={{ position: 'absolute', bottom: 8, left: 8 }}>
                <AppText variant="caption" color="#fff">
                  {p.date}
                </AppText>
                <AppText variant="labelCaps" color="#fff">
                  {p.weightKg}kg
                </AppText>
              </View>
            </View>
          ))}
          <View
            style={{
              width: 130,
              height: 176,
              borderRadius: 18,
              borderWidth: 2,
              borderStyle: 'dashed',
              borderColor: theme.colors.hairline,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Ionicons name="camera-outline" size={22} color={theme.colors.outline} />
            <AppText variant="caption" color={theme.colors.outline}>
              {t('progress.addNew')}
            </AppText>
          </View>
        </Row>
      </View>
    </ScreenContainer>
  );
}

function MeasurementRow({ label, value }: { label: string; value: number }) {
  const theme = useTheme();
  return (
    <Card style={{ flexBasis: '47%', flexGrow: 1 }} padding={14}>
      <Row justify="space-between">
        <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
          {label}
        </AppText>
        <AppText variant="monoData">{value} cm</AppText>
      </Row>
    </Card>
  );
}
