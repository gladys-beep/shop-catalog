
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';

import axios from 'axios';

export default function App() {
  // ===== STATE UTAMA =====
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // ===== STATE FITUR TAMBAHAN =====
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ===== FETCH DATA API =====
  async function fetchProducts(showLoader = true) {
    try {
      if (showLoader) {
        setLoading(true);
      }

      setError(null);

      const response = await axios.get(
        'https://fakestoreapi.com/products',
        {
          timeout: 10000,
        }
      );

      // JEDA 3 DETIK UNTUK SCREENSHOT LOADING
      if (showLoader) {
        await new Promise((resolve) =>
          setTimeout(resolve, 3000)
        );
      }

      setProducts(response.data);

    } catch (err) {
      console.log('API Error:', err.message);

      setError(
        'Gagal memuat produk. Periksa koneksi internetmu.'
      );

    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  // Fetch sekali saat aplikasi dibuka
  useEffect(() => {
    fetchProducts();
  }, []);

  // ===== PULL TO REFRESH =====
  async function onRefresh() {
    setRefreshing(true);
    await fetchProducts(false);
  }

  // ===== KATEGORI =====
  const categories = [
    'Semua',
    ...new Set(products.map((item) => item.category)),
  ];

  // ===== SEARCH, FILTER, SORTING =====
  const filteredProducts = products
    .filter((item) => {
      const keyword = search.toLowerCase();

      const matchSearch =
        item.title.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword);

      const matchCategory =
        selectedCategory === 'Semua' ||
        item.category === selectedCategory;

      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      return sortAsc
        ? a.price - b.price
        : b.price - a.price;
    });

  // ===== KARTU PRODUK =====
  function renderProduct({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => setSelectedProduct(item)}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
          resizeMode="contain"
        />

        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>

          <Text style={styles.cardCategory}>
            {item.category}
          </Text>

          <Text style={styles.cardPrice}>
            ${item.price.toFixed(2)}
          </Text>

          <Text style={styles.cardRating}>
            ⭐ {item.rating.rate} ({item.rating.count})
          </Text>

          <Text style={styles.detailHint}>
            Ketuk untuk melihat detail
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Text style={styles.title}>
        🛒 ShopCatalog Pro
      </Text>

      <Text style={styles.subtitle}>
        Temukan produk favoritmu
      </Text>

      {/* KONDISI 1: LOADING */}
      {loading && (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#00b894"
          />

          <Text style={styles.infoText}>
            Memuat produk...
          </Text>
        </View>
      )}

      {/* KONDISI 2: ERROR */}
      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.errorText}>
            😢 {error}
          </Text>

          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => fetchProducts()}
          >
            <Text style={styles.retryText}>
              🔄 Coba Lagi
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* KONDISI 3: SUCCESS */}
      {!loading && !error && (
        <>

          {/* SEARCH BAR */}
          <View style={styles.searchContainer}>

            <Text style={styles.searchIcon}>
              🔎
            </Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Cari nama atau kategori produk..."
              value={search}
              onChangeText={setSearch}
              placeholderTextColor="#999"
              returnKeyType="search"
            />

            {search.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearch('')}
              >
                <Text style={styles.clearSearch}>
                  ✕
                </Text>
              </TouchableOpacity>
            )}

          </View>

          {/* FILTER KATEGORI */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryContainer}
            contentContainerStyle={styles.categoryContent}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryBtn,
                  selectedCategory === category &&
                    styles.categoryActive,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.categoryTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* HEADER LIST DAN SORTING */}
          <View style={styles.listHeaderRow}>
            <Text style={styles.listHeader}>
              {filteredProducts.length} Produk
            </Text>

            <TouchableOpacity
              style={styles.sortBtn}
              onPress={() => setSortAsc(!sortAsc)}
            >
              <Text style={styles.sortText}>
                Harga {sortAsc ? '↑' : '↓'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* FLATLIST */}
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderProduct}
            contentContainerStyle={styles.listContent}
            refreshing={refreshing}
            onRefresh={onRefresh}

            // EMPTY STATE
            ListEmptyComponent={
              <View style={styles.center}>
                <Text style={styles.emptyIcon}>
                  🔍
                </Text>

                <Text style={styles.emptyTitle}>
                  Produk tidak ditemukan
                </Text>

                <Text style={styles.infoText}>
                  Coba kata kunci atau kategori lain.
                </Text>

                <TouchableOpacity
                  style={styles.retryBtn}
                  onPress={() => {
                    setSearch('');
                    setSelectedCategory('Semua');
                  }}
                >
                  <Text style={styles.retryText}>
                    Reset Pencarian
                  </Text>
                </TouchableOpacity>
              </View>
            }
          />

        </>
      )}

      {/* MODAL DETAIL PRODUK */}
      <Modal
        visible={selectedProduct !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedProduct(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>

            {selectedProduct && (
              <ScrollView
                showsVerticalScrollIndicator={false}
              >

                <Image
                  source={{ uri: selectedProduct.image }}
                  style={styles.detailImage}
                  resizeMode="contain"
                />

                <Text style={styles.detailTitle}>
                  {selectedProduct.title}
                </Text>

                <Text style={styles.cardCategory}>
                  {selectedProduct.category}
                </Text>

                <Text style={styles.detailPrice}>
                  ${selectedProduct.price.toFixed(2)}
                </Text>

                <Text style={styles.cardRating}>
                  ⭐ {selectedProduct.rating.rate} (
                  {selectedProduct.rating.count} ulasan)
                </Text>

                <Text style={styles.descriptionTitle}>
                  Deskripsi Produk
                </Text>

                <Text style={styles.description}>
                  {selectedProduct.description}
                </Text>

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setSelectedProduct(null)}
                >
                  <Text style={styles.retryText}>
                    Tutup Detail
                  </Text>
                </TouchableOpacity>

              </ScrollView>
            )}

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

// ===== STYLE APLIKASI =====
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 35,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0a2e0a',
  },

  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    color: '#888',
    marginTop: 5,
    marginBottom: 15,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  infoText: {
    fontSize: 14,
    color: '#555',
    marginTop: 10,
    textAlign: 'center',
  },

  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 16,
  },

  retryBtn: {
    backgroundColor: '#00b894',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 15,
  },

  retryText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // SEARCH CONTAINER
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    height: 55,
  },

  searchIcon: {
    fontSize: 20,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingVertical: 10,
  },

  clearSearch: {
    fontSize: 18,
    color: '#888',
    paddingLeft: 8,
  },

  // KATEGORI
  categoryContainer: {
    height: 58,
    flexGrow: 0,
    marginTop: 10,
    marginBottom: 8,
    marginHorizontal: 12,
  },

  categoryContent: {
    alignItems: 'center',
    paddingRight: 8,
  },

  categoryBtn: {
    backgroundColor: '#e5e5e5',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
  },

  categoryActive: {
    backgroundColor: '#00b894',
  },

  categoryText: {
    color: '#555',
    fontSize: 12,
    fontWeight: '600',
    includeFontPadding: false,
  },

  categoryTextActive: {
    color: '#fff',
  },

  // HEADER LIST
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 8,
  },

  listHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2e0a',
  },

  sortBtn: {
    backgroundColor: '#dff5ed',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },

  sortText: {
    color: '#008f70',
    fontWeight: 'bold',
    fontSize: 12,
  },

  // KARTU PRODUK
  listContent: {
    padding: 12,
    paddingTop: 4,
    flexGrow: 1,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  cardImage: {
    width: 85,
    height: 100,
    marginRight: 12,
  },

  cardInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a2e0a',
  },

  cardCategory: {
    fontSize: 11,
    color: '#888',
    marginTop: 5,
    textTransform: 'capitalize',
  },

  cardPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00b894',
    marginTop: 6,
  },

  cardRating: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },

  detailHint: {
    fontSize: 10,
    color: '#00a884',
    marginTop: 5,
  },

  // EMPTY STATE
  emptyIcon: {
    fontSize: 45,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },

  // MODAL DETAIL
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    maxHeight: '85%',
  },

  detailImage: {
    width: '100%',
    height: 190,
    marginBottom: 15,
  },

  detailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2e0a',
    marginBottom: 8,
  },

  detailPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00b894',
    marginTop: 10,
  },

  descriptionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 18,
    marginBottom: 7,
  },

  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 21,
  },

  closeBtn: {
    backgroundColor: '#00b894',
    padding: 13,
    borderRadius: 9,
    marginTop: 20,
    marginBottom: 5,
  },

});