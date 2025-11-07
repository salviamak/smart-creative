import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

const  HomeScreen=({ navigation })=> {
  return (
    <View style={styles.container}>
  
      {/* Menu horizontal en haut */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.menu}
        style={styles.menuWrapper}
      >
        <Pressable style={styles.button} onPress={() => navigation.navigate('Connexion')}>
          <Text style={styles.buttonText}>Connexion</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.push('Inscription')}>
          <Text style={styles.buttonText}>Inscription</Text>
        </Pressable>

         <Pressable style={styles.button} onPress={() => navigation.push('Catalogue')}>
          <Text style={styles.buttonText}>Catalogue</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.push('Articles')}>
          <Text style={styles.buttonText}>Articles</Text>
        </Pressable>



       
      </ScrollView>
  {/* Contenu principal */}
      <View style={styles.content}>
        <Text style={styles.title}>Bonjour!Ce site en Maintenance </Text>
       
      </View>
  
    </View>
  );
}
export default HomeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  menuWrapper: {
    paddingTop: 30,
    maxHeight: 80,
  },
//   menu: {
//     paddingHorizontal: 10,
//     alignItems: 'center',
//   },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginHorizontal: 6,
    marginVertical: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
});
