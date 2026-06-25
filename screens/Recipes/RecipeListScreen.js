import React, { useState } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  Image, StyleSheet, ActivityIndicator, Alert
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function RecipeListScreen({ navigation }) {
  const { savedRecipes, searchRecipes, loading, saveApiRecipe, deleteRecipe, COLORS } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [tab, setTab] = useState('saved');

  const handleSearch = async () => {
    if (!query.trim()) return;
    const res = await searchRecipes(query);
    setResults(res);
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Delete Recipe',
      `Are you sure you want to delete "${item.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteRecipe(item.id),
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: COLORS.card }]}
      onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
    >
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/100' }}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={[styles.title, { color: COLORS.text }]}>{item.title}</Text>
        <Text style={[styles.meta, { color: COLORS.textLight }]}>
          {item.readyInMinutes || '--'} min • {item.servings || '--'} srv
        </Text>
      </View>

      {tab === 'search' && (
        <TouchableOpacity onPress={() => saveApiRecipe(item)} style={styles.iconBtn}>
          <Ionicons name="bookmark-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      )}

      {tab === 'saved' && (
        <View style={styles.actions}>
          {item.isCustom && (
            <TouchableOpacity
              onPress={() => navigation.navigate('EditRecipe', { recipe: item })}
              style={styles.iconBtn}
            >
              <Ionicons name="create-outline" size={22} color={COLORS.textLight} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => handleDelete(item)}
            style={styles.iconBtn}
          >
            <Ionicons name="trash-outline" size={22} color="#e74c3c" />
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, { backgroundColor: COLORS.card, borderColor: COLORS.border },
            tab === 'search' && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]}
          onPress={() => setTab('search')}
        >
          <Text style={[styles.tabText, { color: COLORS.text }, tab === 'search' && { color: '#fff' }]}>
            🔍 Search
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, { backgroundColor: COLORS.card, borderColor: COLORS.border },
            tab === 'saved' && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]}
          onPress={() => setTab('saved')}
        >
          <Text style={[styles.tabText, { color: COLORS.text }, tab === 'saved' && { color: '#fff' }]}>
            📂 My Recipes ({savedRecipes.length})
          </Text>
        </TouchableOpacity>
      </View>

      {tab === 'search' && (
        <View style={styles.searchRow}>
          <TextInput
            style={[styles.input, { backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]}
            placeholder="Search real recipes (e.g. chicken, pasta)..."
            placeholderTextColor={COLORS.placeholder}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch} style={[styles.searchBtn, { backgroundColor: COLORS.primary }]}>
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      {loading && <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />}

      <FlatList
        data={tab === 'search' ? results : savedRecipes}
        keyExtractor={item => (item.id || item.title).toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: COLORS.textLight }]}>
            {tab === 'search'
              ? 'Search for recipes above. Try: chicken, pasta, curry, beef...'
              : 'No saved recipes. Search and save one, or add your own!'}
          </Text>
        }
      />

      {tab === 'saved' && (
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: COLORS.primary }]}
          onPress={() => navigation.navigate('AddRecipe')}
        >
          <Ionicons name="add" size={30} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabRow: { flexDirection: 'row', padding: 10, gap: 10 },
  tab: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center', borderWidth: 1 },
  tabText: { fontWeight: '600' },
  searchRow: { flexDirection: 'row', paddingHorizontal: 15, paddingBottom: 10, gap: 10 },
  input: { flex: 1, borderRadius: 10, padding: 12, borderWidth: 1, fontSize: 15 },
  searchBtn: { borderRadius: 10, padding: 12, justifyContent: 'center' },
  card: { flexDirection: 'row', borderRadius: 12, padding: 12, marginBottom: 10, alignItems: 'center', elevation: 2 },
  image: { width: 60, height: 60, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, fontWeight: '600' },
  meta: { fontSize: 12, marginTop: 4 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  iconBtn: { padding: 5 },
  empty: { textAlign: 'center', marginTop: 40, paddingHorizontal: 30 },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 5 },
});