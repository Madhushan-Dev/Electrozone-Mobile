import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Share,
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
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { getProductById } from '../data/products';

function SpecIcon({ family, icon, color }) {
  if (family === 'FontAwesome5') {
    return <FontAwesome5 name={icon} size={16} color={color} />;
  }
  if (family === 'MaterialIcons') {
    return <MaterialIcons name={icon} size={18} color={color} />;
  }
  if (family === 'Feather') {
    return <Feather name={icon} size={17} color={color} />;
  }
  return <Ionicons name={icon} size={18} color={color} />;
}

export default function ProductDetailScreen({ route, navigation }) {
  const product = getProductById(route?.params?.productId);
  const { addToCart, favorites, toggleFavorite } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [addedBanner, setAddedBanner] = useState(false);

  const isFavorite = favorites.includes(product.id);
  const gallery = product.gallery || [product.image];

  const handleCycleView = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${product.name} ($${product.price}) on ElectroZone Smart Electrical Store!`,
      });
    } catch (_err) {
      // User dismissed share sheet
    }
  };

  const handleAddToCart = () => {
    addToCart(product.id, selectedColor, quantity);
    setAddedBanner(true);
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedColor, quantity);
    navigation.navigate('MainTabs', {
      screen: 'Cart',
      params: { openCheckout: true },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#102142', '#0A1020', '#070C18']}
        locations={[0, 0.35, 1]}
        style={styles.flex}
      >
        {/* Top Navigation Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.text} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Product Detail</Text>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.headerCircleBtn}
              onPress={() => toggleFavorite(product.id)}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={19}
                color={isFavorite ? COLORS.danger : COLORS.text}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerCircleBtn}
              onPress={handleShare}
            >
              <Feather name="share-2" size={17} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Large Showcase Image with 360 View & Dots */}
          <View style={styles.showcaseCard}>
            <Image
              source={gallery[activeImageIndex]}
              style={styles.showcaseImage}
              resizeMode="cover"
            />
            <View style={styles.showcaseFooter}>
              <View style={styles.galleryDots}>
                {gallery.map((_, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => setActiveImageIndex(idx)}
                    style={[
                      styles.galleryDot,
                      idx === activeImageIndex && styles.galleryDotActive,
                    ]}
                  />
                ))}
              </View>

              <TouchableOpacity
                style={styles.view360Pill}
                activeOpacity={0.85}
                onPress={handleCycleView}
              >
                <MaterialIcons name="360" size={15} color={COLORS.cyanBright} />
                <Text style={styles.view360Text}>360° View</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Title + IN STOCK Pill */}
          <View style={styles.titleRow}>
            <Text style={styles.productTitle}>{product.name}</Text>
            {product.inStock && (
              <View style={styles.stockPill}>
                <Text style={styles.stockPillText}>IN STOCK</Text>
              </View>
            )}
          </View>

          {/* Rating + 5-STAR RATING Badge */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingLeft}>
              <Ionicons name="star" size={15} color={COLORS.amber} />
              <Text style={styles.ratingNum}>{product.rating}</Text>
              <Text style={styles.reviewCount}>
                ({product.reviews} reviews)
              </Text>
            </View>

            {product.isFiveStar && (
              <View style={styles.fiveStarBadge}>
                <Ionicons name="star" size={11} color={COLORS.amber} />
                <Text style={styles.fiveStarText}>5-STAR RATING</Text>
              </View>
            )}
          </View>

          {/* Price Strip */}
          <View style={styles.priceRow}>
            <Text style={styles.priceText}>${product.price}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice}</Text>
            )}
            <Text style={styles.taxNote}>Free Sri Lanka Delivery</Text>
          </View>

          {/* Smart Specs 2x2 Grid */}
          <Text style={styles.sectionLabel}>Smart specs</Text>
          <View style={styles.specsGrid}>
            {product.specs.map((spec) => (
              <View key={spec.label} style={styles.specCard}>
                <View style={styles.specIconWrap}>
                  <SpecIcon
                    family={spec.family}
                    icon={spec.icon}
                    color={spec.color}
                  />
                </View>
                <View style={styles.specTextWrap}>
                  <Text style={styles.specLabel}>{spec.label}</Text>
                  <Text style={styles.specValue}>{spec.value}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Color Selector Chips */}
          <Text style={styles.sectionLabel}>Colors</Text>
          <View style={styles.colorsRow}>
            {product.colors.map((c) => {
              const active = selectedColor === c.name;
              return (
                <TouchableOpacity
                  key={c.name}
                  style={[styles.colorChip, active && styles.colorChipActive]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedColor(c.name)}
                >
                  <View
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: c.hex },
                    ]}
                  />
                  <Text
                    style={[
                      styles.colorName,
                      active && styles.colorNameActive,
                    ]}
                  >
                    {c.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Product Overview */}
          <Text style={styles.description}>{product.description}</Text>
        </ScrollView>

        {/* Inline Added-to-Cart Toast Banner (Works on Web, iOS & Android) */}
        {addedBanner && (
          <View style={styles.toastBanner}>
            <View style={styles.toastLeft}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={COLORS.successText}
              />
              <Text style={styles.toastText} numberOfLines={1}>
                Added {quantity} × {product.shortName} to Cart
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                setAddedBanner(false);
                navigation.navigate('MainTabs', { screen: 'Cart' });
              }}
            >
              <Text style={styles.toastAction}>View Cart</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Bottom Sticky Action Bar matching mockup */}
        <View style={styles.bottomBar}>
          <View style={styles.qtyBox}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Feather name="minus" size={14} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => q + 1)}
            >
              <Feather name="plus" size={14} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.addToCartBtn}
            activeOpacity={0.85}
            onPress={handleAddToCart}
          >
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buyNowWrap, SHADOWS.cyanGlow]}
            activeOpacity={0.88}
            onPress={handleBuyNow}
          >
            <LinearGradient
              colors={GRADIENTS.primaryButton}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.buyNowBtn}
            >
              <Text style={styles.buyNowText}>Buy Now</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#102142',
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  headerCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  showcaseCard: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0E192E',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  showcaseImage: {
    width: '100%',
    height: 220,
  },
  showcaseFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: 'rgba(10, 16, 32, 0.85)',
  },
  galleryDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  galleryDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.border,
  },
  galleryDotActive: {
    width: 18,
    backgroundColor: COLORS.cyanBright,
  },
  view360Pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  view360Text: {
    color: COLORS.text,
    fontSize: 11.5,
    fontWeight: '600',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  productTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 26,
  },
  stockPill: {
    backgroundColor: COLORS.successBg,
    borderWidth: 1,
    borderColor: COLORS.success,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 2,
  },
  stockPillText: {
    color: COLORS.successText,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  ratingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ratingNum: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  reviewCount: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
  },
  fiveStarBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.amberBg,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  fiveStarText: {
    color: COLORS.amber,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginTop: 12,
    marginBottom: 16,
  },
  priceText: {
    color: COLORS.cyan,
    fontSize: 24,
    fontWeight: '900',
  },
  originalPrice: {
    color: COLORS.textMuted,
    fontSize: 15,
    textDecorationLine: 'line-through',
  },
  taxNote: {
    color: COLORS.successText,
    fontSize: 11.5,
    fontWeight: '600',
    marginLeft: 'auto',
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginBottom: 18,
  },
  specCard: {
    width: '48.2%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 10,
  },
  specIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specTextWrap: {
    flex: 1,
  },
  specLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  specValue: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  colorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  colorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  colorChipActive: {
    borderColor: COLORS.cyanBright,
    backgroundColor: 'rgba(56, 189, 248, 0.14)',
  },
  colorSwatch: {
    width: 13,
    height: 13,
    borderRadius: 6.5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  colorName: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    fontWeight: '600',
  },
  colorNameActive: {
    color: COLORS.text,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  toastBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 42, 67, 0.96)',
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.45)',
    gap: 10,
  },
  toastLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  toastText: {
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '600',
    flex: 1,
  },
  toastAction: {
    color: COLORS.cyanBright,
    fontSize: 12.5,
    fontWeight: '800',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#0C1529',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    height: 44,
    paddingHorizontal: 6,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    color: COLORS.text,
    fontSize: 14.5,
    fontWeight: '700',
    minWidth: 22,
    textAlign: 'center',
  },
  addToCartBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#1D4ED8',
    borderWidth: 1,
    borderColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  buyNowWrap: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buyNowBtn: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyNowText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
});
