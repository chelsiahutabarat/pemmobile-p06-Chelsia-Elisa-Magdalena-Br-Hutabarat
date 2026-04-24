import { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView
} from "react-native";

import products from "./data/products";
import ProductCard from "./components/ProductCard";

export default function App() {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(products);
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState("Semua");
  const [numColumns, setNumColumns] = useState(1);

  const categories = ["Semua", "Pakaian", "Sepatu", "Aksesoris"];

  const handleSearch = (text) => {
    setSearch(text);
    filterData(text, category);
  };

  const filterData = (text, cat) => {
    let data = products;

    if (cat !== "Semua") {
      data = data.filter((item) => item.category === cat);
    }

    if (text) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(text.toLowerCase())
      );
    }

    setFilteredData(data);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      filterData(search, category);
      setRefreshing(false);
    }, 1500);
  };

  const renderItem = useCallback(({ item }) => <ProductCard item={item} />, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        ShopList ({filteredData.length} produk)
      </Text>

      {/* SEARCH */}
      <TextInput
        style={styles.search}
        placeholder="Cari produk..."
        value={search}
        onChangeText={handleSearch}
      />

      {/* FILTER */}
      <View style={styles.filterContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterBtn,
              category === cat && styles.activeFilter
            ]}
            onPress={() => {
              setCategory(cat);
              filterData(search, cat);
            }}
          >
            <Text style={category === cat ? styles.activeFilterText : styles.filterText}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TOGGLE GRID */}
      <TouchableOpacity
        style={styles.toggle}
        onPress={() => setNumColumns(numColumns === 1 ? 2 : 1)}
      >
        <Text style={styles.toggleText}>
          {numColumns === 1 ? "📋 Grid" : "☰ List"}
        </Text>
      </TouchableOpacity>

      {/* LIST */}
      <FlatList
        data={filteredData}
        key={numColumns}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>😢</Text>
            <Text>Tidak ada produk</Text>
            <Text>Coba kata lain</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f2f2"
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },
  filterContainer: {
    flexDirection: "row",
    marginBottom: 10
  },
  filterBtn: {
    padding: 8,
    backgroundColor: "#ddd",
    marginRight: 5,
    borderRadius: 8
  },
  activeFilter: {
    backgroundColor: "#a0e7e5"
  },
  activeFilterText: {
    fontWeight: "bold",
    color: "#000"
  },
  filterText: {
    color: "#333"
  },
  toggle: {
    backgroundColor: "#ccc",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center"
  },
  toggleText: {
    fontWeight: "600"
  },
  empty: {
    alignItems: "center",
    marginTop: 50
  }
});

