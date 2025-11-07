import { Alert, View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export const Menu = () => {
    return ( 
        <View style={styles.container}> {/* Ajout d'un View parent avec un style */}
            <ScrollView horizontal={true}>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => Alert.alert('Accueil')}>
                        <Text style={styles.buttonText}>Accueil</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => Alert.alert('Catalogue')}>
                        <Text style={styles.buttonText}>Catalogue</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => Alert.alert('Inscription')}>
                        <Text style={styles.buttonText}>Inscription</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.buttonContainer}>      
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => Alert.alert('Connexion')}>
                        <Text style={styles.buttonText}>Connexion</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, // Prend tout l'espace disponible
    },
    scrollView: {
       
    },
    buttonContainer: {
        marginHorizontal: 5, 
    },
    button: {
        backgroundColor: 'blue', 
        padding: 10, 
        borderRadius: 5
    },
    buttonText: {
        color: 'white', 
        fontSize: 16,
        fontWeight: 'bold',
    },
});