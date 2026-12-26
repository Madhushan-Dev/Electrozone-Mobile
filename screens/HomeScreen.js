/**
 * HomeScreen — Smart Electrical Store dashboard with greeting header,
 * live search filtering, promo carousel, category filter, and trending products.
 */
import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
import ProductCard from '../components/ProductCard';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { CATEGORIES, IMAGES, PRODUCTS, PROMO_SLIDES } from '../data/products';

function CategoryIcon({ family, icon, active }) {
  const color = active ? '#FFFFFF' : COLORS.cyanBright;
  if (family === 'FontAwesome5') {
    return <FontAwesome5 name={icon} size={20} color={color} />;
  }
  if (family === 'MaterialIcons') {
    return <MaterialIcons name={icon} size={22} color={color} />;
  }
  return <Ionicons name={icon} size={22} color={color} />;
}

export default function HomeScreen({ navigation }) {
  const { user, cartCount, notificationsCount, setNotificationsCount } =
    useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activePromoIndex, setActivePromoIndex] = useState(0);

  const activePromo = PROMO_SLIDES[activePromoIndex];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortName.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handleOpenProduct = (productId) => {
    navigation.getParent()?.navigate('ProductDetail', { productId });
  };

  const handleNotifications = () => {
    setNotificationsCount(0);
    Alert.alert(
      'ElectroZone Alerts',
      '• Smart Home Sale: Up to 35% OFF Smart Inverter Appliances!\n• Your LG Smart Inverter Fridge is back in stock.\n• Free island-wide delivery available to Vavuniya.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <LinearGradient
        colors={['#102143', '#0B1224', '#080D1A']}
        locations={[0, 0.25, 1]}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Greeting Bar */}
          <View style={styles.topHeader}>
            <View style={styles.userRow}>
              <View style={styles.avatarRing}>
                <Image source={IMAGES.avatar} style={styles.avatar} />
              </View>
              <View>
                <Text style={styles.greetingText}>Hello, {user.name} 👋</Text>
                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={12}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.locationText}>{user.location}</Text>
                </View>
              </View>
            </View>

            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.iconCircleBtn}
                onPress={handleNotifications}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color={COLORS.text}
                />
                {notificationsCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{notificationsCount}</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.iconCircleBtn}
                onPress={() => navigation.navigate('Cart')}
                activeOpacity={0.8}
              >
                <Ionicons name="cart-outline" size={20} color={COLORS.text} />
                {cartCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{cartCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Smart Search Bar + Filter Button */}
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Feather name="search" size={17} color={COLORS.textSecondary} />
              <TextInput
                style={styles.searchInput}
                placeholder="Smart search"
                placeholderTextColor={COLORS.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons
                    name="close-circle"
                    size={17}
                    color={COLORS.textMuted}
                  />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() => navigation.navigate('Categories')}
              activeOpacity={0.8}
            >
              <Ionicons
                name="options-outline"
                size={20}
                color={COLORS.cyanBright}
              />
            </TouchableOpacity>
          </View>

          {/* Hero Promo Sale Banner Card */}
          <TouchableOpacity
            activeOpacity={0.92}
            onPress={() => handleOpenProduct(activePromo.targetProductId)}
            style={styles.bannerOuter}
          >
            <LinearGradient
              colors={GRADIENTS.bannerCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.bannerCard}
            >
              <View style={styles.bannerLeft}>
                <Text style={styles.bannerTag}>{activePromo.tag} -</Text>
                <Text style={styles.bannerHeadline}>{activePromo.headline}</Text>
                <Text style={styles.bannerSub}>{activePromo.subtitle}</Text>
                <LinearGradient
                  colors={GRADIENTS.primaryButton}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.bannerPill}
                >
                  <Text style={styles.bannerPillText}>{activePromo.cta}</Text>
                </LinearGradient>
              </View>

              <View style={styles.bannerImageWrap}>
                <Image
                  source={activePromo.image}
                  style={styles.bannerImage}
                  resizeMode="cover"
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Banner Carousel Dots */}
          <View style={styles.dotsRow}>
            {PROMO_SLIDES.map((slide, idx) => {
              const active = idx === activePromoIndex;
              return (
                <TouchableOpacity
                  key={slide.id}
                  onPress={() => setActivePromoIndex(idx)}
                  hitSlop={8}
                  style={[styles.dot, active && styles.dotActive]}
                />
              );
            })}
          </View>

          {/* Categories Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            {selectedCategory && (
              <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                <Text style={styles.clearFilterText}>Show All</Text>
              </TouchableOpacity>
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={styles.categoryItem}
                  activeOpacity={0.8}
                  onPress={() =>
                    setSelectedCategory((prev) =>
                      prev === cat.id ? null : cat.id
                    )
                  }
                >
                  <LinearGradient
                    colors={
                      isSelected
                        ? GRADIENTS.primaryButton
                        : ['#19345E', '#112240']
                    }
                    style={[
                      styles.categoryCircle,
                      isSelected && SHADOWS.cyanGlow,
                    ]}
                  >
                    <CategoryIcon
                      family={cat.family}
                      icon={cat.icon}
                      active={isSelected}
                    />
                  </LinearGradient>
                  <Text
                    style={[
                      styles.categoryLabel,
                      isSelected && styles.categoryLabelActive,
                    ]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Trending Smart Appliances */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Smart Appliances</Text>
            <TouchableOpacity
              style={styles.seeAllBtn}
              onPress={() => navigation.navigate('Categories')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Ionicons
                name="arrow-forward"
                size={14}
                color={COLORS.cyanBright}
              />
            </TouchableOpacity>
          </View>

          {filteredProducts.length === 0 ? (
            <View style={styles.emptyBox}>
              <Feather name="search" size={26} color={COLORS.textMuted} />
              <Text style={styles.emptyTitle}>No matching appliances</Text>
              <Text style={styles.emptySub}>
                Try clearing your search or choosing another category.
              </Text>
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productsStrip}
            >
              {filteredProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  variant="horizontal"
                  onPress={() => handleOpenProduct(item.id)}
                />
              ))}
            </ScrollView>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#102143',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatarRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.cyanBright,
    padding: 2,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  greetingText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  locationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.cyanBright,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: COLORS.bg,
  },
  badgeText: {
    color: '#071226',
    fontSize: 10,
    fontWeight: '800',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 13,
    height: 46,
    gap: 9,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
  },
  filterBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerOuter: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    ...SHADOWS.card,
  },
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 10,
    paddingVertical: 15,
    minHeight: 148,
  },
  bannerLeft: {
    flex: 1.15,
    paddingRight: 8,
  },
  bannerTag: {
    color: '#93C5FD',
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bannerHeadline: {
    color: COLORS.cyan,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  bannerSub: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
    marginBottom: 12,
  },
  bannerPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
  },
  bannerPillText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
  bannerImageWrap: {
    flex: 1,
    height: 118,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#0E192E',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 11,
    marginBottom: 18,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: COLORS.cyanBright,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  clearFilterText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.cyanBright,
  },
  categoriesRow: {
    gap: 14,
    paddingRight: 8,
    marginBottom: 22,
  },
  categoryItem: {
    alignItems: 'center',
    width: 60,
  },
  categoryCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(56, 189, 248, 0.65)',
  },
  categoryLabel: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 7,
  },
  categoryLabelActive: {
    color: COLORS.cyanBright,
    fontWeight: '700',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    color: COLORS.cyanBright,
    fontSize: 13,
    fontWeight: '600',
  },
  productsStrip: {
    gap: 12,
    paddingRight: 8,
  },
  productCard: {
    width: 152,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    ...SHADOWS.card,
  },
  productImageBox: {
    width: '100%',
    height: 124,
    backgroundColor: '#0E192E',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  productBadgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '800',
  },
  productInfo: {
    padding: 11,
  },
  productName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 17,
    minHeight: 34,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  productPrice: {
    color: COLORS.text,
    fontSize: 15.5,
    fontWeight: '800',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingValue: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
  emptySub: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    textAlign: 'center',
  },
});
