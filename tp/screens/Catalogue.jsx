import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, FlatList, View, TouchableOpacity } from 'react-native';
import styles from '../styles/Styles'; 
import { produits } from '../data/Data'; 
import Articles from './Articles';

const Catalogue = ({ navigation }) => {
  const [panier, setPanier] = useState([]); 

  const ajouterAuPanier = (produit) => {
    setPanier((prev) => [...prev, produit]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Liste des Produits</Text>
        <TouchableOpacity
          style={styles.cartBadge}
          onPress={() => navigation.navigate('Panier', { panier })}
        >
          <Text style={styles.cartText}>🛒 {panier.length}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Articles item={item} onAddToCart={() => ajouterAuPanier(item)} />
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}; 

export default Catalogue;