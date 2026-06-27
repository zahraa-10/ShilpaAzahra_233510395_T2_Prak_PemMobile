import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { pertemuan } from '../data/data';

const ListHeader = () => (
  <View style={styles.headerContainer}>
    <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
    <Text style={styles.headerSubtitle}>
      Total {pertemuan.length} pertemuan · Semester Ganjil
    </Text>
  </View>
);

const ListEmpty = () => (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
  </View>
);

const ItemSeparator = () => <View style={styles.separator} />;

const PertemuanItem = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.badge}>
      <Text style={styles.badgeText}>Pertemuan {item.ke}</Text>
    </View>
    <Text style={styles.judulItem}>{item.matkul}</Text>
    <Text style={styles.topikItem}>{item.topik}</Text>
    <Text style={styles.tanggalItem}>📅 {item.tanggal}</Text>
  </View>
);

export default function DaftarPertemuanScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={pertemuan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanItem item={item} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        ItemSeparatorComponent={ItemSeparator}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EFF6FF',
  },
  listContent: {
    padding: 16,
  },
  headerContainer: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#BFDBFE',
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    elevation: 2,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 11,
    color: '#1D4ED8',
    fontWeight: '600',
  },
  judulItem: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  topikItem: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 6,
  },
  tanggalItem: {
    fontSize: 12,
    color: '#3B82F6',
  },
  separator: {
    height: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 15,
    color: '#93C5FD',
  },
});