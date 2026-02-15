import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ComparisonView } from '../components/ComparisonView';
import { RootStackParamList } from '../navigation/AppNavigator';

type RouteParams = {
  productA: RootStackParamList['Compare']['productA'];
  productB: RootStackParamList['Compare']['productB'];
};

export const CompareScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { productA, productB } = route.params as RouteParams;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <ComparisonView productA={productA} productB={productB} />
      </ScrollView>
      
      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeButtonText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  closeButton: {
    backgroundColor: '#000000',
    margin: 16,
    padding: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'InstrumentSerif_700Bold',
  },
});