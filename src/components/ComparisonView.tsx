import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import { Product } from '../types';
import { compareProducts, formatUnitPrice, calculateUnitPrice } from '../utils/calculations';

interface ComparisonViewProps {
  productA: Product;
  productB: Product;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ productA, productB }) => {
  const result = compareProducts(productA, productB);
  const priceA = calculateUnitPrice(productA);
  const priceB = calculateUnitPrice(productB);
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Comparison Results</Text>
      
      <View style={styles.cardsContainer}>
        <Animated.View 
          entering={SlideInRight.delay(100)}
          style={[
            styles.productCard, 
            result.winner?.id === productA.id && styles.winnerCard
          ]}
        >
          <Text style={[styles.productName, result.winner?.id === productA.id && styles.winnerText]} numberOfLines={2}>
            {productA.name}
          </Text>
          <Text style={[styles.productDetail, result.winner?.id === productA.id && styles.winnerTextSecondary]}>
            {productA.quantity}{productA.unit} • ${productA.price}
          </Text>
          <Text style={[styles.unitPrice, result.winner?.id === productA.id && styles.winnerText]}>
            {formatUnitPrice(priceA, productA.unit)}
          </Text>
          {result.winner?.id === productA.id && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEST VALUE</Text>
            </View>
          )}
        </Animated.View>
        
        <Text style={styles.vs}>VS</Text>
        
        <Animated.View 
          entering={SlideInRight.delay(200)}
          style={[
            styles.productCard, 
            result.winner?.id === productB.id && styles.winnerCard
          ]}
        >
          <Text style={[styles.productName, result.winner?.id === productB.id && styles.winnerText]} numberOfLines={2}>
            {productB.name}
          </Text>
          <Text style={[styles.productDetail, result.winner?.id === productB.id && styles.winnerTextSecondary]}>
            {productB.quantity}{productB.unit} • ${productB.price}
          </Text>
          <Text style={[styles.unitPrice, result.winner?.id === productB.id && styles.winnerText]}>
            {formatUnitPrice(priceB, productB.unit)}
          </Text>
          {result.winner?.id === productB.id && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEST VALUE</Text>
            </View>
          )}
        </Animated.View>
      </View>
      
      {result.winner && (
        <Animated.View entering={FadeIn.delay(400)} style={styles.savingsContainer}>
          <Text style={styles.savingsText}>
            Save ${result.savings.toFixed(2)} per purchase
          </Text>
          <Text style={styles.percentText}>
            That's {result.percentSavings.toFixed(1)}% less per unit!
          </Text>
        </Animated.View>
      )}
      
      {!result.winner && (
        <Text style={styles.tieText}>Same unit price - pick either one!</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 24,
    color: '#000000',
    letterSpacing: -1,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  cardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  productCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#000000',
    padding: 16,
  },
  winnerCard: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#000000',
    minHeight: 40,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  winnerText: {
    color: '#ffffff',
  },
  winnerTextSecondary: {
    color: '#cccccc',
  },
  productDetail: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
    fontFamily: 'InstrumentSerif_400Regular',
  },
  unitPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  vs: {
    fontSize: 14,
    fontWeight: '900',
    marginHorizontal: 12,
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  badge: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#000000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  savingsContainer: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#000000',
  },
  savingsText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  percentText: {
    fontSize: 16,
    color: '#666666',
    fontFamily: 'InstrumentSerif_400Regular',
  },
  tieText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666666',
    fontStyle: 'italic',
    fontFamily: 'InstrumentSerif_400Regular',
  },
});