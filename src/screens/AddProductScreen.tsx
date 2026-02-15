import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { v4 as uuidv4 } from 'uuid';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { Product } from '../types';
import { UNITS } from '../constants/units';
import { saveProduct } from '../utils/storage';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const UNITS_LIST = Object.keys(UNITS);

export const AddProductScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<keyof typeof UNITS>('g');
  const [store, setStore] = useState('');
  const [barcode, setBarcode] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const validate = () => {
    const newErrors: Record<string, boolean> = {};
    if (!name.trim()) newErrors.name = true;
    if (!price.trim() || isNaN(parseFloat(price))) newErrors.price = true;
    if (!quantity.trim() || isNaN(parseFloat(quantity))) newErrors.quantity = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      Alert.alert('Error', 'Please fill in all required fields correctly');
      return;
    }

    setSaving(true);
    try {
      const product: Product = {
        id: uuidv4(),
        name: name.trim(),
        brand: brand.trim(),
        price: parseFloat(price),
        quantity: parseFloat(quantity),
        unit,
        store: store.trim() || undefined,
        barcode: barcode || undefined,
        dateAdded: Date.now(),
      };
      
      await saveProduct(product);
      Alert.alert('Success', 'Product saved successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    setBarcode(data);
    setScanning(false);
    Alert.alert('Barcode Scanned', `Code: ${data}`);
  };

  const startScanning = async () => {
    if (!permission?.granted) {
      const { granted } = await requestPermission();
      if (!granted) {
        Alert.alert('Permission required', 'Camera permission is needed to scan barcodes');
        return;
      }
    }
    setScanning(true);
  };

  if (scanning) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          onBarcodeScanned={handleBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'],
          }}
        >
          <View style={styles.overlay}>
            <Text style={styles.scanText}>Align barcode within frame</Text>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setScanning(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Animated.View entering={SlideInUp} style={styles.header}>
          <Text style={styles.title}>Add Product</Text>
          <Text style={styles.subtitle}>Enter product details to compare</Text>
        </Animated.View>

        <TouchableOpacity style={styles.scanButton} onPress={startScanning}>
          <Text style={styles.scanButtonText}>📷 Scan Barcode</Text>
          {barcode && <Text style={styles.barcodeText}>Code: {barcode}</Text>}
        </TouchableOpacity>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Product Name *</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              value={name}
              onChangeText={setName}
              placeholder="e.g., Organic Basmati Rice"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Brand</Text>
            <TextInput
              style={styles.input}
              value={brand}
              onChangeText={setBrand}
              placeholder="e.g., Royal"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, styles.flex1, styles.marginRight]}>
              <Text style={styles.label}>Price ($) *</Text>
              <TextInput
                style={[styles.input, errors.price && styles.inputError]}
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
                placeholder="6.99"
                placeholderTextColor="#999"
              />
            </View>
            
            <View style={[styles.inputGroup, styles.flex1]}>
              <Text style={styles.label}>Store</Text>
              <TextInput
                style={styles.input}
                value={store}
                onChangeText={setStore}
                placeholder="e.g., Costco"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, styles.flex1, styles.marginRight]}>
              <Text style={styles.label}>Quantity *</Text>
              <TextInput
                style={[styles.input, errors.quantity && styles.inputError]}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="decimal-pad"
                placeholder="500"
                placeholderTextColor="#999"
              />
            </View>
            
            <View style={[styles.inputGroup, styles.flex1]}>
              <Text style={styles.label}>Unit *</Text>
              <View style={styles.unitContainer}>
                {UNITS_LIST.slice(0, 4).map((u) => (
                  <TouchableOpacity
                    key={u}
                    style={[styles.unitButton, unit === u && styles.unitButtonActive]}
                    onPress={() => setUnit(u as keyof typeof UNITS)}
                  >
                    <Text style={[styles.unitText, unit === u && styles.unitTextActive]}>
                      {u}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.unitRow}>
            {UNITS_LIST.slice(4).map((u) => (
              <TouchableOpacity
                key={u}
                style={[styles.unitButton, unit === u && styles.unitButtonActive]}
                onPress={() => setUnit(u as keyof typeof UNITS)}
              >
                <Text style={[styles.unitText, unit === u && styles.unitTextActive]}>
                  {u}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.saveButtonText}>Save Product</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: -1,
    marginBottom: 8,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    fontFamily: 'InstrumentSerif_400Regular',
  },
  scanButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 2,
    borderColor: '#000000',
    borderStyle: 'dashed',
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  scanButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  barcodeText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
    fontFamily: 'InstrumentSerif_400Regular',
  },
  form: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
  },
  flex1: {
    flex: 1,
  },
  marginRight: {
    marginRight: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  input: {
    borderWidth: 2,
    borderColor: '#000000',
    padding: 12,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#ffffff',
    fontFamily: 'InstrumentSerif_400Regular',
  },
  inputError: {
    borderColor: '#ff0000',
    borderWidth: 2,
  },
  unitContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  unitRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  unitButton: {
    borderWidth: 2,
    borderColor: '#000000',
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: '#000000',
  },
  unitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  unitTextActive: {
    color: '#ffffff',
  },
  saveButton: {
    backgroundColor: '#000000',
    padding: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'InstrumentSerif_700Bold',
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    padding: 24,
    paddingBottom: 60,
  },
  scanText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    fontFamily: 'InstrumentSerif_700Bold',
  },
  cancelButton: {
    backgroundColor: '#ffffff',
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'InstrumentSerif_700Bold',
  },
});