import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import axios from "axios";

// Main component for the Weather App
export default function WeatherApp() {
  // State to track if we're currently fetching data
  const [loading, setLoading] = useState(false);

  // State to store any error messages
  const [error, setError] = useState<string | null>(null);

  // State to store the weather data from API
  const [weatherData, setWeatherData] = useState<any>(null);

  // State to track what user types in the input
  const [city, setCity] = useState("");

  // API Key for OpenWeatherMap
  const API_KEY = "926d448cbf3e185257beb5c9bc6b6520";

  // Function that runs when user clicks Search button
  const handleSearch = async () => {
    // Don't search if input is empty
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    // Reset previous error and start loading
    setError(null);
    setLoading(true);

    try {
      // Make API call to OpenWeatherMap
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      // Save the weather data to state
      setWeatherData(response.data);
      setError(null);
    } catch (err: any) {
      // Handle errors (city not found, network issues, etc.)
      if (err.response?.status === 404) {
        setError("City not found. Try another city.");
      } else {
        setError("Failed to fetch weather. Check your internet connection.");
      }
      setWeatherData(null);
    } finally {
      // Stop loading spinner
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>🌤️ Weather App</Text>

        {/* Search Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter city name (e.g., Kathmandu)"
          placeholderTextColor="#999"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={handleSearch} // Allow search on keyboard "Enter"
        />

        {/* Search Button */}
        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={loading}
        >
          <Text style={styles.searchButtonText}>
            {loading ? "Searching..." : "Search"}
          </Text>
        </TouchableOpacity>

        {/* Loading Spinner */}
        {loading && <ActivityIndicator size="large" color="#007AFF" />}

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>❌ {error}</Text>
          </View>
        )}

        {/* Weather Data Display */}
        {weatherData && !loading && (
          <View style={styles.weatherCard}>
            <Text style={styles.cityName}>{weatherData.name}</Text>
            <Text style={styles.temperature}>
              {Math.round(weatherData.main.temp)}°C
            </Text>
            <Text style={styles.condition}>
              {weatherData.weather[0].description}
            </Text>

            {/* Additional Info */}
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Humidity</Text>
                <Text style={styles.infoValue}>
                  {weatherData.main.humidity}%
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Wind Speed</Text>
                <Text style={styles.infoValue}>
                  {weatherData.wind.speed} m/s
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Initial message when no search yet */}
        {!weatherData && !loading && !error && (
          <Text style={styles.subtitle}>Enter a city name to get started!</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f8ff",
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  searchButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  errorContainer: {
    backgroundColor: "#ffebee",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  errorText: {
    color: "#c62828",
    fontSize: 16,
  },
  weatherCard: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cityName: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  temperature: {
    fontSize: 72,
    fontWeight: "bold",
    color: "#007AFF",
  },
  condition: {
    fontSize: 20,
    color: "#666",
    marginTop: 10,
    textTransform: "capitalize",
  },
  infoRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 40,
  },
  infoItem: {
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: "#999",
  },
  infoValue: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 5,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginTop: 20,
  },
});
