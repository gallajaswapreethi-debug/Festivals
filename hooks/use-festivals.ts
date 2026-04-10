"use client";

import { useState, useEffect } from 'react';
import { fetchAllFestivals, fetchFestivalByName, searchFestivals as apiSearchFestivals, fetchMonths, fetchCategories } from '../lib/api';
import { Festival } from '../lib/festivals-data';

export function useFestivals() {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAllFestivals()
      .then(data => {
        setFestivals(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load festivals');
        setLoading(false);
      });
  }, []);

  return { festivals, loading, error };
}

export function useFestival(id: string) {
  const [festival, setFestival] = useState<Festival | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    
    setLoading(true);
    fetchFestivalByName(id)
      .then(data => {
        setFestival(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load festival');
        setLoading(false);
      });
  }, [id]);

  return { festival, loading, error };
}

export function useSearchFestivals(query: string) {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) {
      setFestivals([]);
      return;
    }

    setLoading(true);
    apiSearchFestivals(query)
      .then(data => {
        setFestivals(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to search festivals');
        setLoading(false);
      });
  }, [query]);

  return { festivals, loading, error };
}
