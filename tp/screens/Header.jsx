import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Header = ({ panier = [] }) => { // Ajout de panier en prop avec valeur par défaut
    return (
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoBox}>
              <View style={styles.logoOrange} />
              <Text style={styles.logoS}>S</Text>
            </View>
            <View style={styles.logoText}>
              <Text style={styles.logoSmart}>Smart</Text>
              <Text style={styles.logoCreative}>Creative</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.cartButton}>
            <Text style={styles.cartIcon}>🛒</Text>
            {panier.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{panier.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
    );
}
 
export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#3d4852',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 35,
    height: 35,
    backgroundColor: '#fff',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  logoOrange: {
    position: 'absolute',
    top: -3,
    right: -3,
    width: 18,
    height: 18,
    backgroundColor: '#ff7a3d',
    borderRadius: 9,
  },
  logoS: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3d4852',
    position: 'relative',
    zIndex: 1,
  },
  logoText: {
    flexDirection: 'row',
  },
  logoSmart: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoCreative: {
    color: '#ff7a3d',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: '#ff7a3d',
    borderWidth: 0,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartIcon: {
    fontSize: 22,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#fff',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff7a3d',
  },
  cartBadgeText: {
    color: '#ff7a3d',
    fontSize: 12,
    fontWeight: 'bold',
  },
});