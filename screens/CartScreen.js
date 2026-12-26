import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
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
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { getProductById } from '../data/products';

const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    sub: 'Pay upon doorstep delivery',
    icon: 'cash-outline',
  },
  {
    id: 'card',
    label: 'Visa / Mastercard',
    sub: 'Secured card transaction',
    icon: 'card-outline',
  },
  {
    id: 'bank',
    label: 'Online Bank Transfer',
    sub: 'Instant Sri Lanka CEFT transfer',
    icon: 'business-outline',
  },
];

export default function CartScreen({ route, navigation }) {
  const {
    cart,
    cartCount,
    orders,
    user,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    placeOrder,
  } = useApp();

  const [promoCode, setPromoCode] = useState('SMART35');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState({ type: '', text: '' });

  // Checkout & confirmation modal states
  const [checkoutVisible, setCheckoutVisible] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [clearModalVisible, setClearModalVisible] = useState(false);

  const detailedItems = cart.map((entry) => ({
    ...entry,
    product: getProductById(entry.productId),
  }));

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = discountApplied ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);

  // Auto-open Checkout confirmation sheet when arriving from "Buy Now"
  useEffect(() => {
    if (route?.params?.openCheckout && detailedItems.length > 0) {
      setConfirmedOrder(null);
      setCheckoutVisible(true);
      navigation.setParams({ openCheckout: false });
    }
  }, [route?.params?.openCheckout, detailedItems.length, navigation]);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SMART35') {
      setDiscountApplied(true);
      setPromoMessage({
        type: 'success',
        text: 'SMART35 applied — 15% smart home discount unlocked!',
      });
    } else {
      setDiscountApplied(false);
      setPromoMessage({
        type: 'error',
        text: 'Invalid promo code. Try SMART35 for 15% off.',
      });
    }
  };

  const handleOpenCheckout = () => {
    if (detailedItems.length === 0) return;
    setConfirmedOrder(null);
    setCheckoutVisible(true);
  };

  const handleConfirmOrder = () => {
    if (detailedItems.length === 0) return;
    const order = placeOrder({
      items: detailedItems,
      subtotal,
      discount,
      total,
      paymentMethod,
    });
    setDiscountApplied(false);
    setPromoMessage({ type: '', text: '' });
    setConfirmedOrder(order);
  };

  const handleCloseConfirmation = (goHome = false) => {
    setCheckoutVisible(false);
    setConfirmedOrder(null);
    if (goHome) {
      navigation.navigate('Home');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <LinearGradient
        colors={['#102143', '#0A1020', '#070C18']}
        style={styles.flex}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>My Cart</Text>
            <View style={styles.countPill}>
              <Text style={styles.countPillText}>{cartCount} items</Text>
            </View>
          </View>
          {detailedItems.length > 0 && (
            <TouchableOpacity onPress={() => setClearModalVisible(true)}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {detailedItems.length === 0 ? (
            <View style={styles.emptyWrap}>
              <View style={styles.emptyIconCircle}>
                <Ionicons
                  name="cart-outline"
                  size={40}
                  color={COLORS.cyanBright}
                />
              </View>
              <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
              <Text style={styles.emptySub}>
                Explore smart inverter fridges, QLED TVs, washers, and
                energy-saving appliances.
              </Text>
              <TouchableOpacity
                style={[styles.browseBtnWrap, SHADOWS.cyanGlow]}
                onPress={() => navigation.navigate('Home')}
              >
                <LinearGradient
                  colors={GRADIENTS.primaryButton}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.browseBtn}
                >
                  <Text style={styles.browseBtnText}>Browse Appliances</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {/* Cart Items */}
              {detailedItems.map(({ product, color, quantity }) => (
                <View key={`${product.id}-${color}`} style={styles.itemCard}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation
                        .getParent()
                        ?.navigate('ProductDetail', { productId: product.id })
                    }
                  >
                    <Image
                      source={product.image}
                      style={styles.itemThumb}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>

                  <View style={styles.itemInfo}>
                    <View style={styles.itemTopRow}>
                      <Text style={styles.itemName} numberOfLines={2}>
                        {product.shortName}
                      </Text>
                      <TouchableOpacity
                        onPress={() => removeFromCart(product.id, color)}
                        hitSlop={8}
                      >
                        <Feather
                          name="trash-2"
                          size={16}
                          color={COLORS.textMuted}
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.itemVariant}>Finish: {color}</Text>

                    <View style={styles.itemBottomRow}>
                      <Text style={styles.itemPrice}>
                        ${product.price * quantity}
                      </Text>

                      <View style={styles.qtyControl}>
                        <TouchableOpacity
                          style={styles.qtyBtn}
                          onPress={() =>
                            updateCartQuantity(product.id, color, -1)
                          }
                        >
                          <Feather name="minus" size={13} color={COLORS.text} />
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{quantity}</Text>
                        <TouchableOpacity
                          style={styles.qtyBtn}
                          onPress={() =>
                            updateCartQuantity(product.id, color, 1)
                          }
                        >
                          <Feather name="plus" size={13} color={COLORS.text} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              ))}

              {/* Promo Code Row */}
              <View style={styles.promoBox}>
                <MaterialIcons
                  name="local-offer"
                  size={18}
                  color={COLORS.cyanBright}
                />
                <TextInput
                  style={styles.promoInput}
                  placeholder="Promo code (SMART35)"
                  placeholderTextColor={COLORS.textMuted}
                  value={promoCode}
                  onChangeText={setPromoCode}
                  autoCapitalize="characters"
                />
                <TouchableOpacity
                  style={styles.applyBtn}
                  onPress={handleApplyPromo}
                >
                  <Text style={styles.applyBtnText}>
                    {discountApplied ? 'Applied' : 'Apply'}
                  </Text>
                </TouchableOpacity>
              </View>
              {promoMessage.text ? (
                <Text
                  style={[
                    styles.promoFeedback,
                    promoMessage.type === 'success'
                      ? styles.promoSuccess
                      : styles.promoError,
                  ]}
                >
                  {promoMessage.text}
                </Text>
              ) : null}

              {/* Summary Card */}
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>${subtotal}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>
                    Delivery ({user.location})
                  </Text>
                  <Text style={styles.freeText}>FREE</Text>
                </View>
                {discount > 0 && (
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Promo (SMART35)</Text>
                    <Text style={styles.discountText}>-${discount}</Text>
                  </View>
                )}
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>${total}</Text>
                </View>
              </View>

              {/* Checkout CTA */}
              <TouchableOpacity
                style={[styles.checkoutWrap, SHADOWS.cyanGlow]}
                activeOpacity={0.9}
                onPress={handleOpenCheckout}
              >
                <LinearGradient
                  colors={GRADIENTS.primaryButton}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.checkoutBtn}
                >
                  <Ionicons name="lock-closed" size={16} color="#FFFFFF" />
                  <Text style={styles.checkoutText}>CHECKOUT • ${total}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </>
          )}

          {/* Confirmed Orders History persisted via AsyncStorage */}
          {orders.length > 0 && (
            <View style={styles.ordersSection}>
              <View style={styles.ordersHeaderRow}>
                <FontAwesome5
                  name="receipt"
                  size={14}
                  color={COLORS.cyanBright}
                />
                <Text style={styles.ordersSectionTitle}>Confirmed Orders</Text>
              </View>

              {orders.slice(0, 5).map((order) => (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderTopRow}>
                    <Text style={styles.orderIdText}>#{order.id}</Text>
                    <View style={styles.confirmedBadge}>
                      <Ionicons
                        name="checkmark-circle"
                        size={12}
                        color={COLORS.successText}
                      />
                      <Text style={styles.confirmedBadgeText}>
                        {order.status}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.orderMeta}>
                    {order.itemCount} item(s) • {order.paymentMethod} •{' '}
                    {order.deliveryLocation}
                  </Text>
                  <View style={styles.orderBottomRow}>
                    <Text style={styles.orderDate}>{order.createdAt}</Text>
                    <Text style={styles.orderTotal}>${order.total}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Checkout & Order Confirmation Modal (Works on iOS, Android & Web) */}
        <Modal
          visible={checkoutVisible}
          transparent
          animationType="fade"
          onRequestClose={() => handleCloseConfirmation(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              {confirmedOrder ? (
                /* STEP 2: ORDER CONFIRMED SUCCESS RECEIPT */
                <View style={styles.confirmedWrap}>
                  <View style={styles.successHalo}>
                    <Ionicons
                      name="checkmark-circle"
                      size={56}
                      color={COLORS.successText}
                    />
                  </View>
                  <Text style={styles.confirmedTitle}>Order Confirmed!</Text>
                  <Text style={styles.confirmedSub}>
                    Thank you, {confirmedOrder.customerName}! Your smart
                    appliances are booked for express Sri Lanka delivery.
                  </Text>

                  <View style={styles.receiptBox}>
                    <View style={styles.receiptRow}>
                      <Text style={styles.receiptLabel}>Order ID</Text>
                      <Text style={styles.receiptValue}>
                        #{confirmedOrder.id}
                      </Text>
                    </View>
                    <View style={styles.receiptRow}>
                      <Text style={styles.receiptLabel}>Items</Text>
                      <Text style={styles.receiptValue}>
                        {confirmedOrder.itemCount} appliance(s)
                      </Text>
                    </View>
                    <View style={styles.receiptRow}>
                      <Text style={styles.receiptLabel}>Payment</Text>
                      <Text style={styles.receiptValue}>
                        {confirmedOrder.paymentMethod}
                      </Text>
                    </View>
                    <View style={styles.receiptRow}>
                      <Text style={styles.receiptLabel}>Deliver To</Text>
                      <Text style={styles.receiptValue}>
                        {confirmedOrder.deliveryLocation}
                      </Text>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.receiptRow}>
                      <Text style={styles.totalLabel}>Total Paid</Text>
                      <Text style={styles.totalValue}>
                        ${confirmedOrder.total}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={[styles.modalPrimaryWrap, SHADOWS.cyanGlow]}
                    onPress={() => handleCloseConfirmation(true)}
                  >
                    <LinearGradient
                      colors={GRADIENTS.primaryButton}
                      start={{ x: 0, y: 0.5 }}
                      end={{ x: 1, y: 0.5 }}
                      style={styles.modalPrimaryBtn}
                    >
                      <Text style={styles.modalPrimaryText}>
                        CONTINUE SHOPPING
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              ) : (
                /* STEP 1: CHECKOUT REVIEW & CONFIRMATION */
                <View>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Confirm Checkout</Text>
                    <TouchableOpacity
                      onPress={() => handleCloseConfirmation(false)}
                      hitSlop={8}
                    >
                      <Ionicons
                        name="close"
                        size={22}
                        color={COLORS.textSecondary}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Delivery Info */}
                  <View style={styles.deliveryCard}>
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color={COLORS.cyanBright}
                    />
                    <View style={styles.flex}>
                      <Text style={styles.deliveryName}>
                        {user.fullName || user.name}
                      </Text>
                      <Text style={styles.deliverySub}>
                        {user.location} • {user.phone || '+94 77 456 7890'}
                      </Text>
                    </View>
                  </View>

                  {/* Payment Method Selection */}
                  <Text style={styles.modalSectionLabel}>Payment Method</Text>
                  <View style={styles.paymentList}>
                    {PAYMENT_METHODS.map((pm) => {
                      const active = paymentMethod === pm.label;
                      return (
                        <TouchableOpacity
                          key={pm.id}
                          style={[
                            styles.paymentOption,
                            active && styles.paymentOptionActive,
                          ]}
                          onPress={() => setPaymentMethod(pm.label)}
                        >
                          <Ionicons
                            name={pm.icon}
                            size={19}
                            color={
                              active ? COLORS.cyanBright : COLORS.textSecondary
                            }
                          />
                          <View style={styles.flex}>
                            <Text style={styles.paymentTitle}>{pm.label}</Text>
                            <Text style={styles.paymentSub}>{pm.sub}</Text>
                          </View>
                          <Ionicons
                            name={
                              active ? 'radio-button-on' : 'radio-button-off'
                            }
                            size={18}
                            color={
                              active ? COLORS.cyanBright : COLORS.textMuted
                            }
                          />
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Order Total Row */}
                  <View style={styles.modalTotalRow}>
                    <Text style={styles.totalLabel}>
                      Total ({cartCount} items)
                    </Text>
                    <Text style={styles.totalValue}>${total}</Text>
                  </View>

                  {/* Confirm Order Action Buttons */}
                  <View style={styles.modalActionsRow}>
                    <TouchableOpacity
                      style={styles.modalCancelBtn}
                      onPress={() => handleCloseConfirmation(false)}
                    >
                      <Text style={styles.modalCancelText}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.modalConfirmWrap, SHADOWS.cyanGlow]}
                      onPress={handleConfirmOrder}
                    >
                      <LinearGradient
                        colors={GRADIENTS.primaryButton}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.modalPrimaryBtn}
                      >
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={18}
                          color="#FFFFFF"
                        />
                        <Text style={styles.modalPrimaryText}>
                          CONFIRM ORDER
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </View>
        </Modal>

        {/* Clear Cart Confirmation Modal */}
        <Modal
          visible={clearModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setClearModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Clear Cart?</Text>
              <Text style={styles.clearModalBody}>
                Remove all {cartCount} appliance(s) from your cart?
              </Text>
              <View style={styles.modalActionsRow}>
                <TouchableOpacity
                  style={styles.modalCancelBtn}
                  onPress={() => setClearModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalDangerBtn}
                  onPress={() => {
                    clearCart();
                    setDiscountApplied(false);
                    setClearModalVisible(false);
                  }}
                >
                  <Text style={styles.modalPrimaryText}>Clear All</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  countPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  countPillText: {
    color: COLORS.cyanBright,
    fontSize: 11.5,
    fontWeight: '700',
  },
  clearText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingBottom: 28,
    gap: 12,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 12,
  },
  itemThumb: {
    width: 82,
    height: 82,
    borderRadius: 12,
    backgroundColor: '#0E192E',
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  itemName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  itemVariant: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  itemBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  itemPrice: {
    color: COLORS.cyan,
    fontSize: 16,
    fontWeight: '800',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 4,
    height: 32,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
    minWidth: 22,
    textAlign: 'center',
  },
  promoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 13,
    height: 50,
    gap: 10,
  },
  promoInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '600',
  },
  applyBtn: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: COLORS.cyanBright,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  applyBtnText: {
    color: COLORS.cyanBright,
    fontSize: 12.5,
    fontWeight: '700',
  },
  promoFeedback: {
    fontSize: 12,
    marginTop: -6,
    marginLeft: 4,
  },
  promoSuccess: {
    color: COLORS.successText,
  },
  promoError: {
    color: '#FDA4AF',
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
  },
  summaryValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  freeText: {
    color: COLORS.successText,
    fontSize: 13,
    fontWeight: '800',
  },
  discountText: {
    color: COLORS.cyanBright,
    fontSize: 13.5,
    fontWeight: '700',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.borderSubtle,
    marginVertical: 2,
  },
  totalLabel: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  totalValue: {
    color: COLORS.cyan,
    fontSize: 20,
    fontWeight: '900',
  },
  checkoutWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 4,
  },
  checkoutBtn: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 42,
    paddingHorizontal: 22,
    gap: 10,
  },
  emptyIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '800',
  },
  emptySub: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
  },
  browseBtnWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 12,
  },
  browseBtn: {
    paddingHorizontal: 26,
    paddingVertical: 13,
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  ordersSection: {
    marginTop: 14,
    gap: 10,
  },
  ordersHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ordersSectionTitle: {
    color: COLORS.text,
    fontSize: 15.5,
    fontWeight: '700',
  },
  orderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    gap: 6,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderIdText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.successBg,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.45)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  confirmedBadgeText: {
    color: COLORS.successText,
    fontSize: 11,
    fontWeight: '700',
  },
  orderMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  orderBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  orderDate: {
    color: COLORS.textMuted,
    fontSize: 11.5,
  },
  orderTotal: {
    color: COLORS.cyan,
    fontSize: 15,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(4, 8, 20, 0.82)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    backgroundColor: '#101B33',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    ...SHADOWS.card,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
  },
  deliveryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  deliveryName: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
  },
  deliverySub: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  modalSectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 8,
  },
  paymentList: {
    gap: 8,
    marginBottom: 16,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 11,
  },
  paymentOptionActive: {
    borderColor: COLORS.cyanBright,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
  },
  paymentTitle: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
  },
  paymentSub: {
    color: COLORS.textMuted,
    fontSize: 11.5,
  },
  modalTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    marginBottom: 14,
  },
  modalActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalCancelBtn: {
    flex: 0.75,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    fontWeight: '700',
  },
  modalConfirmWrap: {
    flex: 1.35,
    borderRadius: 13,
    overflow: 'hidden',
  },
  modalPrimaryWrap: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 6,
  },
  modalPrimaryBtn: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  modalDangerBtn: {
    flex: 1,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearModalBody: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    marginTop: 8,
    marginBottom: 18,
  },
  confirmedWrap: {
    alignItems: 'center',
    gap: 10,
  },
  successHalo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.successBg,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmedTitle: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: '800',
  },
  confirmedSub: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  receiptBox: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 8,
    marginVertical: 4,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptLabel: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
  },
  receiptValue: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
});
