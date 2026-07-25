import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { TopBar } from './TopBar';
import { SpotCard } from './SpotCard';
import { VibesSheet } from './VibesSheet';
import { Spot } from '../data/mockSpots';

interface SpotResponse {
  id: number;
  name: string;
  description: string;
  category: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  imageUrl: string;
}

export function DiscoverView() {
  const { height: windowHeight } = useWindowDimensions();
  const [spots, setSpots] = useState<Spot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSpots = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://192.168.0.224:8080/api/spots');

      if (!response.ok) {
        throw new Error(`Unable to load spots (${response.status})`);
      }

      const data: SpotResponse[] = await response.json();
      setSpots(
        data.map((spot) => ({
          id: String(spot.id),
          name: spot.name,
          category: spot.category,
          description: spot.description,
          imageUrl: spot.imageUrl,
          rating: 0,
          reviewsCount: 0,
          isSecret: false,
        })),
      );
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Unable to load spots.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSpots();
  }, [fetchSpots]);

  return (
    <View style={styles.container}>
      <TopBar />

      {loading ? (
        <View style={styles.statusContainer}>
          <ActivityIndicator size="large" color="#D4FF00" />
        </View>
      ) : error ? (
        <View style={styles.statusContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchSpots}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={spots}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.cardContainer, { height: windowHeight }]}>
              <SpotCard spot={item} />
            </View>
          )}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          snapToInterval={windowHeight}
          snapToAlignment="start"
          decelerationRate="fast"
          disableIntervalMomentum
        />
      )}

      <VibesSheet />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  cardContainer: {
    width: '100%',
    paddingTop: 150,
    paddingBottom: 150,
    paddingHorizontal: 12,
  },
  statusContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#D4FF00',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retryButtonText: {
    color: '#09090B',
    fontSize: 14,
    fontWeight: '700',
  },
});
