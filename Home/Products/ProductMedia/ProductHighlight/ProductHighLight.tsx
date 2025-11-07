// OnTimeDispatchCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const ProductHighlight = () => {
  return (
    <View style={styles.container}>  
     <View style={styles.card}>
      {/* Header Section */}
      <View style={styles.section}>
        <Text style={styles.title}>On-time Dispatch Guarantee</Text>
        <Text style={styles.subtitle}>Claim compensation for delayed dispatch</Text>
      </View>

      <View style={styles.divider} />

      {/* Payment Section */}
      <View style={styles.section}>
        <Text style={styles.paymentTitle}>Payments</Text>
        <View style={styles.paymentRow}>
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg' }}
            style={styles.icon}
            resizeMode="contain"
          />
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Mastercard-logo.png' }}
            style={styles.icon}
            resizeMode="contain"
          />
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' }}
            style={styles.icon}
            resizeMode="contain"
          />
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' }}
            style={styles.icon}
            resizeMode="contain"
          />
          <Text style={styles.payText}>Pay</Text>
        </View>

        <Text style={styles.footerText}>Enjoy encrypted and secure payments</Text>
      </View>
    </View>
    </View>
 
  );
}

const styles = StyleSheet.create({
    container: {
    justifyContent: "center",
    height: 300,
    backgroundColor: "#fff",
    },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    margin: 16,
  },
  section: {
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 12,
  },
  paymentTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    width: 40,
    height: 24,
  },
  payText: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 4,
  },
  footerText: {
    fontSize: 13,
    color: '#666',
    marginTop: 8,
  },
});

export default ProductHighlight;