/**
 * ProductCard — Reusable smart appliance card used in both HomeScreen
 * (horizontal carousel) and CategoriesScreen (2-column catalog grid).
 */
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';

export default function ProductCard({
  product,
  variant = 'horizontal',
  isFavorite = false,
  onPress,
  onToggleFavorite,
  onQuickAdd,
}) {
  const isGrid = variant === 'grid';

  return (
    <TouchableOpacity
      style={[styles.card, isGrid ? styles.gridCard : styles.horizontalCard]}
      activeOpacity={0.88}
      onPress={onPress}
    >
      <View style={styles.imageBox}>
        <Image
          source={product.image}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Optional promo badge for horizontal Trending strip */}
        {!isGrid && product.badge ? (
          <LinearGradient
            colors={GRADIENTS.badgeHot}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.badge}
          >
            <Text style={styles.badgeText}>{product.badge}</Text>
          </LinearGradient>
        ) : null}

        {/* Optional favorite button for Categories grid */}
        {isGrid && onToggleFavorite ? (
          <TouchableOpacity style={styles.favBtn} onPress={onToggleFavorite}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={15}
              color={isFavorite ? COLORS.danger : COLORS.text}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.body}>
        {isGrid ? (
          <Text style={styles.categoryTag}>{product.category}</Text>
        ) : null}

        <Text style={styles.title} numberOfLines={2}>
          {product.shortName}
        </Text>

        {isGrid ? (
          <>
            <View style={styles.gridRatingRow}>
              <Ionicons name="star" size={12} color={COLORS.amber} />
              <Text style={styles.ratingText}>
                {product.rating} ({product.reviews})
              </Text>
            </View>
            <View style={styles.footerRow}>
              <Text style={styles.price}>${product.price}</Text>
              {onQuickAdd ? (
                <TouchableOpacity onPress={onQuickAdd} activeOpacity={0.85}>
                  <LinearGradient
                    colors={GRADIENTS.primaryButton}
                    style={styles.quickAddBtn}
                  >
                    <FontAwesome5 name="plus" size={11} color="#FFFFFF" />
                  </LinearGradient>
                </TouchableOpacity>
              ) : null}
            </View>
          </>
        ) : (
          <View style={styles.footerRow}>
            <Text style={styles.price}>${product.price}</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingValue}>{product.rating}</Text>
              <Ionicons name="star" size={12} color={COLORS.amber} />
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    ...SHADOWS.card,
  },
  horizontalCard: {
    width: 152,
  },
  gridCard: {
    width: '48.2%',
  },
  imageBox: {
    width: '100%',
    height: 124,
    backgroundColor: '#0E192E',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '800',
  },
  favBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 32, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: 11,
  },
  categoryTag: {
    color: COLORS.cyanBright,
    fontSize: 10.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  title: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 17,
    minHeight: 34,
  },
  gridRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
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
  quickAddBtn: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
