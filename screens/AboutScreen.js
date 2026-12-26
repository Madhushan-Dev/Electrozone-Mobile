import React, { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from '@expo/vector-icons';
import ElectroZoneLogo from '../components/ElectroZoneLogo';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

const MISSION_ITEMS = [
  {
    icon: 'flash',
    color: '#FBBF24',
    text: 'Authentic Smart Electrical Goods',
  },
  {
    icon: 'shield-checkmark',
    color: '#38BDF8',
    text: 'Official Manufacturer Warranty',
  },
  {
    icon: 'rocket-outline',
    color: '#FB923C',
    text: 'Fast Delivery across Sri Lanka',
  },
  {
    icon: 'lock-closed',
    color: '#FACC15',
    text: 'Secured Transactions via AsyncStorage',
  },
];

export default function AboutScreen({ navigation }) {
  const { user } = useApp();
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  const handleCallSupport = () => {
    Alert.alert(
      'Contact Support',
      'ElectroZone Customer Care\nPhone: +94 24 122 4687\nEmail: support@electrozone.vau.ac.lk',
      [
        { text: 'Close', style: 'cancel' },
        {
          text: 'Dial Number',
          onPress: () => Linking.openURL('tel:+94241224687').catch(() => {}),
        },
      ]
    );
  };

  const handleLogout = () => {
    navigation.getParent()?.replace('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <LinearGradient
        colors={['#0F1D3A', '#0A1020', '#070C18']}
        style={styles.flex}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Text style={styles.headerTitle}>About ElectroZone</Text>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
            hitSlop={8}
          >
            <Feather name="log-out" size={17} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* University Accent Ribbon matching mockup */}
        <LinearGradient
          colors={['#253775', '#2F468C', '#253775']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.universityBanner}
        >
          <Text style={styles.universityBannerText}>UNIVERSITY OF VAVUNIYA</Text>
        </LinearGradient>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* App Brand Identity Card */}
          <View style={styles.brandCard}>
            <ElectroZoneLogo size={64} />
            <Text style={styles.brandName}>ElectroZone</Text>
            <Text style={styles.brandVersion}>
              Version 1.2.0 (React Native ICA)
            </Text>
          </View>

          {/* Project & Team Card */}
          <View style={styles.infoCard}>
            <Text style={styles.cardHeading}>Project &amp; Team</Text>
            <Text style={styles.cardBody}>
              TICT4242(P) Mobile Application Development,{'\n'}
              Department of Information &amp; Communication Technology
            </Text>
          </View>

          {/* App Mission Card */}
          <View style={styles.infoCard}>
            <Text style={styles.cardHeading}>App Mission</Text>
            <View style={styles.missionList}>
              {MISSION_ITEMS.map((item) => (
                <View key={item.text} style={styles.missionRow}>
                  <Ionicons name={item.icon} size={15} color={item.color} />
                  <Text style={styles.missionText}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Two-Column Action Cards: Developer & Contact Support */}
          <View style={styles.twoColRow}>
            <TouchableOpacity
              style={styles.halfCard}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Developer Team',
                  'Faculty of Technological Studies\nUniversity of Vavuniya\n\nCourse: TICT4242(P) Mobile Application Development\nAssessment: In-Course Assessment 03'
                )
              }
            >
              <Ionicons
                name="people-outline"
                size={22}
                color={COLORS.cyanBright}
              />
              <Text style={styles.halfCardTitle}>Developer</Text>
              <Text style={styles.halfCardSub}>Team Info</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.halfCard}
              activeOpacity={0.8}
              onPress={handleCallSupport}
            >
              <Feather
                name="headphones"
                size={20}
                color={COLORS.cyanBright}
              />
              <Text style={styles.halfCardTitle}>Contact Support</Text>
              <Text style={styles.halfCardSub}>+94 24 122 4687</Text>
            </TouchableOpacity>
          </View>

          {/* University Project Details Expandable Card */}
          <TouchableOpacity
            style={styles.accordionCard}
            activeOpacity={0.85}
            onPress={() => setDetailsExpanded((v) => !v)}
          >
            <View style={styles.accordionHeader}>
              <View style={styles.accordionLeft}>
                <FontAwesome5
                  name="graduation-cap"
                  size={16}
                  color={COLORS.cyanBright}
                />
                <Text style={styles.accordionTitle}>
                  University Project Details
                </Text>
              </View>
              <Ionicons
                name={detailsExpanded ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={COLORS.textSecondary}
              />
            </View>
            {detailsExpanded && (
              <View style={styles.accordionBody}>
                <Text style={styles.accordionDetail}>
                  • Module: TICT4242(P) Mobile Application Development
                </Text>
                <Text style={styles.accordionDetail}>
                  • Stack: React Native, Expo, React Navigation, AsyncStorage &amp;
                  @expo/vector-icons
                </Text>
                <Text style={styles.accordionDetail}>
                  • Scope: Smart Electrical Store UI with Auth, Catalog, Detail
                  View, Persistent Cart &amp; About Screen
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Bottom Faculty Card */}
          <View style={styles.facultyCard}>
            <View style={styles.crestBadge}>
              <MaterialIcons
                name="account-balance"
                size={22}
                color={COLORS.amber}
              />
            </View>
            <View style={styles.facultyTextWrap}>
              <Text style={styles.facultyTitle}>Faculty</Text>
              <Text style={styles.facultySub}>
                Faculty of Technological Studies, University of Vavuniya
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F1D3A',
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  headerSpacer: {
    width: 34,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  logoutBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  universityBanner: {
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.35)',
  },
  universityBannerText: {
    color: '#E0E7FF',
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 12,
  },
  brandCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 12,
  },
  brandVersion: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  missionList: {
    gap: 9,
  },
  missionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  missionText: {
    fontSize: 13.5,
    color: '#CBD5E1',
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    gap: 4,
  },
  halfCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 6,
  },
  halfCardSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  accordionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accordionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  accordionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  accordionBody: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    gap: 6,
  },
  accordionDetail: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  facultyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 12,
  },
  crestBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(251, 191, 36, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  facultyTextWrap: {
    flex: 1,
  },
  facultyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  facultySub: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
});
