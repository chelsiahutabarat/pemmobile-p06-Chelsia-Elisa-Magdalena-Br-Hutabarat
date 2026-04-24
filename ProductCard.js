import { View, Text, StyleSheet } from "react-native";

export default function ProductCard({ item }) {
  const formattedPrice = item.price.toLocaleString("id-ID");

  return (
    <View style={styles.card}>
      <Text style={styles.image}>{item.image}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.price}>Rp {formattedPrice}</Text>
      <Text style={styles.rating}>⭐ {item.rating}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 4,
    borderRadius: 12,
    elevation: 3,
    flex: 1
  },
  image: {
    fontSize: 40,
    textAlign: "center"
  },
  name: {
    fontWeight: "bold",
    marginTop: 5
  },
  category: {
    color: "gray"
  },
  price: {
    color: "green",
    marginTop: 5
  },
  rating: {
    marginTop: 3
  }
});
