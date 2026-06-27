import React from 'react';
import { View, Text, SectionList, StyleSheet, SafeAreaView } from 'react-native';
import { jadwalPerHari } from '../data/data';

const SectionHeader = ({ section }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionHeaderText}>📆 {section.hari}</Text>
  </View>
);

const JadwalItem = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.namaMatkul}>{item.matkul}</Text>
    <View style={styles.row}>
      <Text style={styles.ruangan}>🏫 {item.ruangan}</Text>
      <Text style={styles.jam}>⏰ {item.jam}</Text>
    </View>
  </View>
);

export default function JadwalHariScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <SectionList
        sections={jadwalPerHari.map((item) => ({
          hari: item.hari,
          data: item.data,
        }))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        ListHeaderComponent={() => (
          <Text style={styles.pageTitle}>Jadwal Kuliah Mingguan</Text>
        )}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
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
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 8,
    textAlign: 'center',
  },
  sectionHeader: {
    backgroundColor: '#3B82F6',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionHeaderText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  namaMatkul: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ruangan: {
    fontSize: 12,
    color: '#64748B',
  },
  jam: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
});