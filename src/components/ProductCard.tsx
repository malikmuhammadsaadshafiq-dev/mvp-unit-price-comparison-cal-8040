import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Product } from '../types';
import { calculateUnitPrice, formatUnitPrice } from '../utils/calculations';
import { UNITS } from '../constants/units';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  onLongPress?: () => void;
  selected?: boolean;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onPress, 
  onLongPress,
  selected,
  index = 0 
}) => {
  const unitPrice = calculateUnitPrice(product);
  const formattedPrice = formatUnitPrice(unitPrice, product.unit);
  const unitLabel = UNITS[product.unit]?.label || product.unit;
  
  return (
    <Animated.View 
      entering={FadeInUp.delay(index * 100)}
      style={[styles.container, selected && styles.selected]}
    >
      <TouchableOpacity 
        onPress={onPress} 
        onLongPress={onLongPress}
        activeOpacity={0.8}
        style={styles.touchable}
      >
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
          {product.brand && (
            <Text style={styles.brand}>{product.brand}</Text>
          )}
        </View>
        
        <View style={styles.details}>
          <View style={styles.sizeInfo}>
            <Text style={styles.quantity}>
              {product.quantity} {unitLabel.split(' ')[0]}
            </Text>
            <Text style={styles.totalPrice}>${product.price.toFixed(2)}</Text>
          </View>
          
          <View style={styles.unitPriceContainer}>
            <Text style={styles.unitPriceLabel}>Unit Price</Text>
            <Text style={styles.unitPrice}>{formattedPrice}</Text>
          </View>
        </View>
        
        {product.store && (
          <Text style={styles.store}>at {product.store}</Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingBottom: 16,
    marginBottom: 12,
  },
  selected: {
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#000000',
    paddingLeft: 12,
  },
  touchable: {
    padding: 16,
  },
  header: {
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: -0.5,
    marginBottom: 4,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  brand: {
    fontSize: 14,
    color: '#666666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: 'InstrumentSerif_400Regular',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sizeInfo: {
    flex: 1,
  },
  quantity: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
    fontFamily: 'InstrumentSerif_400Regular',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  unitPriceContainer: {
    alignItems: 'flex-end',
  },
  unitPriceLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
    textTransform: 'uppercase',
    fontFamily: 'InstrumentSerif_400Regular',
  },
  unitPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  store: {
    fontSize: 12,
    color: '#999999',
    marginTop: 8,
    fontStyle: 'italic',
    fontFamily: 'InstrumentSerif_400Regular',
  },
});