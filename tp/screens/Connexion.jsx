    import {StyleSheet, Text, TextInput, TouchableOpacity, View, Alert} from "react-native";
    import {useState} from "react";

    const Connexion = () => {
    const [formData, setFormData] = useState({
        email: '',
        motDePasse: ''
    });
    
    const [erreurs, setErreurs] = useState({});


    const handleChange = (champ, valeur) => {
        setFormData(prev => ({
            ...prev,
            [champ]: valeur
        }));
        
        if (erreurs[champ]) {
            setErreurs(prev => ({
                ...prev,
                [champ]: ''
            }));
        }
    }

    const validerFormulaire = () => {
        const nouvellesErreurs = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        
        if (!formData.email.trim()) {
            nouvellesErreurs.email = 'L\'email est requis';
        } else if (!emailRegex.test(formData.email)) {
            nouvellesErreurs.email = 'Email invalide';
        }

        if (!formData.motDePasse) {
            nouvellesErreurs.motDePasse = 'Le mot de passe est requis';
        } else if (formData.motDePasse.length < 8) {
            nouvellesErreurs.motDePasse = 'Minimum 8 caractères';
        }

        setErreurs(nouvellesErreurs);
        return Object.keys(nouvellesErreurs).length === 0;
    }

    const handleSubmit = () => {
        if (validerFormulaire()) {
            Alert.alert(
                'Succès', 
                `Bienvenue !\n\nVous êtes connecté avec succès.`,
                [{ text: 'OK' }]
            );
            setFormData({
                email: '',
                motDePasse: ''
            });
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style = {[styles.input, erreurs.email && styles.inputErreur]}
                value = {formData.email}
                onChangeText = {(valeur) => handleChange('email', valeur)}
                placeholder = "Email"
                keyboardType="email-address"
            />
            {erreurs.email && <Text style={styles.texteErreur}>{erreurs.email}</Text>}

            <TextInput
                style = {[styles.input, erreurs.motDePasse && styles.inputErreur]}
                value = {formData.motDePasse}
                onChangeText = {(valeur) => handleChange('motDePasse', valeur)}
                placeholder = "Mot De Passe"
                secureTextEntry={true}
            />
            {erreurs.motDePasse && <Text style={styles.texteErreur}>{erreurs.motDePasse}</Text>}
            <TouchableOpacity style={styles.bouton} onPress={handleSubmit}>
                <Text style={styles.texteBouton}>
                Connexion
                </Text>
            </TouchableOpacity>
        </View>
    );
    }

    export default Connexion;

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
        justifyContent: 'center',
    },
    input: {
        height: 50,
        marginTop: 20,
        marginBottom: 10, // Réduit pour laisser place au message d'erreur
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#333',
    },
    inputErreur: {
        borderColor: 'red',
        borderWidth: 1,
    },
    texteErreur: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
    },
    bouton: {
        backgroundColor: '#3498db',
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    texteBouton: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    });