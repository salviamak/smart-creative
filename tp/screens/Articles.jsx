import { Button, Image, Text, View } from "react-native";
import styles from "../styles/Styles";

const Articles = ({ item, onAddToCart }) => {
  // Vérification que l'item existe et a les propriétés nécessaires
  if (!item) {
    return (
      <View style={styles.itemContainer}>
        <Text>Produit non disponible</Text>
      </View>
    );
  }

  const { image, name, prix } = item;

  return (
    <View style={styles.itemContainer}>
      <Image 
        source={{ uri: image || 'https://via.placeholder.com/80' }} 
        style={styles.image} 
        onError={() => console.log('Erreur de chargement image')}
      />
      <View style={styles.info}>
        <Text style={styles.designation}>{name || 'Produit sans nom'}</Text>
        <Text style={styles.prix}>{prix || 'Prix non disponible'}</Text>
        
        <Button title="Ajouter au panier" onPress={onAddToCart} />
      </View>
    </View>
  );
};

export default Articles;