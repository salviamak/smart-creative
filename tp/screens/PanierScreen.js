  import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
  import {styles} from '../styles/Styles';


  const PanierScreen = ({ route }) => {
    const { panier } = route.params;

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Mon Panier</Text>
        {panier.length === 0 ? (
          <Text style={styles.emptyText}>Votre panier est vide</Text>
        ) : (
          <FlatList
            data={panier}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.panierItem}>
                
                <Text style={styles.designation}>{item.name}</Text>
                <Text style={styles.prix}>{item.prix}</Text>
              </View>
            )}
          />
        )}
      </View>
    );
  };

  export default PanierScreen; 

